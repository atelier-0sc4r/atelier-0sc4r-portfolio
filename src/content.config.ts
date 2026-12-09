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

// 商品マニュアル（BOOTH の説明文の詳しい版）。1 商品 1 ファイル、日本語（ja）と英語（en）を並べて持つ
// Sveltia CMS の i18n（single_file）形式：ファイルの直下に ja: / en: があり、それぞれに全項目が入る
const block = z.discriminatedUnion('type', [
  // 見出し＋本文（Markdown）
  z.object({ type: z.literal('text'), title: z.string(), body: z.string().default('') }),
  // 仕様表：項目名と内容（内容は改行で複数行）
  z.object({
    type: z.literal('specs'),
    title: z.string(),
    rows: z
      .array(z.object({ label: z.string(), value: z.string(), list: z.boolean().default(false) }))
      .default([]),
    // 表の下の補足。1 つずつ枠に分けて並べる（見出しは任意）
    notes: z.array(z.object({ title: z.string().optional(), body: z.string() })).default([]),
  }),
  // Q&A（答えは Markdown）
  z.object({
    type: z.literal('faq'),
    title: z.string(),
    items: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
  }),
  // リンク集（利用規約など）
  z.object({
    type: z.literal('links'),
    title: z.string(),
    body: z.string().optional(),
    links: z.array(z.object({ label: z.string(), url: z.string().url() })).default([]),
  }),
  // 更新履歴
  z.object({
    type: z.literal('updates'),
    title: z.string(),
    items: z.array(z.object({ date: z.coerce.date(), text: z.string() })).default([]),
  }),
]);
const manualLocale = z.object({
  title: z.string(),
  lead: z.string().optional(),
  blocks: z.array(block).default([]),
  // 言語共通（管理画面では両方の言語に同じ値が入る）
  work: z.string().optional(),
  updated: z.coerce.date().optional(),
  version: z.string().optional(),
  draft: z.boolean().default(false),
});
const manuals = defineCollection({
  loader: glob({ pattern: '**/*.{yml,yaml}', base: './src/content/manuals' }),
  schema: z.object({ ja: manualLocale, en: manualLocale.optional() }),
});

export const collections = { works, news, manuals };
