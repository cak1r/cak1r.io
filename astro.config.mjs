// @ts-check
import { existsSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const SITE = 'https://yusufcakirca.com';

// TR ve EN sayfaların yolları farklı (/projeler/x ↔ /en/projects/x), sitemap'in i18n
// eşleştirmesi bunları bulamaz. Karşılık sayfaları burada elle eşliyoruz.
const pairs = [
  ['/tezgah/', '/en/bench/'],
  ['/notlar/', '/en/notes/'],
];
const projectSlug = (path) => path.match(/^\/(?:projeler|en\/projects)\/([^/]+)\/$/)?.[1];
const projectExists = (slug, lang) =>
  existsSync(new URL(`./src/content/projects/${lang === 'en' ? 'en/' : ''}${slug}.md`, import.meta.url));

/** @param {string} path */
function alternates(path) {
  const pair = pairs.find((p) => p.includes(path));
  if (pair) return { tr: pair[0], en: pair[1] };
  const slug = projectSlug(path);
  if (slug && projectExists(slug, 'tr') && projectExists(slug, 'en')) {
    return { tr: `/projeler/${slug}/`, en: `/en/projects/${slug}/` };
  }
  return undefined;
}

export default defineConfig({
  site: SITE,
  trailingSlash: 'ignore',
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'tr', locales: { tr: 'tr-TR', en: 'en-US' } },
      serialize(item) {
        const alt = alternates(new URL(item.url).pathname);
        if (alt) {
          item.links = [
            { lang: 'tr-TR', url: SITE + alt.tr },
            { lang: 'en-US', url: SITE + alt.en },
          ];
        }
        return item;
      },
    }),
  ],
  markdown: {
    shikiConfig: { theme: 'github-dark-dimmed', wrap: false },
  },
});
