import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// SITE_URL lets a custom domain replace the github.io address without code changes.
const site = process.env.SITE_URL || 'https://apurvaraj.github.io';

export default defineConfig({
  site,
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [sitemap({
    // empty insight categories stay out of the index until they have articles
    filter: (page) => !page.includes('/404') && !page.includes('/insights/category/') && !page.includes('/insights/tags/'),
    customPages: [`${site}/learning/ddia/ch03-storage-engines.html`],
  })],
});
