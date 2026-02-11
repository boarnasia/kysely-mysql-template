# Kysely + MySQL サンプル

## 前提

- Docker / Docker Compose
- Bun

### ファイル構成

主要ファイル：
- `lib/kysely.ts`: Kysely インスタンス初期化
- `lib/types.ts`: Kysely データベース型定義
- `main.ts`: Bun CLI エントリーポイント

アクション（サンプル実装）:
- `actions/single.ts`: 単一 CRUD 操作のサンプル
- `actions/bulk.ts`: バルク CRUD 操作のサンプル
- `actions/soft.ts`: ソフトデリートのサンプル
- `actions/advanced.ts`: 高度なクエリのサンプル
- `actions/rawSql.ts`: 生 SQL のサンプル
- `actions/truncateAll.ts`: テーブルトランケートのサンプル

マイグレーション：
- `.config/migrations/`: Kyselyマイグレーションファイル（TypeScript）

### .env

データベース接続情報を `.env` に設定してください。

``` 
DATABASE_USER="user"
DATABASE_PASSWORD="password"
DATABASE_NAME="mainapp"
DATABASE_HOST="127.0.0.1"
DATABASE_PORT=3306
```

## 使い方

### 1. Docker Compose で DB を起動

```bash
docker compose up -d
```

### 2. マイグレーション実行

このプロジェクトでは `kysely-ctl` を使用してマイグレーションを管理しています。

```bash
# 最新までマイグレート
bunx kysely migrate:latest

# ロールバック
bunx kysely migrate:rollback

# マイグレーション一覧
bunx kysely migrate:list

# 新しいマイグレーションを作成
bunx kysely migrate:make <名前>
```

### 3. サンプル実行

```bash
# 単一 CRUD の実装例
bun main.ts single

# Bulk CRUD の実装例
bun main.ts bulk

# ソフトデリートのサンプル
bun main.ts soft

# 高度なクエリ（OR検索など）のサンプル
bun main.ts advanced

# 生 SQL のサンプル
bun main.ts rawsql

# トランザクションとテーブルトランケートのサンプル
bun main.ts truncateAll
```
