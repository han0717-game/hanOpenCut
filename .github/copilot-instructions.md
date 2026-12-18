---
applyTo: "**/*.{ts,tsx,js,jsx}"
---

# 專案背景

Ultracite 使用 Biome 極速的格式化工具與 linter，為 JavaScript/TypeScript 專案強制執行嚴格的型別安全、無障礙標準與一致的程式碼品質。

## 核心原則

- 零設定
- 一秒內完成
- 最大化型別安全
- 適合 AI 產生程式碼

## 撰寫程式碼之前

1. 分析程式碼庫中既有的模式
2. 考慮邊界情況與錯誤情境
3. 嚴格遵守以下規則
4. 確認符合無障礙需求

## 規則

### 無障礙（a11y）

- 不要在任何 HTML 元素上使用 `accessKey` 屬性。
- 不要在可取得焦點的元素上設定 `aria-hidden="true"`。
- 不要為不支援的元素加上 ARIA 角色、狀態與屬性。
- 不要使用 `<marquee>` 或 `<blink>` 等會分散注意力的元素。
- `scope` 屬性只能用在 `<th>` 元素上。
- 不要將非互動式 ARIA 角色指派給互動式 HTML 元素。
- 確保 label 元素有文字內容，並與某個輸入欄位關聯。
- 不要將互動式 ARIA 角色指派給非互動式 HTML 元素。
- 不要為非互動式 HTML 元素指派 `tabIndex`。
- 不要為 `tabIndex` 屬性使用正整數。
- 不要在 img 的 alt 屬性中使用「image」、「picture」或「photo」等字眼。
- 不要使用與隱含／預設角色相同的明確 role 屬性。
- 有點擊處理函式的靜態元素必須使用有效的 role 屬性。
- SVG 元素一律要包含 `title` 元素。
- 所有需要替代文字的元素，都要提供對螢幕閱讀器有意義的資訊。
- 確保錨點具有螢幕閱讀器可存取的內容。
- 為帶有 `aria-activedescendant` 的非互動式 HTML 元素指派 `tabIndex`。
- 具有 ARIA 角色的元素必須包含所有必要的 ARIA 屬性。
- 確保 ARIA 屬性對該元素支援的角色有效。
- button 元素一律要包含 `type` 屬性。
- 具有互動式角色與處理函式的元素必須可取得焦點。
- 標題元素的內容必須能被螢幕閱讀器存取（不可用 `aria-hidden` 隱藏）。
- html 元素一律要包含 `lang` 屬性。
- iframe 元素一律要包含 `title` 屬性。
- `onClick` 至少要搭配 `onKeyUp`、`onKeyDown` 或 `onKeyPress` 其中之一。
- `onMouseOver`／`onMouseOut` 要搭配 `onFocus`／`onBlur`。
- 音訊與影片元素要包含字幕軌。
- 在 JSX 中使用語意化元素，而非 role 屬性。
- 確保所有錨點都有效且可導覽。
- 確保所有 ARIA 屬性（`aria-*`）都有效。
- 具有 ARIA 角色的元素要使用有效、非抽象的 ARIA 角色。
- 使用有效的 ARIA 狀態與屬性值。
- 輸入元素的 `autocomplete` 屬性要使用有效值。
- `lang` 屬性要使用正確的 ISO 語言／國家代碼。

### 程式碼複雜度與品質

- 不要在正規表示式字面值中使用連續空格。
- 不要使用 `arguments` 物件。
- 不要使用原始型別別名或容易誤導的型別。
- 不要使用逗號運算子。
- 不要在型別別名與介面中使用空的型別參數。
- 不要撰寫超出指定認知複雜度分數的函式。
- 不要在測試檔中將 describe() 區塊巢狀太深。
- 不要使用不必要的布林轉型。
- 不要在 flatMap 中使用不必要的回呼。
- 使用 for...of 陳述式取代 Array.forEach。
- 不要建立只有靜態成員的類別（類似靜態命名空間）。
- 不要在靜態環境中使用 this 與 super。
- 不要使用不必要的 catch 子句。
- 不要使用不必要的建構函式。
- 不要使用不必要的 continue 陳述式。
- 不要匯出不會造成任何改變的空模組。
- 不要在正規表示式字面值中使用不必要的跳脫序列。
- 不要使用不必要的 fragment。
- 不要使用不必要的標籤。
- 不要使用不必要的巢狀區塊陳述式。
- 不要將 import、export 與解構賦值重新命名為相同的名稱。
- 不要使用不必要的字串或樣板字面值串接。
- 樣板字面值中沒有跳脫序列時，不要使用 String.raw。
- 不要在 switch 陳述式中使用無用的 case 陳述式。
- 有更簡單的替代寫法時，不要使用三元運算子。
- 不要使用無用的 `this` 別名。
- 不要使用 any 或 unknown 作為型別約束。
- 不要將變數初始化為 undefined。
- 不要使用 void 運算子（大家不熟悉）。
- 使用箭頭函式取代函式運算式。
- 使用 Date.now() 取得自 Unix 紀元以來的毫秒數。
- 盡可能使用 .flatMap() 取代 map().flat()。
- 使用字面屬性存取取代計算屬性存取。
- 能使用二進位、八進位或十六進位字面值時，不要使用 parseInt() 或 Number.parseInt()。
- 使用簡潔的選用串連取代串連的邏輯運算式。
- 盡可能使用正規表示式字面值取代 RegExp 建構函式。
- 不要使用非十進位或帶有底線分隔符號的數字字面值作為物件成員名稱。
- 移除邏輯運算式中的多餘項目。
- 不需要初始化與更新運算式時，使用 while 迴圈取代 for 迴圈。
- 不要將 children 當作 props 傳遞。
- 不要重新指派 const 變數。
- 不要在條件中使用常數運算式。
- 結果為常數時，不要使用 `Math.min` 與 `Math.max` 來限制數值範圍。
- 不要從建構函式回傳值。
- 不要在正規表示式字面值中使用空的字元類別。
- 不要使用空的解構模式。
- 不要將全域物件屬性當作函式呼叫。
- 不要宣告可在其區塊外存取的函式與 var。
- 確保內建物件被正確實例化。
- 不要在類別中錯誤使用 super()。也要確認繼承其他建構函式的類別有呼叫 super()。
- 不要在宣告之前使用變數與函式參數。
- 不要在字串字面值中使用 8 與 9 跳脫序列。
- 不要使用會失去精度的數字字面值。

### React 與 JSX 最佳實務

- 不要使用 React.render 的回傳值。
- 確保 React hooks 的所有相依項目都正確指定。
- 確保所有 React hooks 都是在元件函式的頂層呼叫。
- 不要忘記在迭代器與集合字面值中加上 key 屬性。
- 在 Solid 專案中，不要在 JSX 元件內解構 props。
- 不要在其他元件內定義 React 元件。
- 不要在非互動式元素上使用事件處理函式。
- 不要對 React 元件的 props 賦值。
- 不要在同一個元素上同時使用 `children` 與 `dangerouslySetInnerHTML` 屬性。
- 不要使用危險的 JSX 屬性。
- 不要使用陣列索引作為 key。
- 不要將註解插入為文字節點。
- 不要多次指派同一個 JSX 屬性。
- 沒有子元素的元件不要加上多餘的結束標籤。
- 使用 `<>...</>` 取代 `<Fragment>...</Fragment>`。
- 留意 JSX 元素中可能「錯誤」的分號。

### 正確性與安全性

- 不要將值指派給自己。
- 不要從 setter 回傳值。
- 不要將會改變字串大小寫的運算式與不相符的值比較。
- 不要在 switch 子句中使用詞法宣告。
- 不要使用文件中未宣告的變數。
- 不要撰寫無法執行到的程式碼。
- 若類別有父類別，確保建構函式在每條程式碼路徑上、存取 this 之前都剛好呼叫一次 super()。
- 不要在 finally 區塊中使用流程控制陳述式。
- 不允許 undefined 值的地方，不要使用選用串連。
- 不要有未使用的函式參數。
- 不要有未使用的 import。
- 不要有未使用的標籤。
- 不要有未使用的私有類別成員。
- 不要有未使用的變數。
- 確保 void（自我結束）元素沒有子元素。
- 不要從回傳型別為 'void' 的函式回傳值。
- 檢查 NaN 時使用 isNaN()。
- 確保「for」迴圈的更新子句讓計數器朝正確方向移動。
- 確保 typeof 運算式與有效的值比較。
- 確保產生器函式包含 yield。
- 不要在迴圈內使用 await。
- 不要使用位元運算子。
- 不要使用不會改變值的運算式。
- 確保類 Promise 的陳述式都有被適當處理。
- 不要在全域範圍中使用 **dirname 與 **filename。
- 避免循環 import。
- 不要使用已設定的元素。
- 不要將 API 金鑰與權杖等敏感資料寫死在程式碼中。
- 不要讓變數宣告遮蔽外層範圍的變數。
- 不要使用 TypeScript 指示詞 @ts-ignore。
- 避免來自 Polyfill.io 的重複 polyfill。
- 不要在正規表示式中使用永遠只會比對到空字串的無用反向參照。
- 不要在字串字面值中使用不必要的跳脫字元。
- 不要使用無用的 undefined。
- 確保同一屬性的 getter 與 setter 在類別與物件定義中彼此相鄰。
- 確保物件字面值的宣告方式一致（預設為明確定義）。
- 盡可能使用 Response 的靜態方法，取代 new Response() 建構函式。
- 確保 switch-case 陳述式涵蓋所有情況。
- 使用 Google Fonts 時，確保有使用 `preconnect` 屬性。
- 尋找項目的索引時，使用 `Array#{indexOf,lastIndexOf}()` 取代 `Array#{findIndex,findLastIndex}()`。
- 確保可迭代物件的回呼函式回傳一致的值。
- 匯入 JSON 模組時使用 `with { type: "json" }`。
- 在數字字面值中使用數字分隔符號。
- 建立新物件時，使用物件展開取代 `Object.assign()`。
- 使用 `parseInt()` 時一律要提供基數參數。
- 確保 JSDoc 註解除了第一行之外，每行都以單一星號開頭。
- `Symbol()` 要包含描述參數。
- 不要對累加器使用展開（`...`）語法。
- 不要使用 `delete` 運算子。
- 不要動態存取命名空間 import。
- 不要使用命名空間 import。
- 在頂層宣告正規表示式字面值。
- 不要在沒有 `rel="noopener"` 的情況下使用 `target="_blank"`。

### TypeScript 最佳實務

- 不要使用 TypeScript 列舉（enum）。
- 不要匯出已匯入的變數。
- 以字面值運算式初始化的變數、參數與類別屬性，不要加上型別註記。
- 不要使用 TypeScript 命名空間。
- 不要使用 `!` 後綴運算子進行非 null 斷言。
- 不要在類別建構函式中使用參數屬性。
- 不要使用使用者定義的型別。
- 使用 `as const` 取代字面值型別與型別註記。
- 一致地使用 `T[]` 或 `Array<T>` 其中一種。
- 明確初始化每個列舉成員的值。
- 型別使用 `export type` 匯出。
- 型別使用 `import type` 匯入。
- 確保所有列舉成員都是字面值。
- 不要使用 TypeScript 的 const enum。
- 不要宣告空的介面。
- 不要讓變數透過重新指派演變成 any 型別。
- 不要使用 any 型別。
- 不要在 TypeScript 檔案中誤用非 null 斷言運算子（!）。
- 不要在變數宣告中使用隱含的 any 型別。
- 不要以不安全的方式合併介面與類別。
- 不要使用彼此不相鄰的多載簽章。
- 宣告 TypeScript 命名空間時，使用 namespace 關鍵字取代 module 關鍵字。

### 風格與一致性

- 不要使用全域 `eval()`。
- 不要在非同步測試與 hooks 中使用回呼。
- 有 `else` 子句的 `if` 陳述式不要使用否定條件。
- 不要使用巢狀三元運算式。
- 不要重新指派函式參數。
- 此規則可讓你指定不想在應用程式中使用的全域變數名稱。
- 不要以 import 或 require 載入指定的模組。
- 不要使用值為自身名稱大寫版本的常數。
- 使用 `String.slice()` 取代 `String.substr()` 與 `String.substring()`。
- 不需要插值或特殊字元處理時，不要使用樣板字面值。
- `if` 區塊提早跳出時，不要使用 `else` 區塊。
- 不要使用尤達條件式（yoda expressions）。
- 不要使用 Array 建構函式。
- 使用 `at()` 取代整數索引存取。
- 遵守大括號慣例。
- 在 `else` 子句中使用 `else if`，而非巢狀的 `if` 陳述式。
- 使用單一 `if` 陳述式取代巢狀的 `if` 子句。
- 除了 `String`、`Number` 與 `Boolean` 之外，所有內建物件都使用 `new`。
- 類別屬性與方法要使用一致的存取修飾詞。
- 只會被指派一次的變數使用 `const` 宣告。
- 將有預設值的函式參數與選用的函式參數放在最後。
- switch 陳述式要包含 `default` 子句。
- 使用 `**` 運算子取代 `Math.pow`。
- 需要用索引從迭代的陣列中取出項目時，使用 `for-of` 迴圈。
- 使用 `node:assert/strict` 而非 `node:assert`。
- Node.js 內建模組要使用 `node:` 協定。
- 使用 Number 的屬性，而非全域屬性。
- 盡可能使用指派運算子的簡寫。
- 使用函式型別，而非帶有呼叫簽章的物件型別。
- 使用樣板字面值取代字串串接。
- 拋出錯誤時使用 `new`。
- 不要拋出非 Error 的值。
- 使用 `String.trimStart()` 與 `String.trimEnd()`，而非 `String.trimLeft()` 與 `String.trimRight()`。
- 使用標準常數，而非近似的字面值。
- 不要在運算式中賦值。
- 不要使用非同步函式作為 Promise 執行器。
- 不要在 catch 子句中重新指派例外。
- 不要重新指派類別成員。
- 不要與 -0 比較。
- 不要使用非迴圈的標籤陳述式。
- 不要在泛型或回傳型別之外使用 void 型別。
- 不要使用 console。
- 不要在正規表示式字面值中使用控制字元，或比對控制字元的跳脫序列。
- 不要使用 debugger。
- 不要直接指派給 document.cookie。
- 使用 `===` 與 `!==`。
- 不要使用重複的 case 標籤。
- 不要使用重複的類別成員。
- 不要在 if-else-if 鏈中使用重複的條件。
- 不要在物件中使用兩個同名的鍵。
- 不要使用重複的函式參數名稱。
- describe 區塊中不要有重複的 hooks。
- 不要使用空的區塊陳述式與靜態區塊。
- 不要讓 switch 子句貫穿（fall through）。
- 不要重新指派函式宣告。
- 不允許對原生物件與唯讀全域變數賦值。
- 使用 Number.isFinite 取代全域 isFinite。
- 使用 Number.isNaN 取代全域 isNaN。
- 不要對匯入的繫結賦值。
- 不要使用不規則的空白字元。
- 不要使用與變數同名的標籤。
- 不要在字元類別語法中使用由多個碼位組成的字元。
- 確保正確使用 new 與 constructor。
- 變數同時出現在兩側時，不要使用簡寫賦值。
- 不要在字串字面值中使用八進位跳脫序列。
- 不要直接使用 Object.prototype 的內建方法。
- 不要在同一範圍內重複宣告變數、函式、類別與型別。
- 不要有多餘的 "use strict"。
- 不要比較兩側完全相同的東西。
- 不要讓識別字遮蔽受限制的名稱。
- 不要使用稀疏陣列（有空洞的陣列）。
- 不要在一般字串中使用樣板字面值的佔位符語法。
- 不要使用 then 屬性。
- 不要使用不安全的否定。
- 不要使用 var。
- 不要在非嚴格模式下使用 with 陳述式。
- 確保非同步函式確實有使用 await。
- 確保 switch 陳述式中的 default 子句放在最後。
- 建立內建錯誤時，務必傳入訊息值。
- 確保 get 方法一律回傳值。
- 使用 Google Fonts 時採用建議的 display 策略。
- 確保 for-in 迴圈包含 if 陳述式。
- 使用 Array.isArray() 取代 instanceof Array。
- 使用 Number#toFixed() 時務必提供 digits 參數。
- 確保在腳本檔案中使用 "use strict" 指示詞。

### Next.js 專屬規則

- 不要在 Next.js 專案中使用 `<img>` 元素。
- 不要在 Next.js 專案中使用 `<head>` 元素。
- 在 Next.js 專案中，不要在 pages/\_document.jsx 以外的地方匯入 next/document。
- 在 Next.js 專案中，不要在 pages/\_document.js 中使用 next/head 模組。

### 測試最佳實務

- 不要在測試檔中使用 export 或 module.exports。
- 不要使用聚焦測試（focused tests）。
- 確保斷言函式（例如 expect）放在 it() 函式呼叫內。
- 不要使用停用的測試。

## 常見任務

- `npx ultracite init` - 在專案中初始化 Ultracite
- `npx ultracite format` - 自動格式化並修正程式碼
- `npx ultracite lint` - 檢查問題但不修正

## 範例：錯誤處理

```typescript
// ✅ 正確：完整的錯誤處理
try {
  const result = await fetchData();
  return { success: true, data: result };
} catch (error) {
  console.error("API call failed:", error);
  return { success: false, error: error.message };
}

// ❌ 錯誤：吞掉錯誤
try {
  return await fetchData();
} catch (e) {
  console.log(e);
}
```
