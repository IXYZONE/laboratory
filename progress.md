# progress.md

## yyyy-mm-dd hh:mm
- 変更内容:
- 目的:
- 影響範囲:
- 関連ファイル:
- 未解決事項:
- 次のアクション:

## 2026-04-30 14:48
- 変更内容: 既存 Next.js 構成を維持し、研究室出欠管理アプリの画面、型、localStorage 永続化、時刻計算、メンバー追加・編集・削除、状態切り替え、全員退室を実装した。作業単位を task.md に追記した。
- 目的: docs/spec.md の出欠管理仕様を、ユーザ確認済みの方針に従って既存フロントエンドへ反映するため。
- 影響範囲: フロントエンドのトップページ表示、メタデータ、出欠管理 UI、ブラウザ localStorage の "lab-attendance-members" キー。
- 関連ファイル: task.md, frontend/src/app/page.tsx, frontend/src/app/layout.tsx, frontend/src/types.ts, frontend/src/utils/storage.ts, frontend/src/utils/time.ts, frontend/src/components/Header.tsx, frontend/src/components/AddMemberForm.tsx, frontend/src/components/MemberCard.tsx, frontend/src/styles/App.css
- 未解決事項: この環境では bun が見つからず、bun run lint と bun run build は実行できなかった。依存関係も未インストールで node_modules が存在しない。
- 次のアクション: bun を利用できる環境で frontend ディレクトリの bun install、bun run lint、bun run build を実行して確認する。
