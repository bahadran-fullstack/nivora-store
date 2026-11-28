import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// GitHub Pages project site: https://rasoolbahadran-stack.github.io/nivora-store/
export default defineConfig({
  site: 'https://rasoolbahadran-stack.github.io',
  base: '/nivora-store',
  trailingSlash: 'ignore',
  compressHTML: true,
  build: {
    inlineStylesheets: 'auto',
  },
  integrations: [sitemap()],
});
