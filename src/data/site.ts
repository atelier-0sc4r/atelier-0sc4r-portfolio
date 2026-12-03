import { getCollection, type CollectionEntry } from 'astro:content';

export const site = {
  name: 'Atelier 0sc4r',
  tagline: 'Simple, lightweight, and imaginative products.',
  lead: 'Avatars, assets and gimmicks for VRChat, tools and the web — all made by one hand.',
  boothUrl: 'https://0sc4r.booth.pm/',
  // 未設定の間はリンクを出さない
  xUrl: 'https://x.com/0sc4r_N4',
  youtubeUrl: 'https://www.youtube.com/@0sc4r_N4',
  discordUrl: 'https://discord.gg/r4FB3kwzhT',
  // 公式サンプルワールド（フッターの隅に小さく）
  sampleWorldUrl: 'https://vrchat.com/home/world/wrld_361193a2-0ead-4a5f-bdc1-227c44f66512/info',
};

/** 外部リンク（設定済みのものだけ） */
export const socialLinks = [
  { label: 'BOOTH', href: site.boothUrl },
  { label: 'X', href: site.xUrl },
  { label: 'YouTube', href: site.youtubeUrl },
  { label: 'Discord', href: site.discordUrl },
].filter((l) => l.href);

// 最下部の LED ティッカー（管理画面化するまではここで更新）
// ティッカーとプロフィールは管理画面（サイト設定）から編集する：src/data/settings.json
import settings from './settings.json';
export const ticker: string[] = settings.ticker.filter((t) => t.trim());
export const profile = settings.profile;
/** 日本語（かな・漢字）を含むか。lang 属性の切り替えに使う */
export const hasJa = (s: string) => /[\u3040-\u30ff\u3400-\u9fff]/.test(s);

export type Work = CollectionEntry<'works'>;
type Category = Work['data']['category'];
export const categories: { key: Category; label: string }[] = [
  { key: 'avatar', label: '3D Avatar' },
  { key: 'gimmick', label: '3D Gimmick' },
  { key: '3d', label: '3D Assets' },
  { key: 'web', label: 'Web' },
  { key: 'logo', label: 'Logo' },
  { key: 'other', label: 'Other' },
];
export const categoryLabel = Object.fromEntries(categories.map((c) => [c.key, c.label])) as Record<Category, string>;

/** 番号の系列：3D 系は OSC（BOOTH のディスコグラフィ）、Web は WEB、ロゴは LGO */
const series = (c: Category) => (c === 'web' ? 'WEB' : c === 'logo' ? 'LGO' : 'OSC');

/** 公開中の作品を新しい順に。番号は系列ごとに発売順で振る（例：OSC-10 / WEB-02） */
export async function getNumberedWorks() {
  const works = (await getCollection('works', ({ data }) => !data.draft)).sort(
    (a, b) => a.data.date.valueOf() - b.data.date.valueOf(),
  );
  const counters: Record<string, number> = {};
  return works
    .map((work) => {
      const s = series(work.data.category);
      counters[s] = (counters[s] ?? 0) + 1;
      const no = String(counters[s]).padStart(2, '0');
      return { work, no, code: `${s}-${no}` };
    })
    .reverse();
}

/** 公開中のお知らせ。日付未定（COMING SOON など）を先頭に、あとは新しい順 */
export async function getNews() {
  const items = await getCollection('news', ({ data }) => !data.draft);
  return items.sort((a, b) => {
    if (!a.data.date) return -1;
    if (!b.data.date) return 1;
    return b.data.date.valueOf() - a.data.date.valueOf();
  });
}

/** お知らせの飛び先：本文があれば詳細ページ、なければ「リンク先」、どちらもなければ null */
export const newsHasBody = (n: { body?: string }) => !!n.body?.trim();
export const newsHref = (n: { id: string; body?: string; data: { link?: string } }) =>
  newsHasBody(n) ? `/news/${n.id}/` : n.data.link || null;

export const formatDate = (d: Date) =>
  `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`;

/** 作品の日付表示（年だけの作品は年のみ） */
export const workDate = (w: Work) => (w.data.yearOnly ? String(w.data.date.getFullYear()) : formatDate(w.data.date));
