// @ts-check
import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  site: 'https://chitiphat-auvichien.github.io',
  devToolbar: { enabled: false },
  markdown: {
    // remark/rehype processor (Astro 7's default Sätteri processor has no math support).
    // LaTeX math in blog posts: $inline$ and $$display$$
    processor: unified({ remarkPlugins: [remarkMath], rehypePlugins: [rehypeKatex] }),
  },
});
