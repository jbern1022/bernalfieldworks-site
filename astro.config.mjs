// @ts-check
import { defineConfig } from 'astro/config';

// Static export for Cloudflare Pages. No server, no database, no accounts.
export default defineConfig({
  site: 'https://bernalfieldworks.com',
  output: 'static',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
