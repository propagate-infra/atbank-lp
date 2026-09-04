# LP 再実装タスクの作業ルール

- このリポジトリは Next.js (App Router, output: "export") + Tailwind CSS の雛形。
- 仕様は `_spec/spec.json` にある。参照サイトのレンダリング結果から抽出した
  可視ノード (テキスト / 画像 / computed style / document 座標の box) が
  セクションごとに入っている。
- box ([x, y, width, height]) は寸法と並びの参考情報。絶対座標 (position:
  absolute + px 指定) へ変換してはならない。flex / grid / max-width /
  clamp() で「なぜそこに置かれているか」を再現すること。
  例外: ヒーロー画像の上にテキストを重ねる等、重なり表現に必要な場合のみ
  relative/absolute を使ってよい。
- テキストは spec.json の text を一字一句そのまま使う。創作・要約・追加禁止。
- 画像は public/images/ に回収済み。spec.json の src / bgUrls が
  "images/..." で始まるものは `/images/...` として参照する。
- フォントは next/font/google を使う:
  udkakugolarge (UD角ゴ) → Noto Sans JP、oswald → Oswald、
  helvetica 系 → Noto Sans JP に寄せる。
- スタイル値 (色 / フォントサイズ / 行間 / 角丸 / 影) は spec.json の
  computed style を Tailwind の arbitrary value (例: text-[#1b6b24]) で
  忠実に再現する。
- desktop と mobile 両方の仕様がある。Tailwind のレスポンシブ接頭辞
  (md: 以上を desktop とする) で両方を再現する。
- コンポーネントは components/ にセクション単位で分割し、app/page.tsx で
  組み立てる。
- 完了条件: `npm run build` が成功すること。ビルドエラーは必ず修正する。
