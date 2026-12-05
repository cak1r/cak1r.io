import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const notes = defineCollection({
  loader: glob({ base: './src/content/notes', pattern: '**/*.md' }),
  schema: z.object({
    code: z.string(), // AN-001
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    lang: z.enum(['tr', 'en']).default('tr'),
    tags: z.array(z.string()).default([]),
    minutes: z.number().optional(), // verilmezse metinden hesaplanır
    toc: z.array(z.object({ id: z.string(), label: z.string() })).default([]), // eski alan; içindekiler artık ## başlıklardan otomatik çıkar
    translation: z.string().optional(), // diğer dildeki notun id'si (dosya adı)
    updated: z.coerce.date().optional(),
    draft: z.boolean().default(false),
  }),
});

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    eyebrow: z.string(),
    lead: z.string(),
    lang: z.enum(['tr', 'en']).default('tr'),
    meta: z.object({ role: z.string(), hardware: z.string(), software: z.string(), scale: z.string() }),
    hero: z.string().optional(), // public/ altındaki video veya görsel
    heroPoster: z.string().optional(), // video için ilk kare (WebP)
    heroAlt: z.string().default(''), // görselin/videonun alternatif metni
    heroPlaceholder: z.string().default(''),
    architecture: z.array(z.object({ layer: z.string(), title: z.string(), sub: z.string() })).default([]),
    pcb: z.boolean().default(false),
    results: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
    gallery: z.array(z.object({ src: z.string(), alt: z.string(), caption: z.string().optional() })).default([]), // public/ altındaki görseller
    repo: z.string().optional(), // açık kaynak depo bağlantısı
    todo: z.array(z.string()).default([]), // doldurulacaklar; yalnızca `astro dev`te görünür
    next: z.object({ title: z.string(), href: z.string() }).optional(),
  }),
});

export const collections = { notes, projects };
