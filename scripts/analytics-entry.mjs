// Browser entry for Vercel Web Analytics. strip-client-js.mjs bundles it with esbuild into a
// standalone script, so the pages load analytics without any framework runtime.
//
// The two env variables are the ones @vercel/analytics/next reads: an optional base path for
// the insights endpoints and the observability client config string. esbuild substitutes them
// at bundle time; either may be undefined, in which case the package defaults apply
// (script at /_vercel/insights/script.js, served by Vercel when Web Analytics is enabled).
import { inject } from "@vercel/analytics";

inject(
  {
    framework: "next",
    mode: "production",
    basePath: process.env.NEXT_PUBLIC_VERCEL_OBSERVABILITY_BASEPATH,
  },
  process.env.NEXT_PUBLIC_VERCEL_OBSERVABILITY_CLIENT_CONFIG,
);
