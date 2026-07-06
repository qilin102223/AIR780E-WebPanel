# AIR780E WebSerial 管理台

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![No build step](https://img.shields.io/badge/build-none-lightgrey.svg)
![Browser](https://img.shields.io/badge/browser-Chrome%20%7C%20Edge-yellow.svg)

這是一個本機靜態 Web UI，用 WebSerial 連線 AIR780E / AIR780E AT 埠，整理並操作 OpenLuat AIR780E 常用 AT 指令。

不需要安裝任何套件或建置流程，純 HTML/CSS/JS，Clone 下來就能開啟。

**線上示範：** https://air780e.mygo.tw/ （需使用支援 WebSerial 的瀏覽器，並自備 USB 連接的 AIR780E 模組）

## 功能

- 查看基本資訊：製造商、型號、韌體、IMEI、ICCID、IMSI、SIM 狀態。
- 連線成功後自動執行完整狀態讀取，也可在狀態頁手動按「讀取全部」。
- 查看網路狀態：RSSI/RSRP/RSRQ、CREG/CEREG、CGATT、COPS、SYSCONFIG。
- APN / PDP 管理：自動整理 PDP、專網、TCPIP 場景 APN，並可從已讀到的 APN 清單回填表單。
- 網路接入：分成「選擇營運商」「漫遊與網路模式」「資料連線」「基地台診斷」四個區塊，自動/手動 `AT+COPS`、`AT^SYSCONFIG`、`AT+CGATT` 與小區查詢各自歸位，危險操作（退網、中斷資料網路）以紅色按鈕標示並需確認。
- USB 網卡管理：把 USB mode、RNDIS/ECM、VID/PID、選用功能整理成 dashboard。
- 簡訊：收件匣列表（自動解 UCS2 中文）、發送（中文自動轉 UCS2）、刪除、`+CMTI` 新簡訊自動刷新。
- 常用 AT 指令庫：依分類搜尋、複製、直接送出。
- AT 終端機：桌機固定在右側同層欄位，預設顯示且可收合；手機保留獨立終端分頁，可手動送指令、複製或下載 log。
- 鄰近小區：支援整理 `AT+CCED=0,2` 與 `AT+ECSTATUS` 的 `INTRA/INTER NCELL` 回報。

## 需求

- 支援 [WebSerial API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Serial_API) 的瀏覽器（Chrome 或 Edge，桌機版）。
- WebSerial 需要安全來源，請用 `localhost` 或 HTTPS 開啟，不能直接用 `file://` 開啟 `index.html`。
- AIR780E / AIR780E AT 模組透過 USB 連接電腦，並已安裝好對應的 USB 序列埠驅動。

## 開始使用

```bash
git clone https://github.com/qilin102223/AIR780E-WebPanel.git
cd AIR780E-WebPanel
python -m http.server 5173 --bind 127.0.0.1
```

然後打開：

```text
http://127.0.0.1:5173/
```

連線時請選模組的 USB AT 序列埠，不是 RNDIS/ECM 網卡介面。

## 文件

- `COMMANDS.md`：AIR780E 常用 AT 指令整理。
- `index.html`：Material 3 風格 Web UI。
- `styles.css`：Material 3 token 與版面樣式。
- `app.js`：WebSerial、AT queue、回應解析與 UI 邏輯。

## 注意

- `AT+COPS=?` 會掃描營運商，可能耗時數十秒到數分鐘。
- COM8 實測的 Air780EPT V2006 對 `AT+ROUTEIP?`、`AT+MIFIMAC=R` 回 `ERROR`，所以預設刷新不會主動送這兩個選用指令。
- `AT+CFUN=1,1`、`AT+RESET`、`AT+SYSNV=1,"ureboot",1` 可能造成序列埠短暫斷線。
- `AT+COPS=2` 會退網，必須再送 `AT+COPS=0` 或手動註冊才能恢復。
- `AT&F`、`AT+RSTSET` 屬高風險恢復出廠操作，UI 指令庫只提供查找與手動確認。

## 貢獻

歡迎提出 Issue 或 PR，例如補充其他型號/韌體版本的實測結果、修正 AT 指令回應解析等。

## 授權

本專案採用 [MIT License](LICENSE)。
