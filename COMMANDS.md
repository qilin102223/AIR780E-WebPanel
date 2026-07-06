# AIR780E 常用 AT 指令整理

資料來源：OpenLuat AIR780E AT 指令手冊頁面與 PDF V1.6.8，最後修改 2026-03-16。

## 基本資訊

| 指令 | 用途 | 備註 |
| --- | --- | --- |
| `AT` | 測試 AT 通道 | 回 `OK` 表示通訊正常 |
| `ATI` | 查產品與韌體摘要 | 常用於確認 AT 韌體類型 |
| `AT+CGMI` | 查製造商 | 回傳製造商名稱 |
| `AT+CGMM` | 查模組型號 | 回傳模組型號 |
| `AT+CGMR` | 查模組版本 | 回傳版本資訊 |
| `AT+VER` | 查 Firmware 版本 | 合宙擴充指令 |
| `AT^HVER` | 查硬體平台版本 | 合宙擴充指令 |
| `AT+CGSN` | 查 IMEI | 裝置識別碼 |
| `AT+ICCID` / `AT+CCID` | 查 SIM ICCID | 有值通常表示 SIM 可讀 |
| `AT+CIMI` | 查 IMSI | SIM 使用者識別碼 |
| `AT+CPIN?` | 查 SIM 狀態 | `READY` 表示 SIM 可用 |

## 訊號、註冊與附著

| 指令 | 用途 | 備註 |
| --- | --- | --- |
| `AT+CSQ` | 查 RSSI/BER | RSSI 可換算約略 dBm |
| `AT+CESQ` | 查延伸訊號品質 | LTE 可得 RSRQ/RSRP |
| `AT+CREG?` | 查網路註冊 | `stat=1` 本地網，`5` 漫遊網 |
| `AT+CEREG?` | 查 EPS 註冊 | LTE/E-UTRAN 註冊狀態 |
| `AT+CGATT?` | 查封包域附著 | `1` 附著，`0` 分離 |
| `AT+CGATT=1` | 重新附著封包域 | 注網成功但未附著時使用 |
| `AT+COPS?` | 查目前營運商 | 可得 MCC/MNC 與接入技術 |
| `AT+COPS=?` | 掃描可用營運商 | 可能耗時很久 |
| `AT*BANDIND?` | 查目前工作頻段 | 可觀察 band 與 AcT |
| `AT^SYSINFO` | 查系統資訊 | 總覽目前系統狀態 |

## APN / PDP / 網路資料承載

| 指令 | 用途 | 備註 |
| --- | --- | --- |
| `AT+CGDCONT?` | 查 PDP 上下文 | `cid=1` 通常是預設/RNDIS；`cid=6` TCP/UDP/PING；`cid=7` HTTP/FTP |
| `AT+CGDCONT=1,"IP","apn"` | 設預設 PDP APN | 公網卡常用；文件範例建議重啟後生效 |
| `AT+CPNETAPN?` | 查專網 APN/帳密/鑑權 | 顯示 `MODE/APN/USR/PWD/AUTHMODE` |
| `AT+CPNETAPN=2,"apn","user","pwd",auth` | 設專網 APN 並立即生效 | `auth`: `0` 無、`1` PAP、`2` CHAP |
| `AT+CSTT?` | 查 TCPIP 場景 APN | 用於 TCP/UDP/PING 場景 |
| `AT+CSTT="apn","user","pwd"` | 設 TCPIP 場景 APN | 需在 `IP INITIAL` 狀態 |
| `AT+CIICR` | 激活移動場景 | TCPIP 場景啟用資料連線 |
| `AT+CIFSR` | 查本地 IP | 移動場景激活後可用 |
| `AT+CGPADDR` | 查 PDP 位址 | 顯示 PDP IP |
| `AT+CGCONTRDP=1` | 查 CID 承載細節 | APN、本地 IP、DNS、閘道等 |
| `AT+CIPSTATUS` | 查 TCPIP 狀態 | 確認 `IP INITIAL` 等狀態 |
| `AT+CIPSHUT` | 關閉移動場景 | 重置 TCPIP 狀態 |

## 漫遊、營運商與接入

| 指令 | 用途 | 備註 |
| --- | --- | --- |
| `AT^SYSCONFIG?` | 查網路模式/接入順序/漫遊/域 | 回 `mode,acqorder,roam,srvdomain` |
| `AT^SYSCONFIG=2,0,1,3` | 自動模式並允許漫遊 | `roam=1` 允許漫遊；`3` ANY domain |
| `AT^SYSCONFIG=2,0,0,3` | 自動模式並禁止漫遊 | 可避免漫遊註冊 |
| `AT+COPS=0` | 自動選網 | 回自動營運商選擇 |
| `AT+COPS=1,2,"46692",7` | 手動註冊指定 MCC/MNC 的 LTE | `format=2` 數字 MCC+MNC；`AcT=7` LTE |
| `AT+COPS=4,2,"46692",7` | 先手動指定，失敗改自動 | 較不容易卡在不可用網路 |
| `AT+COPS=2` | 退網 | 會保持退網直到改回 `0/1/4` |

## 小區與現場診斷

| 指令 | 用途 | 備註 |
| --- | --- | --- |
| `AT+CCED=0,1` | 查服務小區 | 回 MCC/MNC、漫遊旗標、band、EARFCN、cell ID、RSRP、RSRQ、TAC、PCI |
| `AT+CCED=0,2` | 查鄰小區 | 可比較周邊小區訊號 |
| `AT+EEMGINFO?` | 查工程模式小區資訊 | 手冊列於網路服務類，作為服務/鄰區資訊輔助 |
| `AT+ECSTATUS` | 查 UE 關鍵狀態 | PHY/L2/RRC/EMM/PLMN/ESM/CCM 總覽 |
| `AT+CIPPING="8.8.8.8"` | Ping 測試 | 需資料承載可用 |

## USB / RNDIS / ECM 網卡

| 指令 | 用途 | 備註 |
| --- | --- | --- |
| `AT+SETUSB?` | 查 USB 模式 | 回 `mode/vid/pid` |
| `AT+SETUSB=1` | 設 RNDIS+AT+PPP+DIAG | 預設 USB 模式 |
| `AT+SETUSB=2` | 設 ECM+AT+PPP+DIAG | Linux/macOS 常用 ECM |
| `AT+RNDISCALL?` | 查 RNDIS/ECM 功能 | 查網卡功能開關 |
| `AT+RNDISCALL=1` | 開啟 RNDIS/ECM 功能 | 依 USB 模式提供網卡 |
| `AT+RNDISCALL=0` | 關閉 RNDIS/ECM 功能 | 停用網卡 |
| `AT+ROUTEIP?` | 查 RNDIS 閘道 IP | 韌體/型號選用；COM8 的 Air780EPT V2006 回 `ERROR` |
| `AT+ROUTEIP="192.168.42.2"` | 改 RNDIS 閘道 IP | 文件限制為 `192.168.X.2` 型態；需確認韌體支援 |
| `AT+SYSNV=1,"ureboot",1` | 重新打開 USB | 部分 USB 設定後可用 |
| `AT+MIFIMAC=R` | 讀 MAC 地址 | 韌體/型號選用；COM8 的 Air780EPT V2006 回 `ERROR` |

## 簡訊（SMS）

| 指令 | 用途 | 備註 |
| --- | --- | --- |
| `AT+CMGF=1` | 設文字模式 | 收發前必設；`0` 為 PDU 模式 |
| `AT+CSMP=17,167,0,<dcs>` | 設文字模式參數 | `dcs=0` 英數（GSM）、`dcs=8` 中文（UCS2） |
| `AT+CMGS="號碼"` | 發簡訊（文字模式） | 回 `>` 後輸入內容，`Ctrl+Z`(0x1A) 送出、`ESC`(0x1B) 取消。COM8 實測：文字模式內文一律被當原始位元組送出、**不理會 CSCS**，hex 也不會轉回文字，只適合純英數 |
| `AT+CMGF=0` + `AT+CMGS=<len>` | 發簡訊（PDU 模式） | 中文唯一可靠做法：自行組 SMS-SUBMIT PDU（DCS=08 UCS2），`<len>` 為不含 SCA 的位元組數；UI 發中文即走此路徑 |
| `AT+CMGL="ALL"` | 列出所有簡訊 | stat 需大寫；`REC UNREAD`/`REC READ`/`STO SENT`/`STO UNSENT` |
| `AT+CMGR=<index>` | 讀指定簡訊 | |
| `AT+CMGD=<index>` | 刪指定簡訊 | |
| `AT+CMGD=1,4` | 刪除所有簡訊 | `delflag=4` 含未讀，index 被忽略 |
| `AT+CPMS?` | 查儲存空間 | 回 `"SM",已用,上限,...` |
| `AT+CSCA?` | 查簡訊中心 | 由 SIM 提供 |
| `AT+CNMI=2,1` | 開新簡訊通知 | 新簡訊回報 URC `+CMTI: "SM",<index>` |

## 風險較高的控制

| 指令 | 用途 | 備註 |
| --- | --- | --- |
| `AT+CFUN?` | 查功能模式 | `1` 全功能，`4` 飛航模式 |
| `AT+CFUN=1,1` | 重啟協議/模組 | 常用於 APN 設定後重啟 |
| `AT+CFUN=4` | 飛航模式 | 關閉 RF 收發 |
| `AT+RESET` | 重啟模組 | 合宙重啟指令 |
| `AT&F` | 恢復出廠設定 | 會改回預設參數，使用前需確認 |
| `AT+RSTSET` | 重啟並恢復出廠設定 | 高風險，需人工確認 |
