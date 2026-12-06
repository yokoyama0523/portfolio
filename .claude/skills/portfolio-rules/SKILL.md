---
name: portfolio-rules
description: このリポジトリ（ポートフォリオと制作サンプル）でコードを書く・直す・サンプルを足すときに必ず守る決まり。アーキテクチャ、関心の分離、ベストプラクティス、コーディングルールの4つ。app/ や scripts/ を触る前に読む。フックが Write・Edit のたびと作業を終える前に機械的に確かめ、違反は書き込みも終了も止める。
---

# このリポジトリの決まり

守るのは「アーキテクチャ」「関心の分離」「ベストプラクティス」「コーディングルール」の4つ。どれも例外なし。迷ったら、主要なパッケージ（shadcn、React Router、TanStack、Shopify や Stripe の管理画面など）がどう作っているかに合わせる。

`.claude/settings.json` のフックが次を強制する。

- 会話の始まり・再開・要約のあとに、この決まりを読み込ませる（`.claude/hooks/rules-context.ts`）。
- Write・Edit のたびに、書き込む内容を `scripts/rules.ts` で確かめ、違反なら書き込みを止める（`.claude/hooks/guard.ts`）。
- 依頼を受けたときの違反を控えておき（`.claude/hooks/baseline.ts`）、作業を終える前にリポジトリ全体を確かめて、その作業で増えた違反があれば終わらせない（`.claude/hooks/stop.ts`）。
- `npm run check`（CI でも走る）が同じチェックをかける。

## 1. アーキテクチャ

### 境界

| 場所 | 読んでよいもの |
|---|---|
| `app/samples/<id>/` | 自分のフォルダの中だけ。`~/` やほかのサンプル、`app/site`、`app/shared` は読まない |
| `app/site/` | `app/samples/` は読まない。制作事例の一覧だけ `site/data/samples.ts` が glob で `case.json` と `media/` を読む |
| `app/shared/` | `app/site/` と `app/samples/` を読まない |

- サンプルは単独で取り出して動く状態に保つ。ほかのサンプルに同じ部品があっても共通化せず、そのサンプルの中に持つ（shadcn の部品もサンプルごとに入れる）。

### サンプルの中の置き場所

| 置き場所 | 持つもの |
|---|---|
| `routes.ts`・`routing.ts` | URL の定義と、プリレンダーするパスの一覧 |
| `layout.tsx` | Provider と、全ページに共通の枠 |
| `pages/` | ルートのモジュール。meta、URL のパラメータの読み取り、部品の組み立てだけ |
| 機能ごとのフォルダ（`checkout/`・`reserve/`・`admin/` など） | その機能の画面の部品と、その機能の状態を持つフック（`useCheckout` など） |
| `components/` | 見た目の部品。データは props か content から受け取る |
| `components/ui/` | shadcn の部品。CLI が書くファイル |
| `hooks/` | 複数の画面で使うフック |
| `store/` | 状態、保存（localStorage）、業務の計算（価格・在庫・絞り込みなど） |
| `lib/` | 副作用のない関数（`cn`・`meta`・書式など） |
| `content/` | 文言、パス、画像のキー、初期データ。`.ts` のデータだけ |
| `app.css` | Tailwind のトークン（`@theme`）、`@utility`、shadcn の CSS 変数 |

依存の向きは「pages → 機能のフォルダ・components → components/ui」と「どこからでも → store・hooks・lib・content」だけ。

- `components/` は `pages/` を読まない。（フックが止める）
- `content/` は `content/` と `assets` のほかを読まない。型だけは `import type` で読んでよい。JSX を置かない（`.tsx` にしない）。（フックが止める）
- localStorage を読み書きするのは `store/` か、状態を持つ Provider だけ。部品とページは触らない。

### ルーティング

- ページとして区別できるものはすべてパスにする。詳細は `/item/:id`、カテゴリは `/list/:cat`、ページ送りは `/list/page/:n`、タブ・手順・モードは `/quote/visit` のように `routes.ts` に書く。
- クエリに置いてよいのは、検索語（`q`）、並び順（`sort`）、絞り込み（色・サイズ・価格・状態など）、戻り先（`next`）だけ。`?page=`・`?cat=`・`?c=`・`?id=`・`?tab=`・`?mode=` などは使わない。（フックが止める。旧 URL を新しいパスへ転送する `legacy/` だけは古いクエリを読んでよい）
- 検索に載せるページは自分自身を canonical にする。ページ送りの2ページ目を1ページ目に canonical しない。クエリ付きの URL は、クエリを外したパスを canonical にする。
- カート、購入手続き、マイページ、管理画面は noindex。
- URL は `content/paths.ts` などの関数で組み立て、部品の中で文字列をつなげて作らない。

## 2. 関心の分離

- 文言・パス・画像は `content/` に置き、部品には書かない。写真の位置合わせなど見た目の選択は、content にはキーだけ置き、部品の対応表でクラスに変える。
- 見た目は `.tsx` の部品に閉じ込める。種類（色・大きさ・状態）は props で切り替え、対応表か `cva` でクラスに変える。クラスを足し合わせるときは `cn()` を通す。
- クラスの文字列を定数にして配らない。`.ts` にクラスの文字列を置かない。`.tsx` からクラスの文字列を export しない。（フックが止める）
- 状態と計算は `store/` とフックに置き、部品は表示とイベントの受け渡しだけにする。ページで業務の計算をしない。
- export する部品は1つのファイルに1つ。ファイル名はその部品の名前にそろえる。そのファイルの中だけで使う小さな部品は同じファイルに置いてよい。

## 3. ベストプラクティス

### 車輪の再発明をしない

- ボタン、入力欄、セレクト、チェックボックス、ラジオ、スイッチ、テキストエリア、ダイアログ、横から出るパネル、メニュー、タブ、表、ページ送り、パンくず、サイドバー、ツールチップ、通知、グラフなど、よくある部品は自作せず shadcn を使う。`button`・`input`・`select`・`textarea`・`table`・`dialog` を直接書かない（`<input type="hidden">` は除く）。（フックが止める）
- 部品は `node scripts/shadcn-add.ts <サンプルのid> <部品...>` で、そのサンプルの `components/ui/` に入れる。`components/ui/` は手で書き換えない（フックが止める）。見た目はそのサンプルの `app.css` の CSS 変数（`--primary` など）で合わせ、使う側から `className` で足す。
- 並べ替え・ページ送り・選択のある表は TanStack Table と shadcn の Table（DataTable）で作る。グラフは shadcn の Chart（recharts）。アイコンは lucide-react。通知は sonner。
- 依存は正確な版で固定する（`^` を付けない）。

### 画面

- 見出しの階層、landmark（`header`・`nav`・`main`・`footer`）、リストは意味どおりの要素で書く。
- 入力欄には必ずラベルを付け、エラーは欄のそばに文で出す。キーボードだけで操作でき、フォーカスが見えること。
- 動きは `prefers-reduced-motion` で止められるようにする。
- 管理画面は主要なパッケージ（Shopify・Stripe・shadcn のダッシュボードの例）と同じ水準にする。サイドバー、パンくず、ページ見出しと操作、一覧は DataTable（並べ替え・ページ送り・件数の切り替え・一括操作）、空の状態、読み込み中、確認のダイアログ、保存の通知。

### React と TypeScript

- 別の状態から計算できる値は state にせず、描画のときに計算する。effect で state を同期しない。
- リストの key は安定した ID を使う。
- props を3段以上たらい回しにするときは Context か store にする。
- `any` を使わない。型は推論に任せ、外から来る値だけ型を書く。

## 4. コーディングルール

### 見た目

- Tailwind のクラスだけで書く。`style` 属性、`style` 要素、`CSSProperties`、`el.style.*` の書き換えは使わない。（フックが止める）
- 任意値（`[...]`）は使わない。足りない値はそのサンプルの `app.css` の `@theme` にトークンを足すか、`@utility` を足す。（フックが止める。shadcn の `components/ui/` は除く）
- CSS は各 `app.css` だけ。ほかの CSS ファイルは作らない。（フックが止める）
- クラスはソースにそのまま書く。数値で組み立てるクラス（`row-start-${n}` など）が要るときは、`app.css` に `@source inline("row-start-{1..60}")` を書いて生成させる。
- 動きの途中の値を JS で決めるときは、`element.animate()` で作ったアニメーションの `currentTime` を動かす。

### コード

- コメントを書かない。名前で意味が分かるようにする。（フックが止める）
- アプリ内の別サイトへのリンクは `<Link>` ではなく `<a>`。
- localStorage を使うサンプル（ec など）は、初期データを変えたら保存キーの版（例：`asagi_v5_`）を上げる。
- 整形は Biome に任せる。

### コミット

- コミットメッセージは英語で、Conventional Commits 1.0 に従う。1行目は `type(scope): subject`（72文字以内、subject は小文字で始め、最後にピリオドを付けない）。type は `feat`・`fix`・`docs`・`style`・`refactor`・`perf`・`test`・`build`・`ci`・`chore`・`revert`。scope はサンプルの id（`ec`・`dental` など）か `site`・`rules`・`deps` など。
- 本文は1行目のあと空行を1つ置き、何をなぜ変えたかを箇条書きで書く（1行100文字以内）。互換を壊す変更は `!` と `BREAKING CHANGE:` を付ける。
- 1つのコミットには1つの関心だけを入れる。
- Claude や Anthropic の名前を入れない（作者・共同作者・本文のどれにも）。
- `.githooks/commit-msg`（`npm install` で `core.hooksPath` に入る）が `scripts/check-commit.ts` でコミットのたびに確かめ、CI がプルリクエストのコミットをすべて確かめる。

## 確かめる

```
npx biome check --write <触ったパス>
npm run check
npm run typecheck
npm run build
```

- `npm run build` は `build/` を作り直す。
