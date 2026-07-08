// @ts-check
import { defineConfig } from 'astro/config';

import mdx from "@astrojs/mdx";
import icon from "astro-icon";
import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  site: "https://portfolio.rivendellweb.net",
  markdown: {
    syntaxHighlight: false,
  },
  integrations: [
    mdx(),
    icon({
      include: {
        tabler: ['*'],
        mdi: ['*'],
      },
    }),
    sitemap()
  ]
});