# ATELIER OSC4R Portfolio — 作業ルール

おすかー（ATELIER OSC4R）のポートフォリオサイト。コンセプトは「シンプル・軽量・ロマンティック」— 美しさを追いながら無駄を削ぐ。

## 構成
- Astro（`output: 'static'`）→ GitHub Actions → ロリポップ（ライトプラン）のサブドメインへ FTPS で配置
- コンテンツ：`src/content/works/*.md`・`src/content/news/*.md`（Sveltia CMS `/admin` から編集。作品画像は各記事横の `images/`）
- 3D 表現：Three.js の WebGL（`three`）。使う部品だけを `src/scripts/three-lite.ts` から読み込む。TOP の CD の塔は `src/components/CdTower.astro`
- お問い合わせ：フォームなし。ショップの Discord へリンク

## デザイン
- デザインスキルは **Impeccable のみ**（`.claude/skills/impeccable`）。他のデザイン系スキルを混ぜない
- 方針は `PRODUCT.md` / `DESIGN.md`（Impeccable の `init` / `document` で作成）を正とする
- 実装後は Impeccable の `audit` → `polish` を通してから完了とする

## パフォーマンス予算（スマホ基準）
- 初期表示の JS：gzip 後 50KB 以内（three は画面に入ってから動的 import）
- WebGL/WebGPU：ピクセル比上限 1.5、画面外・タブ非表示で描画停止、`prefers-reduced-motion` では静止
- 3D アセットは Meshopt/Draco + KTX2 圧縮。1シーン合計 2MB 以内を目安
- 画像は `astro:assets` 経由（AVIF/WebP 自動変換）

## 公開リポジトリとしての注意
- 販売中アセットの元データ（.blend / .fbx / .unitypackage / .spp など）は絶対にコミットしない
- 3D は「表現」のための自作素材のみ。作品モデルを置く場合は展示用に作り直した軽量版だけ
- 下書き記事（`draft: true`）もリポジトリ上では誰でも読める。未発表情報は書かない
- 秘密情報は GitHub Secrets のみ。`.env` はコミットしない
