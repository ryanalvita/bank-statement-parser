// @ts-check
import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { SITE } from "./src/config/site.ts";

// https://astro.build/config
export default defineConfig({
  site: SITE.url,
  integrations: [
    react(),
    sitemap({
      // Old pages that now redirect into the FAQ.
      filter: (page) => !/\/(feedback|support)(\/|$)/.test(page),
    }),
  ],

  // Feedback and support now live in the FAQ.
  redirects: {
    "/feedback": "/faq/#feedback",
    "/support": "/faq/#support",
  },

  vite: {
    plugins: [tailwindcss()],
  },
  build: {
    assets: "_assets",
  },
  compressHTML: true,
});
