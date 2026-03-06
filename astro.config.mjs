// @ts-check
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';
import netlify from '@astrojs/netlify';

// https://astro.build/config
export default defineConfig({
  site: 'https://homiq.cz',
  output: 'static',
  adapter: netlify(),
  i18n: {
    defaultLocale: 'cs',
    locales: ['cs', 'sk', 'en'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [
    tailwind(),
    sitemap(),
  ],
});
