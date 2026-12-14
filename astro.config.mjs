import { defineConfig } from 'astro/config';
export default defineConfig({
  site: 'https://fink-redesign.vercel.app',
  build: { format: 'file' },
  trailingSlash: 'never',
});
