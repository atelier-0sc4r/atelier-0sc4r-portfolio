import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// 作品（Sveltia CMS の works コレクションと同じ項目）
const works = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/works' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      // 日本語の副題（英語メイン・日本語併記）
      subtitle: z.string().optional(),
      date: z.coerce.date(),
      // 年だけ分かっている場合（Web 案件など）
      yearOnly: z.boolean().default(false),
      category: z.enum(['3d', 'gimmick', 'avatar', 'web', 'logo', 'other']),
      summary: z.string().max(160),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      // Web 案件などの担当範囲（例：Design / Code）
      role: z.string().optional(),
      tags: z.array(z.string()).default([]),
      links: z
        .array(z.object({ label: z.string(), url: z.string().url() }))
        .default([]),
      featured: z.boolean().default(false),
      draft: z.boolean().default(false),
    }),
});

// お知らせ（発売・イベント出展など）
const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: z.object({
    title: z.string(),
    // 日付未定の告知は date を空にして dateLabel（例：COMING SOON）を入れる
    date: z.coerce.date().optional(),
    dateLabel: z.string().optional(),
    tag: z.enum(['RELEASE', 'EVENT', 'UPDATE', 'INFO']).default('INFO'),
    link: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { works, news };
