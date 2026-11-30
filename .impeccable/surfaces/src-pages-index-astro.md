---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: []
---

# TOP（/）

Scope: サイトのトップ。Mode: Experience（作品が先頭に立ち、UI は退く）。
Audience: SNS・Discord から来る VRChat ユーザー（スマホ中心）、次に Web の依頼主とクリエイター仲間。
Job: Atelier 0sc4r の世界観を一画面で覚えてもらう。行動は作品詳細／Booth へ静かに進めること。TOP は軽く、一覧は置かずリンクエリアで各ページへ。
Proof/content: Booth 販売中の作品（最新 4 件を塔に）。お知らせ（発売・出展）。実績数値・お客様の声は作らない。
Constraints: 初期 JS gzip 50KB 以内、three（WebGL）は画面に入ってから動的 import、DPR 上限 1.5、画面外・非表示で停止、reduced-motion で静止。英語メイン、日本語は本文とお知らせのみ。横スクロールに切り替わる演出は NG。

## Direction contract

THESIS: 作品を CD として縦に積み、夜の中を流し続ける。表示中の 1 枚だけを白い線のフレームで囲み、盤面に印刷された商品画像が少し滑り出る。カードの並びや定番ヒーローは取らない。

OWN-WORLD: 黒地にドット格子（カーソルの周りで大きく明るくなる）、オフホワイトの帯、差し色ライム 1 色、細い線と ＋ の角印。見出しは Bitcount Single、細かい文字は DotGothic16、日本語本文は Zen Kaku Gothic New。DreadLabs 系の透明ケース（スリーブ・大きな番号・バーコード・円周テキスト）。角丸 9999px のボタン、lusion 風の積み重なるメニュー、ブートログのローディング、円＋点のカーソル。

STORY: 一人の作り手の連作だと分かり、気になった CD を押して作品へ。Booth は右上・メニュー・フッターで常に見つかる。

FIRST VIEWPORT: 中央に約 540px の CD（WebGL）とフレーム、上下に前後の CD が薄く見える。左下に白帯の「Atelier / 0sc4r」＋ライムのキャッチ＋紹介文、右に表示中の作品情報と VIEW／BOOTH、右上にロゴ（反転）と BOOTH・MENU、最下部に固定の LED ティッカー。

FORM: キャンバス F 行（TOP）・G（FV 下）を採用。seed: none (pinned) — 「案E」「F/G の方向で実装に入って」

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
