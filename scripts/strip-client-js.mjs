// Post-build step: removes every script from the exported HTML so the pages ship no framework
// JavaScript, then adds a single analytics script.
//
// Why: the site is fully static. It has no client components and nothing on it needs
// JavaScript (links are plain navigation, smooth scrolling is CSS). Next's framework and
// React runtime chunks would only hydrate markup that is already final, and on mobile that
// work blocks the main thread for no visible benefit. The one script that remains is Vercel
// Web Analytics: scripts/analytics-entry.mjs, bundled with esbuild into /analytics.<hash>.js
// (no React), referenced by one deferred <script> at the end of each page's <head>.
//
// Rules:
// - Every <script> is removed (external chunks and the inline RSC payload pushes), except
//   JSON-LD (type="application/ld+json"), which is data for crawlers, not executable code.
// - <link rel="preload|modulepreload" as="script"> hints are removed with them.
// - The RSC payload files (*.txt) and out/_next/static/**/*.js are deleted once no HTML
//   file references them.
// - The same treatment applies to .next/output/static when it exists: Vercel's Next adapter
//   copies out/ there during `next build`, before this script runs, and deploys that copy.
// - The analytics bundle is written to the root of each output directory after pruning, and
//   its tag is appended after the pruning, so reruns on processed output yield exactly one tag.
// - Files are parsed and re-serialized with parse5; no regular expressions touch the markup.
//
// Constraint: this makes the site non-interactive by construction. Adding a client
// component (or anything else that needs JavaScript) requires removing this step from the
// "build" script in package.json.
//
// Analytics config: NEXT_PUBLIC_VERCEL_OBSERVABILITY_BASEPATH and
// NEXT_PUBLIC_VERCEL_OBSERVABILITY_CLIENT_CONFIG are read from the build environment, like
// @vercel/analytics/next does, and inlined into the bundle (left undefined when unset).
import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import { readdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";
import { parse, parseFragment, serialize } from "parse5";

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

// Bundles the analytics entry. The env values are inlined as JSON literals, or `undefined`.
async function bundleAnalytics() {
  const define = { "process.env.NODE_ENV": '"production"' };
  for (const name of ["NEXT_PUBLIC_VERCEL_OBSERVABILITY_BASEPATH", "NEXT_PUBLIC_VERCEL_OBSERVABILITY_CLIENT_CONFIG"]) {
    define[`process.env.${name}`] = process.env[name] ? JSON.stringify(process.env[name]) : "undefined";
  }
  const { outputFiles } = await build({
    entryPoints: [path.join(projectDir, "scripts", "analytics-entry.mjs")],
    bundle: true,
    minify: true,
    format: "iife",
    platform: "browser",
    define,
    write: false,
    outfile: "analytics.js",
    logLevel: "warning",
  });
  const code = outputFiles[0].text;
  const hash = createHash("sha256").update(code).digest("hex").slice(0, 10);
  return { code, name: `analytics.${hash}.js` };
}

const analytics = await bundleAnalytics();

function addAnalyticsTag(document) {
  const html = document.childNodes.find((n) => n.nodeName === "html");
  const head = html?.childNodes.find((n) => n.nodeName === "head");
  if (!head) throw new Error("An HTML file has no <head>.");
  const [script] = parseFragment(`<script defer src="/${analytics.name}"></script>`).childNodes;
  script.parentNode = head;
  head.childNodes.push(script);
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
    addAnalyticsTag(document);
    await writeFile(file, serialize(document));
  }

  for (const f of files) {
    if (path.dirname(f) === outDir && /^analytics\.[0-9a-f]+\.js$/.test(path.basename(f))) await rm(f);
  }
  await writeFile(path.join(outDir, analytics.name), analytics.code);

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
