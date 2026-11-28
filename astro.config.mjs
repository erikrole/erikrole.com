// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
    site: 'https://erikrole.com',
    integrations: [sitemap()],
    // Astro 7 defaults to 'jsx' whitespace handling; keep the v6 HTML-aware
    // behaviour so inline spacing in the built pages stays unchanged.
    compressHTML: true,
});
