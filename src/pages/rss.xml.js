import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';

export async function GET(context) {
  const notes = (await getCollection('notes', (n) => !n.data.draft)).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
  return rss({
    title: 'Yusuf Çakırca — Tezgah notları',
    description: 'Gömülü yazılım, donanım ve haberleşme üzerine notlar.',
    site: context.site,
    items: notes.map((n) => ({
      title: `${n.data.code} — ${n.data.title}`,
      description: n.data.description,
      pubDate: n.data.date,
      link: n.data.lang === 'tr' ? `/notlar/${n.id}/` : `/en/notes/${n.id}/`,
      categories: n.data.tags,
    })),
    customData: '<language>tr-TR</language>',
  });
}
