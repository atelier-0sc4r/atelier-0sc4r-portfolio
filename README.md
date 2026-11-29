# ATELIER OSC4R Portfolio

おすかー（ATELIER OSC4R）のポートフォリオサイト。Astro の静的出力を GitHub Actions でロリポップへ自動デプロイします。

## ローカル開発

```sh
npm install
npm run dev      # http://localhost:4321/
npm run build    # dist/ に静的ファイルを出力
```

## 管理画面（Sveltia CMS）

- 本番：`https://<サブドメイン>/admin/` を開き「Sign In with Token」
  - GitHub → Settings → Developer settings → Fine-grained tokens で作成
  - Repository access：このリポジトリのみ / Permissions：Contents = Read and write
- ローカル：`npm run dev` 中に `http://localhost:4321/admin/` を Chrome / Edge で開き「Work with Local Repository」

保存すると main にコミット → 自動でビルド・デプロイされます。

## デプロイ設定（初回のみ）

GitHub のリポジトリ → Settings → Environments → `production` を作成し、以下を登録。

| 種類 | 名前 | 値 |
|---|---|---|
| Secret | `FTP_SERVER` | ロリポップのFTPサーバー（ユーザー専用ページ「サーバーの情報」に記載） |
| Secret | `FTP_USERNAME` | FTPアカウント |
| Secret | `FTP_PASSWORD` | FTPパスワード |
| Variable | `FTP_SERVER_DIR` | サブドメインの公開フォルダ（例 `/atelier/`、末尾 `/` 必須） |
| Variable | `SITE_URL` | 公開URL（例 `https://atelier.example.jp`） |

### デプロイがつながらないとき
- GitHub Actions は海外のサーバーから接続します。ロリポップ側で FTP のアクセス制限（海外IPなど）が有効なら許可が必要です
- FTPS（暗号化）で接続できない場合のみ、`deploy.yml` の `protocol` を見直してください（平文 FTP は非推奨）

## デザイン

デザインは Impeccable（`.claude/skills/impeccable`、Apache-2.0、© Paul Bakaus）で進めます。作業ルールは `CLAUDE.md` を参照。
