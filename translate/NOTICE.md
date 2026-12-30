# 這個資料夾的來源和授權

檔案都是原作者發布的原檔，只改了檔名，沒有改內容。`worker.js` 是這個專案自己寫的。

## 翻譯模型 `models/`

Mozilla 的 Firefox 翻譯模型，授權 [MPL 2.0](https://www.mozilla.org/MPL/2.0/)。原始碼和說明：https://github.com/mozilla/translations 。下載位置：

- zh_hant-en：https://storage.googleapis.com/moz-fx-translations-data--303e-prod-translations-data/models/zh_hant-en/zh_hant_openlid_zh_tw_lr0002_WJi5Ozi7SZWC6hgfD5GhTA/exported/
- en-th：https://storage.googleapis.com/moz-fx-translations-data--303e-prod-translations-data/models/en-th/new-opuscleaner-en-th-onestage-topk10_WIvJuHhrSyiXLtJBJOUrsA/exported/
- th-en：https://storage.googleapis.com/moz-fx-translations-data--303e-prod-translations-data/models/th-en/new-opuscleaner-en-th_aIiNAAZbRny4ODcYGOMlEA/exported/
- en-zh_hant：https://storage.googleapis.com/moz-fx-translations-data--303e-prod-translations-data/models/en-zh_hant/zh_hant_llmaat_finetune10M_qe8_f2_aQ8azdOMQOSBVjBDOVDIZQ/exported/

## 翻譯引擎 `bergamot.js`、`bergamot.wasm`

Bergamot Translator，授權 [MPL 2.0](https://www.mozilla.org/MPL/2.0/)。原始碼：https://github.com/browsermt/bergamot-translator 。使用 npm 套件 `@anylang/bergamot-wasm` 1.0.0 編好的版本：https://github.com/translate-tools/core 。

## 文字辨識 `ocr/`

- `tesseract.min.js`、`worker.min.js`：Tesseract.js 7.0.0，授權 [Apache 2.0](https://www.apache.org/licenses/LICENSE-2.0)。https://github.com/naptha/tesseract.js 。內含 regenerator-runtime（MIT）、buffer（MIT）、ieee754（BSD-3-Clause）、zlib.js（MIT）。
- `tesseract-core-simd-lstm.wasm.js`：tesseract.js-core 7.0.0，授權 Apache 2.0。https://github.com/naptha/tesseract.js-core
- `tha.traineddata.gz`、`eng.traineddata.gz`：Tesseract 的泰文和英文辨識資料，授權 Apache 2.0。https://github.com/tesseract-ocr/tessdata_best ，由 npm 套件 `@tesseract.js-data/tha`、`@tesseract.js-data/eng` 提供。
