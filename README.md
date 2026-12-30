# 曼谷 8 天 7 夜

旅行小幫手網頁，手機和電腦都能用。

**網站：https://bing-jhih.github.io/Travel-Itinerary/**

## 每個頁籤能做什麼

| 頁籤 | 內容 | 要登入嗎 |
| --- | --- | --- |
| 🧳 行李 | 出發前的規定、可以勾選的行李清單、打包進度 | 不用 |
| 💱 換匯 | 換匯所資訊、每天自動更新的國際匯率、換匯試算 | 不用 |
| 🌐 翻譯 | 口說和拍照翻譯，可以選 Gemini、ChatGPT、Claude，或直接在網頁裡用開源模型翻 | 開源翻譯不用；另外三個用你自己的帳號 |
| 📖 單字 | 點餐、按摩、購物、問路的泰文，附注音，可以放大給店員看 | 不用 |
| 🛕 景點 | 開放時間、門票，依現在時間建議怎麼去，連到 Google 地圖 | 不用 |
| 🗓️ 行程 | 每天的行程，可以直接改、新增、刪除 | 不用 |
| 👤 我的 | 自己的航班、住宿、票券和圖片，可以分享給別人 | 用 Google 帳號登入 |

行李勾選和行程修改只存在你自己的那台裝置，不會同步給別人。

## 加到主畫面、沒網路也能用

1. iPhone 用 Safari 打開網站，按「分享」（看不到就先按「⋯」），選「加入主畫面」，再按「加入」。Android 用 Chrome 打開，按網頁上的「加到主畫面」。
2. 要離線翻譯，就在主畫面版的翻譯頁按「先下載」（約 140 MB，請用 Wi-Fi）。
3. 沒網路時，行李、單字、景點、行程和開源翻譯都能用；「說話」靠手機的語音轉文字，離線不一定能用，可以改用打字。匯率顯示上次讀到的；「我的」、Gemini、ChatGPT、Claude 要有網路。

主畫面版和瀏覽器的資料是分開的，行李勾選、改過的行程和 Face ID 鎖不會帶過去，請固定用同一個。從主畫面打開時如果 Google 登入沒反應，改用 Safari 登入。

## 怎麼用「我的」

1. 用 iPhone 的 Safari 或電腦瀏覽器打開網站。從 LINE 點進來不能登入，要按「我的」裡的「用瀏覽器打開」。
2. 按「我的」，再按「用 Google 帳號登入」。
3. 按「新增一筆」，選航班、住宿、票券或其他，填好後儲存。
4. 要放圖片，就在那筆資料按「加圖片」。
5. 要給別人看，按「分享」，輸入對方的 Google 帳號。對方用那個帳號登入就看得到。
6. 建議按「開啟 Face ID 鎖」，離開畫面就會自動鎖上。

## 誰看得到什麼

- 網站和這個專案是公開的，任何人都看得到行李清單、景點和每日行程的建議版本。
- 個人資料不在這個專案裡，存在 Firebase 的 Firestore，用 Google 帳號登入才讀得到。
- 只有上傳的帳號能看、能改、能刪、能分享。
- 被分享的帳號只能看，不能改，也不能再分享。同一筆被分享的人會看到彼此的帳號。
- Firebase 專案的管理者在後台看得到所有內容，所以不要放護照號碼、信用卡或密碼。
- 網頁會向 Frankfurter 讀取匯率，只送出「台幣換泰銖」這個查詢，不含個人資料。
- 任何人都能用自己的 Google 帳號登入並存自己的資料，但看不到別人的。

## 翻譯

按「開始口說翻譯」或「開始拍照翻譯」，再選用哪一個：

| 選項 | 怎麼運作 | 來源 | 內容送到哪裡 |
| --- | --- | --- | --- |
| Gemini | 複製提示詞並打開 Gemini，要自己貼上 | Google 的 Gemini 模型 | Google |
| ChatGPT | 打開 ChatGPT，提示詞先填好，也會複製一份 | OpenAI 的 GPT 模型 | OpenAI |
| Claude | 打開 Claude，提示詞先填好，也會複製一份 | Anthropic 的 Claude 模型 | Anthropic |
| 本頁直接翻（開源） | 在網頁裡直接翻，不用帳號 | Mozilla 的 Firefox 翻譯模型；照片文字辨識用 Tesseract | 文字和照片不離開手機 |

- 照片不能從網頁帶到 Gemini、ChatGPT、Claude，要在它們的 App 裡拍或選。
- 開源翻譯第一次使用要下載約 125 MB，連離線用的引擎和文字辨識約 140 MB，建議出國前用 Wi-Fi 在翻譯頁先下載。iPhone 要 iOS 16.4 以上。
- 開源翻譯會先翻成英文再翻成目標語言，短句大致可用，但會翻錯。畫面會附英文對照。過敏、藥、金額請用「單字」頁籤的句子或另外三個選項。
- 開源翻譯的「說話」用手機瀏覽器內建的語音轉文字：iPhone 由 Apple 處理，Android 的 Chrome 由 Google 處理，錄音可能會送到它們的伺服器。

## 圖片

- 每筆最多 5 張，每張最大 13.5 MB。
- 不縮小、不降畫質：PNG 截圖只做無損壓縮，JPEG 和 HEIC 照片保留原檔內容，包括拍攝地點。
- iPhone 的 HEIC 照片只有 Safari 17 以上能直接顯示，其他瀏覽器可以下載原檔。要給大家看的票券，用截圖最穩。
- 免費空間共 1 GiB，以一張 3 MB 計算大約 250 張；免費流量每月 10 GiB。按「看圖片」才會下載。

## 匯率

- 打開網頁時自動更新，會標出匯率是哪一天的。抓不到時沿用這台裝置上次讀到的值和日期。
- 這是國際中間價，換匯所的現鈔牌價會低一點。到現場改填櫃台的「買入 Buying」價再試算。
- 自己填過的匯率不會被蓋掉，按「改用每日國際匯率」才會換回來。
- 換匯所的參考牌價是 2026 年 12 月 13 日查的，不會自動更新。

---

# 給維護的人

- `index.html`：整個網頁，沒有打包步驟，推上 `main` 就會更新網站。
- `manifest.webmanifest`、`icons/`、`sw.js`：主畫面圖示和離線功能。每次改版，把 `sw.js` 的 `VERSION` 和 `index.html` 的 `<meta name="version">` 改成同一個新版本，已經打開的舊畫面才會提醒更新。`sw.js` 只存這個網站自己的檔案，不存個人資料、登入和匯率。
- `firestore.rules`：個人資料的存取規則，要貼到 Firebase 按 Publish 才有效。
- 匯率由瀏覽器直接讀 `https://api.frankfurter.dev/v2/rate/TWD/THB`，免費、不用金鑰，同一台裝置一小時內不重複讀。沒有用 Yahoo 財經，因為它沒有公開 API，服務條款也禁止未經許可用程式抓資料。
- 圖片轉成 base64，每 90 萬字切一段存進 Firestore（單一文件上限 1 MiB）。全部存完才會出現在那筆資料裡，打開時會核對 SHA-256。
- 選圖欄位用 `accept="image/*"`，不要加 `image/heic`，否則 iPhone 的 Safari 會把截圖轉成 HEIC。
- `translate/`：開源翻譯的引擎、模型和文字辨識，約 135 MB，原始下載位置在 `translate/NOTICE.md`。來源和授權：[Firefox 翻譯模型](https://github.com/mozilla/translations)（Mozilla，MPL 2.0）、[Bergamot 引擎](https://github.com/browsermt/bergamot-translator)（MPL 2.0）、[Tesseract.js](https://github.com/naptha/tesseract.js) 和[辨識資料](https://github.com/tesseract-ocr/tessdata_best)（Apache 2.0）。這些是固定的檔案，平常改版不用動。改了 `worker.js` 要把 `index.html` 裡兩處 `worker.js?v=` 的版本一起改；換引擎或文字辨識檔要改 `sw.js` 的 `ENG`；換模型要改 `worker.js` 裡的 `CACHE` 和檔案大小。
- 翻譯不需要金鑰，也不要在網頁裡放任何 AI 服務的金鑰，因為網站是公開的。
- ChatGPT 和 Claude 網址裡的 `?q=` 不是正式保證的功能，哪天失效時還有複製的提示詞可以貼。Gemini 沒有這種網址。
- 沒有用 Firebase Storage，因為它需要綁信用卡的方案。

## 開通 Firebase（免費的 Spark 方案，不用綁信用卡）

1. 到 https://console.firebase.google.com 建立專案，Google Analytics 可以關掉。不要連結帳單帳戶，連了會變成用量計費。
2. Authentication → Sign-in method → 開啟 Google。Settings → Authorized domains → 加入 `bing-jhih.github.io`。
3. Firestore → 建立資料庫：Standard edition、資料庫 ID 用預設的 `(default)`、位置 asia-east1、Production mode。
4. Firestore → Rules：全部換成 `firestore.rules` 的內容，按 Publish。
5. 專案設定 → 新增網頁應用程式 → 把 `firebaseConfig` 填進 `index.html` 的 `const FB`（已填好；沒有用 Analytics，所以不含 measurementId）。

`firebaseConfig` 是公開的識別資料，可以放在網頁裡。服務帳戶金鑰不行，永遠不要放進來。

## 版本紀錄

- v3.5（2026-12-30）：可以加到手機主畫面，沒網路也能打開；翻譯檔先下載後可以離線翻譯；有新版會提醒更新。
- v3.4（2026-12-30）：翻譯頁可以用了。口說和拍照翻譯先選 Gemini、ChatGPT、Claude 或開源模型，並標明來源。
- v3.3（2026-12-30）：換匯頁每天自動更新台幣換泰銖的國際匯率，試算自動帶入。
- v3.2（2026-12-30）：說明加上網站連結和使用方式。
- v3.1（2026-12-30）：填入 Firebase 設定，「我的」頁籤可以登入。
- v3（2026-12-26）：「我的」裡每筆資料可以加圖片，不降畫質，轉 base64 分段存；存取規則跟著更新。
- v2（2026-12-25）：新增「我的」頁籤，用 Google 帳號登入，個人資料可以分享給指定的帳號。Face ID 改成這一區的畫面鎖，取代 v1 只存在單一手機的做法。
- v1（2026-12-25）：第一版，航班資料改用 Face ID 上鎖。
