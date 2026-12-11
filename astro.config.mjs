import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://aiddlabs.github.io',
  base: '/AIDDbrain/',
  build: { format: 'file', inlineStylesheets: 'always' },
  server: { host: 'localhost' },
});
