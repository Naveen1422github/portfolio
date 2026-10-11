// astro.config.mjs
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Must equal the real Cloudflare Pages URL (sitemap, canonical and OG image URLs depend on it).
// If a custom domain is added later, change it here.
export default defineConfig({
  site: 'https://naveen-prajapati.pages.dev',
  integrations: [sitemap()],
});
