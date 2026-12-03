/**
 * アクセントカラーの「エディション」（カラバリ）。
 * 初めて来たときはランダムに 1 つ選ばれ、そのセッションの間は固定。メニューから選び直せる。
 * 色を足す・変えるときはここだけ直す（CSS 変数・切り替え UI・CD の印刷はすべてここから作られる）。
 * 確認ルール：普段の修正はメイン（fuchsia）1 色で確認。アクセントの使い方が変わる修正と、
 * ここに色を足す・変えるときは全エディションで確認する（CLAUDE.md 参照）。
 */
export interface Edition {
  key: string;
  label: string;
  /** アクセント本体。黒地（#0b0b0c）とのコントラスト 4.5 以上 */
  color: string;
  /** ティッカーの背景など、黒に近いごく暗いトーン */
  deep: string;
}

export const editions: Edition[] = [
  { key: 'fuchsia', label: 'Fuchsia', color: '#f655e3', deep: '#150813' },
  { key: 'lime', label: 'Lime', color: '#c6f432', deep: '#0f120a' },
  { key: 'orange', label: 'Orange', color: '#ff7a1f', deep: '#140c07' },
];

/** メイン（JS が動かないとき・選択が読めないときの色） */
export const mainEdition = editions[0];

export const STORAGE_KEY = 'osc:accent';
