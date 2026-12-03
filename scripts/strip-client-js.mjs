// Post-build step: removes every script from the exported HTML so the pages ship no JavaScript.
//
// Why: the site is fully static. It has no client components and nothing on it needs
// JavaScript (links are plain navigation, smooth scrolling is CSS). Next's framework and
// React runtime chunks would only hydrate markup that is already final, and on mobile that
// work blocks the main thread for no visible benefit.
//
// Rules:
// - Every <script> is removed (external chunks and the inline RSC payload pushes), except
//   JSON-LD (type="application/ld+json"), which is data for crawlers, not executable code.
// - <link rel="preload|modulepreload" as="script"> hints are removed with them.
// - The RSC payload files (*.txt) and out/_next/static/**/*.js are deleted once no HTML
//   file references them.
// - The same treatment applies to .next/output/static when it exists: Vercel's Next adapter
//   copies out/ there during `next build`, before this script runs, and deploys that copy.
// - Files are parsed and re-serialized with parse5; no regular expressions touch the markup.
//
// Constraint: this makes the site non-interactive by construction. Adding a client
// component (or anything else that needs JavaScript) requires removing this step from the
// "build" script in package.json.
import { existsSync } from "node:fs";
import { readdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parse, serialize } from "parse5";

const projectDir = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const roots = [
  path.join(projectDir, "out"),
  path.join(projectDir, ".next", "output", "static"),
].filter(existsSync);

async function walk(dir) {
  const files = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(full)));
    else files.push(full);
  }
  return files;
}

const attr = (node, name) => node.attrs?.find((a) => a.name === name)?.value;

function isRemovable(node) {
  if (node.nodeName === "script") return attr(node, "type") !== "application/ld+json";
  if (node.nodeName === "link") {
    const rel = (attr(node, "rel") ?? "").toLowerCase();
    return (rel === "preload" || rel === "modulepreload") && (attr(node, "as") ?? "").toLowerCase() === "script";
  }
  return false;
}

function prune(node) {
  if (!node.childNodes) return 0;
  let removed = 0;
  node.childNodes = node.childNodes.filter((child) => {
    if (isRemovable(child)) {
      removed += 1;
      return false;
    }
    return true;
  });
  for (const child of node.childNodes) removed += prune(child.nodeName === "template" ? child.content : child);
  return removed;
}

async function strip(outDir) {
  const files = await walk(outDir);
  const htmlFiles = files.filter((f) => f.endsWith(".html"));
  let removed = 0;
  for (const file of htmlFiles) {
    const document = parse(await readFile(file, "utf8"));
    removed += prune(document);
    await writeFile(file, serialize(document));
  }

  const remaining = (await Promise.all(htmlFiles.map((f) => readFile(f, "utf8")))).join("\n");
  if (/_next\/static\/[^"']*\.js|__next[^"']*\.txt/.test(remaining)) {
    throw new Error("An HTML file still references a client chunk or RSC payload.");
  }
  const orphans = files.filter(
    (f) => f.endsWith(".txt") && path.basename(f) !== "robots.txt" || f.includes(`${path.sep}_next${path.sep}static${path.sep}`) && f.endsWith(".js"),
  );
  await Promise.all(orphans.map((f) => rm(f)));

  console.log(`strip-client-js: ${path.relative(projectDir, outDir)}: removed ${removed} elements from ${htmlFiles.length} pages, deleted ${orphans.length} files.`);
}

for (const root of roots) await strip(root);
