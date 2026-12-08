import { getCollection, type CollectionEntry } from 'astro:content';

export type Manual = CollectionEntry<'manuals'>;
export type ManualLang = 'ja' | 'en';
export type ManualLocale = Manual['data']['ja'];

/** 公開中のマニュアル（日本語側の draft で判定） */
export async function getManuals() {
  return getCollection('manuals', ({ data }) => !data.ja.draft);
}

/** 作品のスラッグ → マニュアルの URL（作品ページの MANUAL ボタン用） */
export async function manualHrefByWork(): Promise<Map<string, string>> {
  const map = new Map<string, string>();
  for (const m of await getManuals()) map.set(m.data.ja.work ?? m.id, `/manual/${m.id}/`);
  return map;
}

/** 画面の文言（日英） */
export const ui = {
  ja: { index: '目次', updated: '最終更新', version: 'バージョン', current: '表示中', top: 'ページの先頭へ' },
  en: { index: 'Index', updated: 'Updated', version: 'Version', current: 'Now reading', top: 'Back to top' },
} as const;

/** 見出しのアンカー用 ID。英語の見出しがあればそれを、なければ番号を使う */
export function anchorIds(ja: ManualLocale, en?: ManualLocale) {
  return ja.blocks.map((b, i) => {
    const base = (en?.blocks[i]?.title ?? '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
    return base || `s${i + 1}`;
  });
}

/** 仕様表の内容：行頭「- 」は一段下げた補足として扱う */
export const specLines = (v: string) =>
  v
    .split('\n')
    .map((l) => l.trimEnd())
    .filter(Boolean)
    .map((l) => (l.startsWith('- ') ? { sub: true, text: l.slice(2) } : { sub: false, text: l }));
