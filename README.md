# Web ガラガラ（Garagara 3D）開発環境 / 実行手順（Docker 利用前提）

このリポジトリは、Next.js + React Three Fiber + Rapier を用いた Web ガラガラ（新井式回転抽選器）の実装プロジェクトです。  
**開発・実行はすべて Docker / docker-compose 上で行う** 想定になっています。

---

## 前提環境

- Docker
- docker-compose（Docker Desktop に同梱されているもので OK）

ローカルマシンに Node.js / npm を直接入れる必要はありません（入っていても構いませんが、基本的に使いません）。

---

## 初回セットアップ & 開発サーバー起動

プロジェクトルート（`rattle-lottery` ディレクトリ）で、次のコマンドを実行します。

```bash
docker-compose up --build
```

これにより:

- `Dockerfile` をもとに `node:18-alpine` ベースのコンテナをビルド
- コンテナ起動時に `npm install && npm run dev` を実行
- ホスト側の `./` をコンテナ内 `/app` にマウント
- `http://localhost:3000` で Next.js 開発サーバーが立ち上がります

コードを編集すると、ホットリロード（HMR）によりブラウザ側に自動反映されます。

コンテナを止めるときは、`docker-compose up` を実行しているターミナルで `Ctrl + C` を押します。

バックグラウンドで起動したい場合:

```bash
docker-compose up -d --build
```

停止:

```bash
docker-compose down
```

---

## ディレクトリ構成（抜粋）

- `app/`
  - `layout.tsx` … App Router のルートレイアウト
  - `page.tsx` … エントリーポイント（Canvas + UI オーバーレイ）
- `components/`
  - `Experience.tsx` … R3F の `Canvas` と `Physics` をまとめたシーンラッパー
  - `Garagara/`
    - `Drum.tsx` … 中空多角形ドラム（穴付き）の物理モデル
    - `Balls.tsx` … 抽選玉（InstancedRigidBodies）
    - `Stand.tsx` … 受け皿と当たり判定センサー
    - `Handle.tsx` … ドラム回転用ドラッグインタラクション
  - `UI/`
    - `Interface.tsx` … 当たり結果表示とリセットボタン
- `stores/`
  - `useGameStore.ts` … Zustand でのゲーム状態管理
- `utils/`
  - `math.ts` … ドラムのセグメント幅計算などのユーティリティ
- `Dockerfile` … 本番ビルド向けマルチステージ構成
- `docker-compose.yml` … 開発用コンテナ定義
- `チケット.md` … 実装タスク一覧
- `設計書.md` … 詳細設計書

---

## よく使う操作

### 開発サーバーを起動する

```bash
docker-compose up --build
```

起動後、ブラウザで `http://localhost:3000` を開きます。

### 依存パッケージを追加したいとき

基本的にはコンテナ内で `npm install` を実行します。  
（ホスト側で直接 `npm install` は原則行わない想定です）

1. コンテナ内シェルに入る:

   ```bash
   docker-compose exec app sh
   ```

2. コンテナ内でパッケージを追加:

   ```bash
   npm install <package-name>
   ```

3. `package.json` / `package-lock.json` はホスト側にも反映されます。

### 本番ビルド用イメージを作成して起動する（任意）

将来的に本番想定のイメージで動作確認したい場合:

```bash
# ビルド
docker build -t garagara-app .

# 実行
docker run -p 3000:3000 garagara-app
```

---

## 注意事項

- Next.js のバージョン（14.2.5）は、今後セキュリティアップデート等で変更する可能性があります。
- Node のバージョン要件は Docker イメージ側で吸収しているため、ホスト側の Node バージョンには依存しません。
- エラーが出た場合は、`docker-compose up` のターミナルログを確認し、  
  メッセージをそのまま共有してもらえると調査しやすいです。

---

## トラブルシューティング（簡易）

- **ポート 3000 がすでに使われている**

  - 既存のアプリケーションまたは他の Next.js プロジェクトが動いていないか確認し、停止してから `docker-compose up` を再実行してください。

- **コードを変更してもブラウザに反映されない**
  - `docker-compose` を再起動してみてください。
  - マウントが正しく機能しているか（`docker-compose.yml` の `volumes` 設定）を確認してください。

---

## 補足

より詳しい仕様やタスクの粒度は、`設計書.md` と `チケット.md` を参照してください。  
実装の追加・変更時も、基本的には **Docker コンテナ内での開発** を前提に進めてください。
