# ニックネーム総選挙（Render静的サイト + Firebase）
ニックネームを投稿 → みんなが投票 → 人気順に並ぶ。Firebase 匿名認証 + Firestore。

- `nicks` … 候補（doc id = 正規化した名前の16進文字列。同じ名前は1つだけ）: `name / by / at / votes`
- `votes` … 投票（doc id = `候補ID_ユーザーID`。1人1候補につき1票。もう一度押すと取り消し）

## セットアップ
1. Firebaseコンソールでプロジェクト作成（**CPSテストと同じプロジェクトでもOK**）→ Webアプリを追加し、`public/firebase-config.js` に設定を貼る
2. Authentication → ログイン方法 → **匿名** を有効化（CPSで済みなら不要）
3. Authentication → 設定 → 承認済みドメイン に Render のドメイン（xxx.onrender.com）を追加
4. Firestore Database を作成し、ルールを公開
   - このサイトだけのプロジェクト: `firestore.rules` を貼る
   - **CPSテストと同じプロジェクト**: `firestore.rules.combined`（CPS + 総選挙の合体版）を貼る。**片方だけ貼るともう片方が動かなくなります**
5. Render → New → Static Site、Publish Directory を `public` に設定（Build Commandは空でOK）

## しくみメモ
- 票数は、投票ドキュメントの作成と同時でないと増減できないようルールで縛っています（票の水増し・二重投票を防ぐ）
- 匿名認証なので、ブラウザのデータを消すと別人として投票できます（完全な不正対策ではありません）
