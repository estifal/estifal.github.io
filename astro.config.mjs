import { unified } from "@astrojs/markdown-remark";
import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import math from "remark-math";
import katex from "rehype-katex";

export default defineConfig({
  site: "https://estifal.github.io",
  integrations: [mdx(), sitemap()],
  markdown: {
    processor: unified({ remarkPlugins: [math], rehypePlugins: [katex] }),
  },
});
