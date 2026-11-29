import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// 作品（Sveltia CMS の works コレクションと同じ項目）
const works = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/works' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      category: z.enum(['web', '3d', 'avatar', 'gimmick', 'other']),
      summary: z.string().max(160),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      tags: z.array(z.string()).default([]),
      links: z
        .array(z.object({ label: z.string(), url: z.string().url() }))
        .default([]),
      featured: z.boolean().default(false),
      draft: z.boolean().default(false),
    }),
});

export const collections = { works };
