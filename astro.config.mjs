// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { createCssVariablesTheme } from 'shiki';

// Kod renkleri CSS değişkenlerinden gelir (global.css), böylece açık/koyu temayı izler.
const cssVarsTheme = createCssVariablesTheme({ name: 'css-variables', variablePrefix: '--shiki-', fontStyle: true });

export default defineConfig({
  site: 'https://yusufcakirca.com',
  trailingSlash: 'ignore',
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'tr', locales: { tr: 'tr-TR', en: 'en-US' } },
    }),
  ],
  markdown: {
    shikiConfig: { theme: cssVarsTheme, wrap: false },
  },
});
