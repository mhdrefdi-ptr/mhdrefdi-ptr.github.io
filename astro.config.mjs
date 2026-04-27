import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://mhdrefdi.dev",
  // For GitHub Pages project sites, set `ASTRO_BASE=/<repo>/` at build time.
  base: process.env.ASTRO_BASE || "/",
});
