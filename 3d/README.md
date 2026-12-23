# 新北高中 3D 校園導覽

以提供的校園導覽地圖和制服參考圖製作。校舍及道路依原圖的相對位置配置，高度、背面、立面、路線和角色造型為示意。學生和司機的話是導覽用的虛構對話。

[開啟互動地圖](https://woodhouse-crypto.github.io/ntsh.map/3d/) ｜ [查看校徽廣場](https://woodhouse-crypto.github.io/ntsh.map/3d/#plaza)

## 開啟地圖

下載本目錄的 `index.html`，用支援 WebGL 2 的瀏覽器開啟。地圖和模型已內嵌，開啟時不需要安裝套件或下載外部資源。若行動裝置的檔案預覽器不執行網頁程式，請改用瀏覽器開啟網頁版。

## 操作

- 在清單搜尋或依「校舍」「運動」「景點」篩選地點，也能直接點建築或標籤。手機可按「找地點」。
- 滑鼠左鍵或單指拖曳可旋轉並調整俯仰，滑鼠滾輪或雙指開合可縮放。按住滑鼠右鍵拖曳或雙指一起移動可平移。
- 點選同學、汽車或對話泡泡後，可按「前往」移到該角色介紹的地點。與車輛對話時，車流會暫停至對話結束。
- 「2D」可切到俯視，再按「3D」回到斜視。羅盤可恢復原圖方向，小屋按鈕可回到初始全景。
- 方向鍵控制角度，按住 Shift 搭配方向鍵平移。用加減鍵縮放，Home 回全景，Esc 收起介紹。

## 編輯與重建

原始碼使用 JavaScript 和 Three.js。使用 Node.js 22 或更新版，在本目錄依序執行下列指令。

```sh
npm ci
npm test
npm run build
```

建置後會更新本目錄的 `index.html`。若需在本機測試，可執行 `python3 -m http.server 3000 --bind 127.0.0.1`，再用瀏覽器開啟 http://127.0.0.1:3000/ 。

- `src/places.js` 包含地點名稱、範圍、介紹與特寫鏡頭。
- `src/life.js` 包含學生與車輛模型、路線、對話和導覽連結。
- `src/ground.js`、`src/landscape.js`、`src/architecture.js` 分別繪製地面、植栽設施和校舍。
- `src/model.js` 和 `src/cache.js` 處理幾何物件、燈光和靜態場景快取。
- `src/index.html`、`src/style.css`、`src/art.js` 和 `src/main.js` 包含介面、插圖、互動和運鏡。

Three.js 與 Lucide 的授權聲明已隨輸出檔內嵌。
