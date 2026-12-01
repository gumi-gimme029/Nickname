// Firebaseコンソール → プロジェクトの設定 → マイアプリ(Web) の firebaseConfig を貼り付ける
// （CPSテストと同じFirebaseプロジェクトを使ってもOK。apiKeyは公開されても問題ありません。守るのは firestore.rules です）
export const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT",
  appId: "YOUR_APP_ID"
};
