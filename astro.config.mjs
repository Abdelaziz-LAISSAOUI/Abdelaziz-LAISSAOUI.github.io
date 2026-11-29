// @ts-check
import { defineConfig } from 'astro/config';

// On GitHub Pages the site is served from https://<user>.github.io/<repo>/,
// so the deploy workflow passes the repo path in BASE_PATH.
export default defineConfig({
  site: process.env.SITE_URL ?? 'https://abdelaziz-laissaoui.github.io',
  base: process.env.BASE_PATH ?? '/',
  trailingSlash: 'ignore',
  i18n: {
    locales: ['en', 'fr'],
    defaultLocale: 'en',
    routing: { prefixDefaultLocale: false },
  },
});
