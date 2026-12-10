import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { unified } from '@astrojs/markdown-remark';
import { rehypeSections } from './src/plugins/rehype-sections.mjs';

export default defineConfig({
  site: process.env.SITE_URL ?? 'https://ericlmao.github.io',
  base: process.env.BASE_PATH ?? '/laminate',
  trailingSlash: 'always',
  integrations: [sitemap()],
  markdown: {
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark-dimmed' },
      defaultColor: false,
      wrap: false,
    },
    processor: unified({ rehypePlugins: [rehypeSections] }),
  },
  build: { format: 'directory' },
});
