import type { CollectionEntry } from 'astro:content';

/** Okuma süresi (dk): kod blokları ve HTML hariç kelime sayısı, dakikada ~200 kelime.
 *  Frontmatter'da `minutes` verilmişse o kullanılır. */
export function readingMinutes(note: CollectionEntry<'notes'>): number {
  if (note.data.minutes) return note.data.minutes;
  const words = (note.body ?? '')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .split(/\s+/)
    .filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
  return Math.max(1, Math.round(words / 200));
}
