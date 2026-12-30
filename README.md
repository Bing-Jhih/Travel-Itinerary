# 曼谷 8 天 7 夜

旅行小幫手網頁：行李、換匯、翻譯、單字、景點、行程、我的。

- `index.html`：整個網頁。
- `firestore.rules`：個人資料的存取規則，要貼到 Firebase 才有效。

拍照和口說翻譯只能在 Claude 裡打開的版本使用。

## 個人資料區（「我的」頁籤）

航班、住宿、票券等資料不在這個專案裡，存在 Firebase 的 Firestore，用 Google 帳號登入才讀得到。

- 只有上傳的帳號能看、能改、能刪、能分享。
- 被分享的帳號只能看，不能改，也不能再分享。同一筆被分享的人會看到彼此的帳號。
- Firebase 專案的管理者在後台看得到所有內容，所以不要放護照號碼、信用卡或密碼。
- 任何人都能用自己的 Google 帳號登入並存自己的資料，但看不到別人的。
- Face ID 鎖是那台裝置的畫面鎖，可開可關，離開畫面會自動鎖上。
- 每筆最多 5 張圖片，每張最大 13.5 MB。不縮小、不降畫質：PNG 截圖只做無損壓縮，JPEG 和 HEIC 照片保留原檔內容，包括拍攝地點。
- 圖片轉成 base64，每 90 萬字切一段存進 Firestore（單一文件上限 1 MiB）。全部存完才會出現在那筆資料裡，打開時會核對 SHA-256。
- 圖片的權限跟著那筆資料，按「看圖片」才會下載。免費空間共 1 GiB，以一張 3 MB 計算大約 250 張；免費流量每月 10 GiB。
- HEIC 只有 Safari 17 以上能直接顯示，其他瀏覽器可以下載原檔。選圖欄位用 `accept="image/*"`，不要加 `image/heic`，否則 iPhone 的 Safari 會把截圖轉成 HEIC。
- 沒有用 Firebase Storage，因為它需要綁信用卡的方案。

## 開通 Firebase（免費的 Spark 方案，不用綁信用卡）

1. 到 https://console.firebase.google.com 建立專案，Google Analytics 可以關掉。不要連結帳單帳戶，連了會變成用量計費。
2. Authentication → Sign-in method → 開啟 Google。Settings → Authorized domains → 加入 `bing-jhih.github.io`。
3. Firestore → 建立資料庫：Standard edition、資料庫 ID 用預設的 `(default)`、位置 asia-east1、Production mode。
4. Firestore → Rules：全部換成 `firestore.rules` 的內容，按 Publish。
5. 專案設定 → 新增網頁應用程式 → 把 `firebaseConfig` 填進 `index.html` 的 `const FB`（已填好；沒有用 Analytics，所以不含 measurementId）。

`firebaseConfig` 是公開的識別資料，可以放在網頁裡。服務帳戶金鑰不行，永遠不要放進來。

## 版本紀錄

- v3.1（2026-12-30）：填入 Firebase 設定，「我的」頁籤可以登入。
- v3（2026-12-26）：「我的」裡每筆資料可以加圖片，不降畫質，轉 base64 分段存；存取規則跟著更新。
- v2（2026-12-25）：新增「我的」頁籤，用 Google 帳號登入，個人資料可以分享給指定的帳號。Face ID 改成這一區的畫面鎖，取代 v1 只存在單一手機的做法。
- v1（2026-12-25）：第一版，航班資料改用 Face ID 上鎖。
