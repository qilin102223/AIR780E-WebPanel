const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));

const COMMAND_GROUPS = [
  {
    title: "基本資訊",
    items: [
      ["AT", "測試 AT 通道"],
      ["ATI", "查產品與韌體摘要"],
      ["AT+CGMI", "查製造商"],
      ["AT+CGMM", "查模組型號"],
      ["AT+CGMR", "查模組版本"],
      ["AT+VER", "查 Firmware 版本"],
      ["AT^HVER", "查硬體平台版本"],
      ["AT+CGSN", "查 IMEI"],
      ["AT+ICCID", "查 SIM ICCID"],
      ["AT+CIMI", "查 IMSI"],
      ["AT+CPIN?", "查 SIM 狀態"]
    ]
  },
  {
    title: "訊號與註冊",
    items: [
      ["AT+CSQ", "查 RSSI / BER"],
      ["AT+CESQ", "查延伸訊號品質"],
      ["AT+CREG?", "查網路註冊狀態"],
      ["AT+CEREG?", "查 LTE EPS 註冊狀態"],
      ["AT+CGATT?", "查封包域附著"],
      ["AT+CGATT=1", "重新附著封包域"],
      ["AT+COPS?", "查目前營運商"],
      ["AT+COPS=?", "掃描可用營運商，可能耗時很久", 180000],
      ["AT*BANDIND?", "查目前工作頻段"],
      ["AT^SYSINFO", "查系統資訊"]
    ]
  },
  {
    title: "APN / PDP",
    items: [
      ["AT+CGDCONT?", "查 PDP 上下文"],
      ['AT+CGDCONT=1,"IP","internet"', "設定預設 PDP APN 範例"],
      ["AT+CPNETAPN?", "查專網 APN / 帳密 / 鑑權"],
      ['AT+CPNETAPN=2,"apn","","",0', "設定專網 APN 並立即生效範例"],
      ["AT+CGCONTRDP=1", "查 CID 1 承載細節"],
      ["AT+CGPADDR", "查 PDP 位址"],
      ["AT+CSTT?", "查 TCPIP 場景 APN"],
      ["AT+CIPSTATUS", "查 TCPIP 狀態"],
      ["AT+CIPSHUT", "關閉移動場景"],
      ["AT+CIICR", "激活移動場景", 45000],
      ["AT+CIFSR", "查本地 IP"]
    ]
  },
  {
    title: "漫遊、營運商與小區",
    items: [
      ["AT^SYSCONFIG?", "查網路模式、接入順序、漫遊與域"],
      ["AT^SYSCONFIG=2,0,1,3", "自動模式並允許漫遊"],
      ["AT^SYSCONFIG=2,0,0,3", "自動模式並禁止漫遊"],
      ["AT+COPS=0", "自動選網"],
      ['AT+COPS=1,2,"46692",7', "手動接入指定 LTE 營運商範例"],
      ['AT+COPS=4,2,"46692",7', "指定失敗時回自動選網範例"],
      ["AT+CCED=0,1", "查服務小區"],
      ["AT+CCED=0,2", "查鄰小區"],
      ["AT+EEMGINFO?", "查工程模式 LTE 服務/鄰區資訊"],
      ["AT+ECSTATUS", "查 UE 關鍵狀態"]
    ]
  },
  {
    title: "USB / RNDIS / ECM",
    items: [
      ["AT+SETUSB?", "查 USB 模式"],
      ["AT+SETUSB=1", "設定 RNDIS + AT + PPP + DIAG"],
      ["AT+SETUSB=2", "設定 ECM + AT + PPP + DIAG"],
      ["AT+RNDISCALL?", "查 RNDIS / ECM 開關"],
      ["AT+RNDISCALL=1", "開啟 RNDIS / ECM"],
      ["AT+RNDISCALL=0", "關閉 RNDIS / ECM"],
      ["AT+ROUTEIP?", "查 RNDIS 閘道 IP"],
      ['AT+ROUTEIP="192.168.42.2"', "設定 RNDIS 閘道 IP"],
      ['AT+SYSNV=1,"ureboot",1', "重新打開 USB"],
      ["AT+MIFIMAC=R", "讀 MAC 地址"]
    ]
  },
  {
    title: "簡訊",
    items: [
      ["AT+CPMS?", "查簡訊儲存空間"],
      ["AT+CSCA?", "查簡訊中心號碼"],
      ["AT+CMGF=1", "設文字模式（收發前必設）"],
      ["AT+CNMI=2,1", "開新簡訊通知 (+CMTI)"],
      ['AT+CMGL="ALL"', "列出所有簡訊", 30000],
      ["AT+CMGR=1", "讀第 1 則簡訊"],
      ["AT+CMGD=1", "刪第 1 則簡訊"],
      ["AT+CMGD=1,4", "刪除所有簡訊（含未讀）"]
    ]
  },
  {
    title: "高風險控制",
    items: [
      ["AT+CFUN?", "查功能模式"],
      ["AT+CFUN=1,1", "重啟模組或協議棧"],
      ["AT+CFUN=4", "進入飛航模式"],
      ["AT+RESET", "重啟模組"],
      ["AT&F", "恢復出廠設定"],
      ["AT+RSTSET", "重啟並恢復出廠設定"]
    ]
  }
];

const FULL_REFRESH = [
  "AT",
  "ATI",
  "AT+CGMI",
  "AT+CGMM",
  "AT+CGMR",
  "AT+VER",
  "AT^HVER",
  "AT+CGSN",
  "AT+ICCID",
  "AT+CIMI",
  "AT+CPIN?",
  "AT+CSQ",
  "AT+CESQ",
  "AT+CREG?",
  "AT+CEREG?",
  "AT+CGATT?",
  "AT+COPS?",
  "AT^SYSCONFIG?",
  "AT+CGDCONT?",
  "AT+CPNETAPN?",
  "AT+CGCONTRDP=1",
  "AT+SETUSB?",
  "AT+RNDISCALL?",
  "AT+CCED=0,1",
  "AT+CCED=0,2",
  "AT+ECSTATUS",
  "AT+CNMI=2,1",
  "AT+CPMS?"
];

const SEQUENCES = {
  "query-apn": ["AT+CGDCONT?", "AT+CPNETAPN?", "AT+CSTT?", "AT+CGCONTRDP=1", "AT+CGPADDR"],
  "query-network": ["AT+CSQ", "AT+CESQ", "AT+CREG?", "AT+CEREG?", "AT+CGATT?", "AT+COPS?", "AT^SYSCONFIG?", "AT+CCED=0,1", "AT+CCED=0,2"],
  "query-usb": ["AT+SETUSB?", "AT+RNDISCALL?"],
  "query-sms": ["AT+CMGF=1", "AT+CNMI=2,1", "AT+CSCA?", "AT+CPMS?", { command: 'AT+CMGL="ALL"', timeout: 30000 }]
};

const SMS_STAT_LABEL = {
  "REC UNREAD": "未讀",
  "REC READ": "已讀",
  "STO SENT": "已儲存（已送）",
  "STO UNSENT": "草稿"
};

const REG_STAT = {
  "0": "未註冊",
  "1": "已註冊，本地網",
  "2": "搜尋中",
  "3": "註冊被拒",
  "4": "未知",
  "5": "已註冊，漫遊",
  "6": "本地 SMS only",
  "7": "漫遊 SMS only",
  "8": "僅緊急承載",
  "9": "本地 CSFB not preferred",
  "10": "漫遊 CSFB not preferred",
  "11": "僅緊急服務"
};

const ACT_LABEL = {
  "0": "GSM",
  "1": "GSM Compact",
  "2": "UTRAN",
  "3": "GSM w/EGPRS",
  "4": "UTRAN HSDPA",
  "5": "UTRAN HSUPA",
  "6": "UTRAN HSDPA/HSUPA",
  "7": "LTE / E-UTRAN",
  "8": "HSPA+"
};

const USB_MODE_LABEL = {
  "1": "RNDIS + AT + PPP + DIAG",
  "2": "ECM + AT + PPP + DIAG",
  "3": "保留"
};

const state = {
  log: "",
  connected: false,
  summaries: {
    apn: [],
    network: [],
    usb: []
  },
  apnProfiles: new Map(),
  pdp: {},
  network: {},
  usb: {},
  neighbors: [],
  neighborsQueried: false,
  sms: [],
  smsQueried: false,
  contexts: new Map(),
  cpnet: {},
  ccedKind: null,
  ecStatusLines: []
};

class WebSerialAtConsole {
  constructor() {
    this.port = null;
    this.reader = null;
    this.writer = null;
    this.decoder = new TextDecoder();
    this.encoder = new TextEncoder();
    this.reading = false;
    this.pending = null;
    this.lineBuffer = "";
  }

  get isConnected() {
    return Boolean(this.port && this.writer);
  }

  async connect(baudRate) {
    if (!("serial" in navigator)) {
      throw new Error("WebSerial is not available in this browser.");
    }
    this.port = await navigator.serial.requestPort();
    await this.port.open({ baudRate });
    this.writer = this.port.writable.getWriter();
    this.reading = true;
    this.readLoop();
  }

  async disconnect() {
    this.reading = false;
    if (this.pending) {
      this.finishPending("disconnect");
    }
    if (this.reader) {
      try {
        await this.reader.cancel();
      } catch (error) {
        appendTerminal(`\n[reader cancel] ${error.message}\n`);
      }
    }
    if (this.writer) {
      try {
        this.writer.releaseLock();
      } catch (error) {
        appendTerminal(`\n[writer release] ${error.message}\n`);
      }
    }
    if (this.port) {
      try {
        await this.port.close();
      } catch (error) {
        appendTerminal(`\n[port close] ${error.message}\n`);
      }
    }
    this.reader = null;
    this.writer = null;
    this.port = null;
  }

  async readLoop() {
    while (this.port?.readable && this.reading) {
      this.reader = this.port.readable.getReader();
      try {
        while (this.reading) {
          const { value, done } = await this.reader.read();
          if (done) break;
          if (value) this.handleIncoming(this.decoder.decode(value, { stream: true }));
        }
      } catch (error) {
        appendTerminal(`\n[read error] ${error.message}\n`);
        showSnackbar(`讀取序列埠失敗：${error.message}`);
      } finally {
        this.reader.releaseLock();
        this.reader = null;
      }
      break;
    }
  }

  handleIncoming(text) {
    appendTerminal(text);
    if (this.pending) {
      this.pending.buffer += text;
      if (isResponseComplete(this.pending.buffer, this.pending.command, this.pending.options)) {
        this.finishPending("complete");
      }
    }

    this.lineBuffer += text;
    const parts = this.lineBuffer.split(/\r\n|\n|\r/);
    this.lineBuffer = parts.pop() ?? "";
    parts.map((part) => part.trim()).filter(Boolean).forEach(handleLine);
  }

  async sendCommand(command, options = {}) {
    const isRaw = Boolean(options.raw);
    const normalized = isRaw ? command : command.trim();
    const label = isRaw ? options.label || "[raw data]" : normalized;
    if (!this.isConnected) {
      appendTerminal(`\n[${timestamp()}] !! ${label} 未送出：尚未連線序列埠\n`);
      return { command: normalized, status: "client-error", response: "尚未連線序列埠" };
    }
    if (this.pending) {
      appendTerminal(`\n[${timestamp()}] !! ${label} 未送出：上一個 AT 指令尚未完成\n`);
      return { command: normalized, status: "client-error", response: "上一個 AT 指令尚未完成" };
    }

    const timeout = Number(options.timeout ?? 9000);
    appendTerminal(`\n[${timestamp()}] >> ${label}\r\n`);

    return new Promise(async (resolve) => {
      this.pending = {
        command: normalized,
        options,
        buffer: "",
        resolve,
        timer: window.setTimeout(() => this.finishPending("timeout"), timeout)
      };

      try {
        await this.writer.write(this.encoder.encode(isRaw ? command : `${normalized}\r\n`));
      } catch (error) {
        const pending = this.pending;
        this.pending = null;
        clearTimeout(pending.timer);
        resolve({ command: normalized, status: "write-error", response: error.message });
      }
    });
  }

  finishPending(status) {
    if (!this.pending) return;
    const pending = this.pending;
    this.pending = null;
    clearTimeout(pending.timer);
    pending.resolve({
      command: pending.command,
      status,
      response: pending.buffer
    });
  }
}

const serialAt = new WebSerialAtConsole();
let commandQueue = Promise.resolve();

function timestamp() {
  return new Date().toLocaleTimeString("zh-TW", { hour12: false });
}

function appendTerminal(text) {
  state.log += text;
  const terminal = $("#terminal");
  if (terminal) {
    terminal.textContent += text;
    terminal.scrollTop = terminal.scrollHeight;
  }
}

function isDesktopTerminal() {
  return window.matchMedia("(min-width: 861px)").matches;
}

function openTerminalDock() {
  if (!isDesktopTerminal()) return;
  document.body.classList.remove("terminal-collapsed");
  $("#terminalToggleButton")?.setAttribute("aria-expanded", "true");
}

function closeTerminalDock() {
  document.body.classList.add("terminal-collapsed");
  $("#terminalToggleButton")?.setAttribute("aria-expanded", "false");
}

function toggleTerminalDock() {
  if (document.body.classList.contains("terminal-collapsed")) {
    openTerminalDock();
  } else {
    closeTerminalDock();
  }
}

function showSnackbar(message) {
  const snackbar = $("#snackbar");
  snackbar.textContent = message;
  snackbar.classList.add("show");
  window.clearTimeout(showSnackbar.timer);
  showSnackbar.timer = window.setTimeout(() => snackbar.classList.remove("show"), 3600);
}

function isResponseComplete(text, command = "", options = {}) {
  if (options?.waitPrompt) {
    return /(^|\n)>\s*$/.test(text.replace(/\r/g, ""))
      || /(^|\r?\n)(ERROR|\+(CME|CMS) ERROR:\s*.+)(\r?\n|$)/.test(text);
  }
  const upper = command.toUpperCase();
  if (upper === "AT+CIPSTATUS") {
    return /(^|\r?\n)STATE:\s*.+(\r?\n|$)/.test(text)
      || /(^|\r?\n)(ERROR|\+(CME|CMS) ERROR:\s*.+)(\r?\n|$)/.test(text);
  }
  if (upper === "AT+CIFSR") {
    return /(^|\r?\n)\d{1,3}(\.\d{1,3}){3}(\r?\n|$)/.test(text)
      || /(^|\r?\n)(ERROR|\+(CME|CMS) ERROR:\s*.+)(\r?\n|$)/.test(text);
  }
  return /(^|\r?\n)(OK|ERROR|SHUT OK|CLOSE OK|CONNECT OK|NORMAL POWER DOWN|NO CARRIER)(\r?\n|$)/.test(text)
    || /(^|\r?\n)\+(CME|CMS) ERROR:\s*.+(\r?\n|$)/.test(text);
}

function enqueueCommand(command, options = {}) {
  commandQueue = commandQueue
    .catch(() => undefined)
    .then(async () => {
      try {
        prepareForCommand(command);
        const result = await serialAt.sendCommand(command, options);
        handleCommandResult(result);
        if (result.status === "timeout") {
          showSnackbar(`${command} 等待逾時，已保留目前回應`);
        }
        if (result.status === "write-error") {
          showSnackbar(`${command} 寫入失敗：${result.response}`);
        }
        if (result.status === "client-error") {
          showSnackbar(result.response);
        }
        return result;
      } catch (error) {
        showSnackbar(error.message);
        return { command, status: "client-error", response: error.message };
      }
    });
  return commandQueue;
}

function prepareForCommand(command) {
  const upper = command.trim().toUpperCase();
  if (upper === "AT+CCED=0,2" || upper === "AT+EEMGINFO?") {
    resetNeighbors();
  }
}

async function runSequence(commands, options = {}) {
  if (!serialAt.isConnected) {
    showSnackbar("請先連線序列埠");
    return;
  }
  setBusy(true);
  try {
    for (const item of commands) {
      const command = typeof item === "string" ? item : item.command;
      const timeout = typeof item === "string" ? options.timeout : item.timeout;
      await enqueueCommand(command, { timeout: timeout ?? options.timeout ?? 9000 });
    }
  } finally {
    setBusy(false);
  }
}

function setBusy(isBusy) {
  $$(".button").forEach((button) => {
    if (button.id === "disconnectButton") return;
    button.classList.toggle("is-busy", isBusy);
  });
}

function cleanLine(line) {
  return line.replace(/\u0000/g, "").trim();
}

function stripCommandResponse(response, command) {
  return response
    .split(/\r\n|\n|\r/)
    .map(cleanLine)
    .filter((line) => line && line !== command && line !== "OK")
    .filter((line) => !/^ERROR$/.test(line))
    .join("\n")
    .trim();
}

function splitCsv(input) {
  const result = [];
  let current = "";
  let inQuotes = false;
  for (let i = 0; i < input.length; i += 1) {
    const char = input[i];
    if (char === '"') {
      inQuotes = !inQuotes;
      current += char;
      continue;
    }
    if (char === "," && !inQuotes) {
      result.push(unquote(current.trim()));
      current = "";
      continue;
    }
    current += char;
  }
  result.push(unquote(current.trim()));
  return result;
}

function unquote(value) {
  return String(value ?? "").replace(/^"|"$/g, "");
}

function atQuote(value) {
  return `"${String(value ?? "").replace(/["\r\n]/g, "")}"`;
}

function isAsciiText(text) {
  return /^[\x00-\x7F]*$/.test(text);
}

function toUcs2Hex(text) {
  let out = "";
  for (let i = 0; i < text.length; i += 1) {
    out += text.charCodeAt(i).toString(16).padStart(4, "0");
  }
  return out.toUpperCase();
}

function fromUcs2Hex(hex) {
  let out = "";
  for (let i = 0; i + 4 <= hex.length; i += 4) {
    out += String.fromCharCode(parseInt(hex.slice(i, i + 4), 16));
  }
  return out;
}

function decodeMaybeUcs2(value) {
  const original = String(value ?? "").trim();
  // 實機（Air780EPT V2006）回報的 UCS2 內文會再包一層雙引號，先剝掉再判斷
  const candidate = unquote(original);
  if (/^(?:[0-9A-Fa-f]{4})+$/.test(candidate) && (/[A-Fa-f]/.test(candidate) || candidate.startsWith("00"))) {
    return fromUcs2Hex(candidate);
  }
  return original;
}

function normalizeInfoValue(value) {
  return unquote(String(value ?? "").replace(/^\+\w+:\s*/i, "").trim());
}

function responseHasError(response) {
  return /(^|\r?\n)(ERROR|\+(CME|CMS) ERROR:\s*.+)(\r?\n|$)/.test(response);
}

function splitLocalAddrAndMask(value) {
  const parts = String(value || "").split(".");
  if (parts.length >= 8) {
    return {
      ip: parts.slice(0, 4).join("."),
      mask: parts.slice(4, 8).join(".")
    };
  }
  return { ip: value || "", mask: "" };
}

function setText(selector, value) {
  const node = $(selector);
  if (node) node.textContent = value || "--";
}

function setValue(selector, value) {
  const node = $(selector);
  if (node && value != null) node.value = value;
}

function rememberApnProfile(profile) {
  if (!profile?.apn) return;
  const key = `${profile.source || "APN"}:${profile.cid || ""}:${profile.apn}`;
  state.apnProfiles.set(key, { ...profile, key });
  renderApnProfileSelect(key);
}

function renderApnProfileSelect(preferredKey = "") {
  const select = $("#apnProfileSelect");
  if (!select) return;
  const current = select.value || preferredKey;
  const profiles = Array.from(state.apnProfiles.values());
  select.innerHTML = "";
  if (!profiles.length) {
    const option = document.createElement("option");
    option.value = "";
    option.textContent = "尚未讀取現在設定的 APN";
    select.appendChild(option);
    return;
  }
  const placeholder = document.createElement("option");
  placeholder.value = "";
  placeholder.textContent = "選擇現在設定中讀到的 APN";
  select.appendChild(placeholder);
  profiles.forEach((profile) => {
    const option = document.createElement("option");
    option.value = profile.key;
    option.textContent = `${profile.source || "APN"}${profile.cid ? ` CID ${profile.cid}` : ""} - ${profile.apn}`;
    select.appendChild(option);
  });
  if (profiles.some((profile) => profile.key === current)) {
    select.value = current;
  }
}

function fillApnFormFromProfile(key) {
  const profile = state.apnProfiles.get(key);
  if (!profile) return;
  if (profile.cid) setValue("#apnCid", profile.cid);
  setValue("#apnName", profile.apn || "");
  setValue("#apnUser", profile.user || "");
  setValue("#apnPassword", profile.password || "");
  setValue("#apnAuth", profile.auth || "0");
  showSnackbar(`已套用 ${profile.apn} 到表單`);
}

function updateApnDashboard(data = {}) {
  state.pdp = { ...state.pdp, ...data };
  setText("#apnCurrent", state.pdp.apn || "--");
  const cid = state.pdp.cid ? `CID ${state.pdp.cid}` : "PDP 尚未讀取";
  const source = state.pdp.source ? `${cid} / ${state.pdp.source}` : cid;
  setText("#apnCurrentNote", source);
  setText("#apnIp", state.pdp.ip || state.pdp.addr || "--");
  const dnsText = [state.pdp.dns1, state.pdp.dns2].filter(Boolean).join(" / ");
  setText("#apnDns", dnsText ? `DNS ${dnsText}` : "DNS --");
}

function updateCpnetDashboard() {
  const modeText = state.cpnet.mode ? `MODE ${state.cpnet.mode}` : "--";
  setText("#cpnetMode", state.cpnet.apn || modeText);
  const auth = state.cpnet.authmode != null ? `AUTH ${state.cpnet.authmode}` : "AUTH --";
  const note = state.cpnet.apn ? `${modeText}, ${auth}` : "未設定撥號 APN 或未讀取";
  setText("#cpnetNote", note);
  if (state.cpnet.apn) {
    rememberApnProfile({
      source: "撥號",
      apn: state.cpnet.apn,
      user: state.cpnet.user || "",
      password: state.cpnet.password || "",
      auth: state.cpnet.authmode || "0"
    });
  }
}

function updateTcpApnDashboard({ apn, user, password } = {}) {
  if (!apn) return;
  setText("#tcpApnState", apn);
  setText("#tcpApnNote", user ? `使用帳號 ${user}` : "未使用帳密");
  rememberApnProfile({
    source: "TCPIP",
    apn,
    user: user || "",
    password: password || "",
    auth: "0"
  });
}

function updateNetworkDashboard(data = {}) {
  state.network = { ...state.network, ...data };
  if (state.network.registration) setText("#registrationSummary", state.network.registration);
  if (state.network.registrationHint) setText("#registrationHint", state.network.registrationHint);
  if (state.network.operator) setText("#operatorSummary", state.network.operator);
  if (state.network.operatorHint) setText("#operatorHint", state.network.operatorHint);
  if (state.network.cell) setText("#cellSummary", state.network.cell);
  if (state.network.cellHint) setText("#cellHint", state.network.cellHint);
  if (state.network.roaming) setText("#roamingSummary", state.network.roaming);
  if (state.network.roamingHint) setText("#roamingHint", state.network.roamingHint);
}

function resetNeighbors() {
  state.neighbors = [];
  state.neighborsQueried = false;
  renderNeighborCells();
}

function rememberNeighborCell(cell) {
  const key = [
    cell.kind || "neighbor",
    cell.earfcn || "",
    cell.pci || "",
    cell.cellId || "",
    cell.rsrp || ""
  ].join(":");
  const normalized = { ...cell, key };
  const existingIndex = state.neighbors.findIndex((item) => item.key === key);
  if (existingIndex >= 0) {
    state.neighbors[existingIndex] = normalized;
  } else {
    state.neighbors.push(normalized);
  }
  state.neighbors = state.neighbors.slice(0, 12);
  renderNeighborCells();
}

function renderNeighborCells() {
  const container = $("#neighborCells");
  if (!container) return;
  container.innerHTML = "";
  if (!state.neighbors.length) {
    const empty = document.createElement("p");
    empty.className = "muted";
    empty.textContent = state.neighborsQueried
      ? "查詢完成，但模組這次沒有回報鄰區。訊號佳或資料連線使用中（RRC CONNECTED）時常見；可稍等再試，或改按「工程模式資訊」。"
      : "尚未讀取。按「查鄰近基地台」或「工程模式資訊」後會整理在這裡。";
    container.appendChild(empty);
    return;
  }
  state.neighbors.forEach((cell) => {
    const card = document.createElement("article");
    card.className = "neighbor-card";
    const title = document.createElement("strong");
    title.textContent = `${cell.kind || "鄰區"}${cell.earfcn ? ` EARFCN ${cell.earfcn}` : ""}${cell.pci ? ` / PCI ${cell.pci}` : ""}`;
    const detail = document.createElement("small");
    detail.textContent = [
      cell.band ? `Band ${cell.band}` : "",
      cell.plmn ? `PLMN ${cell.plmn}` : "",
      cell.cellId ? `Cell ${cell.cellId}` : "",
      cell.tac ? `TAC ${cell.tac}` : "",
      cell.rsrp ? `RSRP ${cell.rsrp}` : "",
      cell.rsrq ? `RSRQ ${cell.rsrq}` : "",
      cell.srxLev ? `SrxLev ${cell.srxLev}` : ""
    ].filter(Boolean).join(", ");
    card.append(title, detail);
    container.appendChild(card);
  });
}

function parseSmsList(response) {
  const messages = [];
  let current = null;
  response.split(/\r\n|\n|\r/).forEach((rawLine) => {
    const line = cleanLine(rawLine);
    if (/^\+CMGL:/.test(line)) {
      if (current) messages.push(current);
      const values = splitCsv(line.replace(/^\+CMGL:\s*/, ""));
      const [index, stat, oa, , scts] = values;
      current = {
        index,
        stat: (stat || "").toUpperCase(),
        sender: decodeMaybeUcs2(oa),
        time: (scts || "").replace(/\s*\+\d+$/, "").trim(),
        body: ""
      };
      return;
    }
    if (!current || !line || line === "OK" || /^AT\+/i.test(line)) return;
    current.body += (current.body ? "\n" : "") + decodeMaybeUcs2(line);
  });
  if (current) messages.push(current);
  messages.sort((a, b) => Number(b.index) - Number(a.index));
  state.sms = messages;
  state.smsQueried = true;
  renderSmsList();
}

function renderSmsList() {
  const container = $("#smsList");
  if (!container) return;
  container.innerHTML = "";
  if (!state.sms.length) {
    const empty = document.createElement("p");
    empty.className = "muted";
    empty.textContent = state.smsQueried
      ? "目前沒有簡訊。"
      : "尚未讀取。按「重新查詢」載入簡訊。";
    container.appendChild(empty);
    return;
  }
  state.sms.forEach((msg) => {
    const card = document.createElement("article");
    card.className = `sms-card${/UNREAD/.test(msg.stat) ? " unread" : ""}`;
    const meta = document.createElement("div");
    meta.className = "sms-meta";
    const sender = document.createElement("strong");
    sender.textContent = msg.sender || "(未知號碼)";
    const info = document.createElement("small");
    info.textContent = [msg.time, SMS_STAT_LABEL[msg.stat] || msg.stat].filter(Boolean).join(" · ");
    const del = document.createElement("button");
    del.className = "button text";
    del.type = "button";
    del.textContent = "刪除";
    del.addEventListener("click", () => {
      runSequence([`AT+CMGD=${msg.index}`, "AT+CMGF=1", { command: 'AT+CMGL="ALL"', timeout: 30000 }]);
    });
    meta.append(sender, info, del);
    const body = document.createElement("p");
    body.className = "sms-body";
    body.textContent = msg.body || "(無內容)";
    card.append(meta, body);
    container.appendChild(card);
  });
}

function updateUsbDashboard(data = {}) {
  state.usb = { ...state.usb, ...data };
  if (state.usb.mode) setText("#usbModeSummary", state.usb.mode);
  if (state.usb.modeHint) setText("#usbModeHint", state.usb.modeHint);
  if (state.usb.nic) setText("#usbNicSummary", state.usb.nic);
  if (state.usb.nicHint) setText("#usbNicHint", state.usb.nicHint);
  const vidPid = [state.usb.vid, state.usb.pid].filter(Boolean).join(" / ");
  if (vidPid) setText("#usbIdSummary", vidPid);
  if (state.usb.idHint) setText("#usbIdHint", state.usb.idHint);
  if (state.usb.optional) setText("#usbOptionalSummary", state.usb.optional);
  if (state.usb.optionalHint) setText("#usbOptionalHint", state.usb.optionalHint);
}

function rememberSummary(section, command, response) {
  const errorLine = response
    .split(/\r\n|\n|\r/)
    .map(cleanLine)
    .find((line) => /^ERROR$/.test(line) || /^\+(CME|CMS) ERROR:/.test(line));
  const body = errorLine || stripCommandResponse(response, command) || "(無回應內容)";
  const entry = `> ${command}\n${body}`;
  state.summaries[section].unshift(entry);
  state.summaries[section] = state.summaries[section].slice(0, 10);
  const target = {
    apn: "#apnSummary",
    network: "#networkSummary",
    usb: "#usbSummary"
  }[section];
  if (target) setText(target, state.summaries[section].join("\n\n"));
}

function handleCommandResult({ command, response }) {
  const body = stripCommandResponse(response, command);
  const upper = command.toUpperCase();

  if (upper === "AT+CCED=0,2" || upper === "AT+EEMGINFO?") {
    state.neighborsQueried = true;
    renderNeighborCells();
  }

  if (upper.startsWith("AT+CMGL")) {
    parseSmsList(response);
  }

  if (/CGDCONT|CPNETAPN|CSTT|SAPBR|CGPADDR|CGCONTRDP|CIFSR|CIICR|CIP/.test(upper)) {
    rememberSummary("apn", command, response);
  }
  if (/COPS|CREG|CEREG|SYSCONFIG|CCED|ECSTATUS|BAND|CGATT|CSQ|CESQ|SYSINFO/.test(upper)) {
    rememberSummary("network", command, response);
  }
  if (/SETUSB|RNDISCALL|ROUTEIP|SYSNV|MIFIMAC/.test(upper)) {
    rememberSummary("usb", command, response);
  }

  if (upper === "ATI") {
    setText("#moduleVersion", body.split("\n").join(" | "));
  } else if (upper === "AT+ECSTATUS") {
    setText("#ecStatus", body);
  } else if (upper === "AT+CGMI") {
    setText("#infoManufacturer", normalizeInfoValue(body));
  } else if (upper === "AT+CGMM") {
    const model = normalizeInfoValue(body);
    setText("#infoModel", model);
    setText("#moduleModel", model);
  } else if (upper === "AT+CGMR" || upper === "AT+VER") {
    const firmware = normalizeInfoValue(body);
    setText("#infoFirmware", firmware);
    setText("#moduleVersion", firmware);
  } else if (upper === "AT+CGSN") {
    setText("#infoImei", body);
  } else if (upper === "AT+CIMI") {
    setText("#infoImsi", body);
  } else if (upper === "AT+ICCID" || upper === "AT+CCID") {
    const iccid = body.replace(/^\+?(ICCID|CCID):\s*/i, "");
    setText("#simId", `ICCID ${iccid}`);
  } else if (upper === "AT+ROUTEIP?") {
    if (responseHasError(response)) {
      setText("#routeIpState", "不支援或未啟用");
      updateUsbDashboard({ optional: "ROUTEIP 不支援", optionalHint: "此韌體回 ERROR；不影響 RNDIS 開關" });
      return;
    }
    const ip = body
      .split("\n")
      .map((line) => line.replace(/^\+ROUTEIP:\s*/i, "").replace(/"/g, "").trim())
      .find((line) => /^\d{1,3}(\.\d{1,3}){3}$/.test(line));
    if (ip) {
      setText("#routeIpState", ip);
      updateUsbDashboard({ optional: ip, optionalHint: "RNDIS gateway IP" });
    }
  } else if (upper === "AT+MIFIMAC=R" && responseHasError(response)) {
    setText("#macState", "不支援");
    updateUsbDashboard({ optional: "MAC 不支援", optionalHint: "此韌體回 ERROR" });
  }
}

function handleLine(rawLine) {
  const line = cleanLine(rawLine);
  if (!line || /^AT($|[+&^*A-Z0-9?=])/.test(line) || line === "OK") return;

  if (/^\+CSQ:/.test(line)) {
    parseCsq(line);
  } else if (/^\+CGMI:/.test(line)) {
    setText("#infoManufacturer", normalizeInfoValue(line));
  } else if (/^\+CGMM:/.test(line)) {
    const model = normalizeInfoValue(line);
    setText("#infoModel", model);
    setText("#moduleModel", model);
  } else if (/^\+CGMR:/.test(line)) {
    const firmware = normalizeInfoValue(line);
    setText("#infoFirmware", firmware);
    setText("#moduleVersion", firmware);
  } else if (/^\+CESQ:/.test(line)) {
    parseCesq(line);
  } else if (/^\+CPIN:/.test(line)) {
    const code = line.split(":")[1]?.trim() || "--";
    setText("#simState", code);
  } else if (/^\+CIMI:/.test(line)) {
    setText("#infoImsi", line.split(":").slice(1).join(":").trim());
  } else if (/^\+CGSN:/.test(line)) {
    setText("#infoImei", line.split(":").slice(1).join(":").trim());
  } else if (/^\+I?CCID:/.test(line)) {
    const iccid = line.split(":").slice(1).join(":").trim();
    setText("#simId", `ICCID ${iccid}`);
  } else if (/^\+CMTI:/.test(line)) {
    showSnackbar("收到新簡訊，正在讀取…");
    if (serialAt.isConnected) {
      runSequence(["AT+CMGF=1", { command: 'AT+CMGL="ALL"', timeout: 30000 }]);
    }
  } else if (/^\+CPMS:/.test(line)) {
    const values = splitCsv(line.split(":").slice(1).join(":"));
    const numeric = /^\d+$/.test(values[0] || "");
    const used = numeric ? values[0] : values[1];
    const total = numeric ? values[1] : values[2];
    if (used != null && total != null) {
      setText("#smsStorage", `${used} / ${total}`);
      setText("#smsStorageNote", "SIM 卡儲存（已用 / 上限）");
    }
  } else if (/^\+CSCA:/.test(line)) {
    const values = splitCsv(line.split(":").slice(1).join(":"));
    setText("#smscState", decodeMaybeUcs2(values[0]) || "--");
  } else if (/^\+CREG:/.test(line)) {
    parseRegistration(line, "CREG");
  } else if (/^\+CEREG:/.test(line)) {
    parseRegistration(line, "CEREG");
  } else if (/^\+CGATT:/.test(line)) {
    const value = line.split(":")[1]?.trim();
    const label = value === "1" ? "已附著" : value === "0" ? "未附著" : value;
    setText("#infoAttach", `${label} (${line})`);
    setText("#pdpState", label);
  } else if (/^\+COPS:/.test(line)) {
    parseCops(line);
  } else if (/^\^SYSCONFIG:/.test(line)) {
    parseSysconfig(line);
  } else if (/^\+CGDCONT:/.test(line)) {
    parseCgdcont(line);
  } else if (/^\+CGCONTRDP:/.test(line)) {
    parseCgcontrdp(line);
  } else if (/^\+CSTT:/.test(line)) {
    parseCstt(line);
  } else if (/^STATE:/.test(line)) {
    if (!state.pdp.ip && !state.pdp.addr) {
      setText("#pdpState", line.replace(/^STATE:\s*/i, ""));
    }
  } else if (/^MODE:/.test(line)) {
    state.cpnet.mode = line.split(":").slice(1).join(":").trim();
    updateCpnetSummary();
  } else if (/^APN:/.test(line)) {
    state.cpnet.apn = line.split(":").slice(1).join(":").trim();
    updateCpnetSummary();
  } else if (/^USR:/.test(line)) {
    state.cpnet.user = line.split(":").slice(1).join(":").trim();
    updateCpnetSummary();
  } else if (/^PWD:/.test(line)) {
    state.cpnet.password = line.split(":").slice(1).join(":").trim();
    updateCpnetSummary();
  } else if (/^AUTHMODE:/.test(line)) {
    state.cpnet.authmode = line.split(":").slice(1).join(":").trim();
    updateCpnetSummary();
  } else if (/^mode:/i.test(line)) {
    const mode = line.split(":").slice(1).join(":").trim();
    const label = USB_MODE_LABEL[mode] || `mode ${mode}`;
    setText("#usbMode", label);
    updateUsbDashboard({ mode: label, modeHint: `AT+SETUSB mode ${mode}` });
    setSelectIfOption("#usbModeSelect", mode);
  } else if (/^vid:/i.test(line) || /^pid:/i.test(line)) {
    parseVidPid(line);
  } else if (/^\+?RNDISCALL:/.test(line)) {
    const value = line.split(":").slice(1).join(":").trim();
    const label = value === "1" ? "開啟" : value === "0" ? "關閉" : value;
    setText("#rndisState", label);
    updateUsbDashboard({
      nic: label,
      nicHint: value === "1" ? "USB 網卡功能已啟用" : value === "0" ? "USB 網卡功能關閉" : `RNDISCALL ${value}`
    });
    setSelectIfOption("#rndisEnable", value);
  } else if (/^\+MIFIMAC:/.test(line)) {
    const mac = line.split(":").slice(1).join(":").trim();
    setText("#macState", mac);
    updateUsbDashboard({ optional: mac, optionalHint: "網卡 MAC" });
  } else if (/^\+ECSTATUS:/.test(line)) {
    state.ecStatusLines.push(line);
    state.ecStatusLines = state.ecStatusLines.slice(-24);
    setText("#ecStatus", state.ecStatusLines.join("\n"));
  } else if (/^\+(INTRA|INTER)\s+NCELL\[\d+\]:/i.test(line)) {
    parseEcstatusNeighbor(line);
  } else if (/^\+EEMLTE(INTRA|INTER):/i.test(line)) {
    parseEemNeighbor(line);
  } else if (/^\+CCED:LTE current cell:/i.test(line)) {
    const payload = line.replace(/^\+CCED:LTE current cell:\s*/i, "").trim();
    if (payload) {
      parseCcedData(payload, "current");
    } else {
      state.ccedKind = "current";
    }
  } else if (/^\+CCED:LTE neighbor cell:/i.test(line)) {
    const payload = line.replace(/^\+CCED:LTE neighbor cell:\s*/i, "").trim();
    if (payload) {
      parseCcedData(payload, "neighbor");
    } else {
      state.ccedKind = "neighbor";
    }
  } else if (state.ccedKind && /^\d/.test(line) && line.includes(",")) {
    parseCcedData(line, state.ccedKind);
    if (state.ccedKind === "current") state.ccedKind = null;
  } else if (/^\d{1,3}(\.\d{1,3}){3}$/.test(line)) {
    setText("#routeIpState", line);
    updateUsbDashboard({ optional: line, optionalHint: "RNDIS gateway IP" });
  }
}

function parseCsq(line) {
  const [rssiRaw, berRaw] = splitCsv(line.split(":").slice(1).join(":"));
  const rssi = Number(rssiRaw);
  let dbm = "--";
  let label = "未知";
  if (Number.isFinite(rssi) && rssi !== 99) {
    dbm = rssi === 0 ? "<= -115 dBm" : rssi === 31 ? ">= -51 dBm" : `${-113 + (2 * rssi)} dBm`;
    label = rssi >= 20 ? "良好" : rssi >= 10 ? "普通" : "偏弱";
  }
  setText("#signalLevel", label);
  setText("#signalDetail", `RSSI ${rssiRaw} (${dbm}), BER ${berRaw}`);
}

function parseCesq(line) {
  const values = splitCsv(line.split(":").slice(1).join(":")).map(Number);
  const rsrqValue = values[4];
  const rsrpValue = values[5];
  const rsrq = Number.isFinite(rsrqValue) && rsrqValue !== 255 ? `${(-19.5 + (rsrqValue * 0.5)).toFixed(1)} dB` : "--";
  const rsrp = Number.isFinite(rsrpValue) && rsrpValue !== 255 ? `${rsrpValue - 140} dBm` : "--";
  if (rsrp !== "--" || rsrq !== "--") {
    setText("#signalDetail", `RSRP ${rsrp}, RSRQ ${rsrq}`);
  }
}

function parseRegistration(line, type) {
  const values = splitCsv(line.split(":").slice(1).join(":"));
  const stat = values.length > 1 ? values[1] : values[0];
  const label = REG_STAT[stat] || `stat ${stat}`;
  const detail = `${label} (${line})`;
  if (type === "CREG") setText("#infoCreg", detail);
  if (type === "CEREG") setText("#infoCereg", detail);
  setText("#networkState", label);
  updateNetworkDashboard({
    registration: label,
    registrationHint: `依 ${type} 回報 stat=${stat}${stat === "5" ? "，目前是漫遊註冊" : ""}`
  });
}

function parseCops(line) {
  const values = splitCsv(line.split(":").slice(1).join(":"));
  const [mode, format, oper, act] = values;
  const actLabel = ACT_LABEL[act] || (act ? `AcT ${act}` : "--");
  const modeLabel = mode === "0" ? "自動選網" : mode === "1" ? "手動指定" : mode === "2" ? "已退網（按自動選網恢復）" : `mode ${mode}`;
  const text = `${modeLabel}${oper ? `, ${oper}` : ""}${act ? `, ${actLabel}` : ""}`;
  setText("#operatorState", `營運商 ${oper || "--"} ${act ? `(${actLabel})` : ""}`);
  setText("#infoCops", `${text} (${line})`);
  updateNetworkDashboard({
    operator: oper || "--",
    operatorHint: `${modeLabel}${act ? ` / ${actLabel}` : ""}`
  });
  if (format === "2" && /^\d{5,6}$/.test(oper || "")) {
    setValue("#operatorCode", oper);
  }
  setSelectIfOption("#operatorAct", act);
}

function parseSysconfig(line) {
  const values = splitCsv(line.split(":").slice(1).join(":"));
  const [mode, order, roam, domain] = values;
  const roamLabel = roam === "1" ? "允許漫遊" : roam === "0" ? "禁止漫遊" : "不變更/未知";
  setText("#infoSysconfig", `mode ${mode}, order ${order}, ${roamLabel}, domain ${domain}`);
  updateNetworkDashboard({
    roaming: roamLabel,
    roamingHint: `網路模式 ${mode}、搜網順序 ${order}、服務域 ${domain}`
  });
  setSelectIfOption("#sysMode", mode);
  setSelectIfOption("#sysOrder", order);
  setSelectIfOption("#sysRoam", roam);
  setSelectIfOption("#sysDomain", domain);
}

function parseCgdcont(line) {
  const values = splitCsv(line.split(":").slice(1).join(":"));
  const [cid, pdpType, apn, addr] = values;
  if (!cid) return;
  state.contexts.set(cid, { cid, pdpType, apn, addr });
  const primary = state.contexts.get("1") || Array.from(state.contexts.values())[0];
  rememberApnProfile({ source: "PDP", cid, apn, ip: addr, auth: "0" });
  if (primary) {
    setText("#apnState", `APN ${primary.apn || "--"}${primary.addr ? ` / ${primary.addr}` : ""}`);
    setText("#pdpState", primary.addr ? "已附著" : "PDP 已定義");
    updateApnDashboard({
      source: "PDP",
      cid: primary.cid,
      apn: primary.apn,
      ip: primary.addr
    });
    if (primary.apn && !$("#apnName").value) $("#apnName").value = primary.apn;
    if (primary.cid) $("#apnCid").value = primary.cid;
  }
}

function parseCgcontrdp(line) {
  const values = splitCsv(line.split(":").slice(1).join(":"));
  const [cid, bearer, apn, localAddr, gateway, dns1, dns2] = values;
  if (cid) {
    const { ip, mask } = splitLocalAddrAndMask(localAddr);
    setText("#apnState", `CID ${cid} ${apn || "--"} ${ip || ""}`.trim());
    if (gateway) setText("#routeIpState", gateway);
    if (ip) setText("#pdpState", "已附著");
    updateApnDashboard({
      source: "承載",
      cid,
      apn,
      ip,
      mask,
      gateway,
      dns1,
      dns2
    });
    rememberApnProfile({ source: "承載", cid, apn, ip, auth: "0" });
    const parts = [`CID ${cid}`, `bearer ${bearer}`];
    if (apn) parts.push(`APN ${apn}`);
    if (ip) parts.push(`IP ${ip}`);
    if (mask) parts.push(`Mask ${mask}`);
    if (gateway) parts.push(`Gateway ${gateway}`);
    if (dns1 || dns2) parts.push(`DNS ${[dns1, dns2].filter(Boolean).join(" / ")}`);
    setText("#apnSummary", parts.join("\n"));
  }
}

function parseCstt(line) {
  const values = splitCsv(line.split(":").slice(1).join(":"));
  const [apn, user, password] = values;
  updateTcpApnDashboard({ apn, user, password });
  if (apn && !$("#apnName").value) {
    setValue("#apnName", apn);
    setValue("#apnUser", user || "");
    setValue("#apnPassword", password || "");
  }
}

function updateCpnetSummary() {
  const parts = [];
  if (state.cpnet.mode) parts.push(`MODE ${state.cpnet.mode}`);
  if (state.cpnet.apn != null) parts.push(`APN ${state.cpnet.apn || "(空)"}`);
  if (state.cpnet.user != null) parts.push(`USR ${state.cpnet.user || "(空)"}`);
  if (state.cpnet.authmode != null) parts.push(`AUTHMODE ${state.cpnet.authmode}`);
  if (state.cpnet.apn) setText("#apnState", `APN ${state.cpnet.apn}`);
  if (parts.length) setText("#apnSummary", parts.join("\n"));
  updateCpnetDashboard();
}

function parseVidPid(line) {
  const current = $("#usbVidPid").textContent === "--" ? "" : $("#usbVidPid").textContent;
  const [key, value] = line.split(":").map((part) => part.trim());
  const map = Object.fromEntries(current.split(" ").filter((part) => part.includes("=")).map((part) => part.split("=")));
  map[key.toUpperCase()] = value;
  setText("#usbVidPid", Object.entries(map).map(([k, v]) => `${k}=${v}`).join(" "));
  const patch = {};
  if (key.toLowerCase() === "vid") {
    patch.vid = value;
    setValue("#usbVid", value);
  }
  if (key.toLowerCase() === "pid") {
    patch.pid = value;
    setValue("#usbPid", value);
  }
  updateUsbDashboard({ ...patch, idHint: "目前 USB 裝置識別碼" });
}

function setSelectIfOption(selector, value) {
  const select = $(selector);
  if (!select || value == null) return;
  if (Array.from(select.options).some((option) => option.value === value)) {
    select.value = value;
  }
}

function parseCcedData(line, kind) {
  const values = splitCsv(line);
  if (kind === "current") {
    const [mcc, mnc, imsi, roaming, band, bandwidth, earfcn, cellId, rsrpRaw, rsrqRaw, tac, srxLev, pci] = values;
    const rsrp = toCcedRsrp(rsrpRaw);
    const rsrq = toCcedRsrq(rsrqRaw);
    setText("#cellPlmn", `${mcc}/${mnc}`);
    setText("#cellRoaming", roaming === "1" ? "漫遊" : roaming === "0" ? "非漫遊" : roaming);
    setText("#cellBand", `Band ${band}, BW ${bandwidth}, EARFCN ${earfcn}`);
    setText("#cellId", `${cellId} / PCI ${pci}, TAC ${tac}, SrxLev ${srxLev}`);
    setText("#cellSignal", `RSRP ${rsrp}, RSRQ ${rsrq}`);
    updateNetworkDashboard({
      cell: `Band ${band} / PCI ${pci}`,
      cellHint: `${mcc}/${mnc}, EARFCN ${earfcn}, Cell ${cellId}, TAC ${tac}, ${rsrp} / ${rsrq}`
    });
    if (imsi) setText("#infoImsi", imsi);
  } else {
    // 實機回報中無效欄位以 65535 表示，顯示前先濾掉
    const valid = (value) => (value && value !== "65535" ? value : "");
    const [mcc, mnc, frequency, cellId, rsrpRaw, rsrqRaw, tacRaw, srxLevRaw, pciRaw] = values;
    const rsrp = toCcedRsrp(rsrpRaw);
    const rsrq = toCcedRsrq(rsrqRaw);
    const tac = valid(tacRaw);
    const srxLev = valid(srxLevRaw);
    const pci = valid(pciRaw);
    rememberNeighborCell({
      kind: "CCED 鄰區",
      plmn: mcc && mnc ? `${mcc}/${mnc}` : "",
      earfcn: frequency,
      cellId,
      pci,
      tac,
      srxLev,
      rsrp,
      rsrq
    });
    const lineText = [
      `鄰區 ${mcc}/${mnc} EARFCN ${frequency}`,
      cellId ? `Cell ${cellId}` : "",
      pci ? `PCI ${pci}` : "",
      `RSRP ${rsrp}`,
      `RSRQ ${rsrq}`,
      tac ? `TAC ${tac}` : "",
      srxLev ? `SrxLev ${srxLev}` : ""
    ].filter(Boolean).join(", ");
    state.summaries.network.unshift(lineText);
    state.summaries.network = state.summaries.network.slice(0, 10);
    setText("#networkSummary", state.summaries.network.join("\n\n"));
  }
}

function parseEcstatusNeighbor(line) {
  const match = /^\+(INTRA|INTER)\s+NCELL\[(\d+)\]:\s*(.+)$/i.exec(line);
  if (!match) return;
  const [, type, index, payload] = match;
  const values = splitCsv(payload);
  const [earfcn, pci, rsrqRaw, rsrpRaw, , , , band] = values;
  rememberNeighborCell({
    kind: `${type.toUpperCase()} NCELL ${index}`,
    earfcn,
    pci: pci && pci !== "65535" ? pci : "",
    band,
    rsrp: numericDbm(rsrpRaw),
    rsrq: numericDb(rsrqRaw)
  });
}

function parseEemNeighbor(line) {
  const match = /^\+EEMLTE(INTRA|INTER):\s*(.+)$/i.exec(line);
  if (!match) return;
  const [, type, payload] = match;
  const values = splitCsv(payload);
  rememberNeighborCell({
    kind: `EEM ${type.toUpperCase()}`,
    earfcn: values[0],
    pci: values[1],
    rsrp: numericDbm(values.find((value) => /^-\d+$/.test(value)) || ""),
    rsrq: ""
  });
}

function toRsrp(value) {
  const number = Number(value);
  return Number.isFinite(number) ? `${number - 140} dBm` : "--";
}

function toRsrq(value) {
  const number = Number(value);
  return Number.isFinite(number) ? `${(-19.5 + (number * 0.5)).toFixed(1)} dB` : "--";
}

function toCcedRsrp(value) {
  const number = Number(value);
  return Number.isFinite(number) ? `${number - 156} dBm` : "--";
}

function toCcedRsrq(value) {
  const number = Number(value);
  return Number.isFinite(number) ? `${((number / 2) - 20).toFixed(1)} dB` : "--";
}

function numericDbm(value) {
  const number = Number(value);
  return Number.isFinite(number) ? `${number} dBm` : "";
}

function numericDb(value) {
  const number = Number(value);
  return Number.isFinite(number) ? `${number} dB` : "";
}

function renderCommandLibrary(filter = "") {
  const query = filter.trim().toLowerCase();
  const container = $("#commandLibrary");
  container.innerHTML = "";

  COMMAND_GROUPS.forEach((group) => {
    const items = group.items.filter(([command, desc]) => {
      const haystack = `${group.title} ${command} ${desc}`.toLowerCase();
      return !query || haystack.includes(query);
    });
    if (!items.length) return;

    const groupNode = document.createElement("section");
    groupNode.className = "command-group";
    groupNode.innerHTML = `<h3>${group.title}</h3>`;
    const list = document.createElement("div");
    list.className = "command-list";

    items.forEach(([command, desc, timeout]) => {
      const risky = isRiskCommand(command);
      const item = document.createElement("article");
      item.className = "command-item";
      item.innerHTML = `
        <div class="command-text"></div>
        <div class="command-desc"></div>
        <div class="command-actions">
          <button class="button ${risky ? "danger" : "tonal"}" title="送出指令" aria-label="送出 ${escapeHtml(command)}">
            <svg class="icon"><use href="#i-send"></use></svg>
          </button>
          <button class="button outlined" title="複製指令" aria-label="複製 ${escapeHtml(command)}">
            <svg class="icon"><use href="#i-copy"></use></svg>
          </button>
        </div>
      `;
      const textNode = item.querySelector(".command-text");
      textNode.textContent = command;
      if (risky) {
        const tag = document.createElement("span");
        tag.className = "risk-tag";
        tag.textContent = "需確認";
        textNode.appendChild(tag);
      }
      item.querySelector(".command-desc").textContent = desc;
      const [sendButton, copyButton] = item.querySelectorAll("button");
      sendButton.addEventListener("click", () => {
        if (isRiskCommand(command) && !window.confirm(`確定要送出高風險指令 ${command}？`)) return;
        enqueueCommand(command, { timeout: timeout ?? 9000 });
      });
      copyButton.addEventListener("click", () => copyText(command));
      list.appendChild(item);
    });

    groupNode.appendChild(list);
    container.appendChild(groupNode);
  });

  if (!container.children.length) {
    container.innerHTML = `<p class="muted">找不到符合的指令。</p>`;
  }
}

function isRiskCommand(command) {
  const upper = command.trim().toUpperCase();
  return [
    "AT&F",
    "AT+RSTSET",
    "AT+RESET",
    "AT+CFUN=1,1",
    "AT+CFUN=4",
    "AT+COPS=2",
    "AT+SYSNV=1,",
    "AT+CMGD=1,4"
  ].some((prefix) => upper.startsWith(prefix));
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  }[char]));
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    showSnackbar("已複製");
  } catch {
    showSnackbar("瀏覽器不允許複製，請手動選取內容");
  }
}

function updateConnectionUi(connected) {
  state.connected = connected;
  $("#connectButton").disabled = connected;
  $("#disconnectButton").disabled = !connected;
  $("#baudRate").disabled = connected;
  setText("#serialState", connected ? "已連線" : "未連線");
  setText("#serialDetail", connected ? `Baud ${$("#baudRate").value}` : "等待選擇 USB AT 埠");
}

function validateApn() {
  const apn = $("#apnName").value.trim();
  if (!apn) {
    showSnackbar("請先輸入 APN");
    return null;
  }
  return {
    cid: Math.min(15, Math.max(1, Number($("#apnCid").value || 1))),
    apn,
    user: $("#apnUser").value.trim(),
    password: $("#apnPassword").value.trim(),
    auth: $("#apnAuth").value
  };
}

function updateSmsCounter() {
  const counter = $("#smsCounter");
  if (!counter) return;
  const text = $("#smsText").value;
  const ascii = isAsciiText(text);
  const limit = ascii ? 160 : 70;
  counter.textContent = `${text.length} / ${limit} 字${ascii ? "" : "（含中文，UCS2）"}`;
  counter.classList.toggle("warn", text.length > limit);
}

async function sendSmsFlow() {
  const number = $("#smsNumber").value.trim();
  const text = $("#smsText").value;
  if (!/^\+?\d{5,20}$/.test(number)) {
    showSnackbar("請輸入正確號碼，例如 +886912345678 或 0912345678");
    return;
  }
  if (!text.length) {
    showSnackbar("請輸入簡訊內容");
    return;
  }
  const ascii = isAsciiText(text);
  const limit = ascii ? 160 : 70;
  if (text.length > limit) {
    showSnackbar(`內容過長：${ascii ? "純英數" : "含中文"}單則上限 ${limit} 字`);
    return;
  }
  if (!serialAt.isConnected) {
    showSnackbar("請先連線序列埠");
    return;
  }
  setBusy(true);
  let pduMode = false;
  try {
    let result;
    if (ascii) {
      await enqueueCommand("AT+CMGF=1");
      await enqueueCommand('AT+CSCS="GSM"');
      await enqueueCommand("AT+CSMP=17,167,0,0");
      const prompt = await enqueueCommand(`AT+CMGS=${atQuote(number)}`, { waitPrompt: true, timeout: 15000 });
      if (!smsPromptReceived(prompt)) {
        await enqueueCommand("\u001b", { raw: true, label: "[ESC 取消發送]", timeout: 3000 });
        showSnackbar("模組未進入輸入模式，已取消發送");
        return;
      }
      result = await enqueueCommand(text + "\u001a", { raw: true, label: "[簡訊內容 + Ctrl+Z]", timeout: 60000 });
    } else {
      // 中文走 PDU 模式：實測此韌體（Air780EPT V2006）文字模式會把 hex 內文
      // 當原始位元組送出（不理會 CSCS 設定），只有 PDU 模式能正確送出 UCS2
      const { pdu, length } = buildSmsSubmitPdu(number, text);
      await enqueueCommand("AT+CMGF=0");
      pduMode = true;
      const prompt = await enqueueCommand(`AT+CMGS=${length}`, { waitPrompt: true, timeout: 15000 });
      if (!smsPromptReceived(prompt)) {
        await enqueueCommand("\u001b", { raw: true, label: "[ESC 取消發送]", timeout: 3000 });
        showSnackbar("模組未進入輸入模式，已取消發送");
        return;
      }
      result = await enqueueCommand(pdu + "\u001a", { raw: true, label: `[PDU ${length} bytes + Ctrl+Z]`, timeout: 60000 });
    }
    if (/\+CMGS:/.test(result.response || "")) {
      showSnackbar("簡訊已送出");
      $("#smsText").value = "";
      updateSmsCounter();
    } else {
      showSnackbar("發送失敗，請查看終端機回應");
    }
  } finally {
    if (pduMode) {
      await enqueueCommand("AT+CMGF=1");
    }
    setBusy(false);
  }
}

// 組 SMS-SUBMIT PDU（UCS2 編碼），SMSC 用 SIM 預設。
// 結構：SCA(00) | FO(11) | MR(00) | DA(len,ton,BCD) | PID(00) | DCS(08=UCS2) | VP(A7) | UDL | UD
function buildSmsSubmitPdu(number, text) {
  const international = number.startsWith("+");
  const digits = international ? number.slice(1) : number;
  const ton = international ? "91" : "81";
  const padded = digits.length % 2 ? `${digits}F` : digits;
  let bcd = "";
  for (let i = 0; i < padded.length; i += 2) {
    bcd += padded[i + 1] + padded[i];
  }
  const hexByte = (value) => value.toString(16).padStart(2, "0").toUpperCase();
  const ud = toUcs2Hex(text);
  const pdu = `001100${hexByte(digits.length)}${ton}${bcd}0008A7${hexByte(ud.length / 2)}${ud}`;
  return { pdu, length: pdu.length / 2 - 1 };
}

function smsPromptReceived(result) {
  return /(^|\n)>\s*$/.test((result?.response || "").replace(/\r/g, ""));
}

function validateRouteIp(ip) {
  const match = /^192\.168\.(\d{1,3})\.2$/.exec(ip);
  return Boolean(match && Number(match[1]) >= 0 && Number(match[1]) <= 255);
}

function wireEvents() {
  if (!("serial" in navigator)) {
    $("#serialSupport").classList.remove("hidden");
  }

  $$(".nav-item").forEach((button) => {
    button.addEventListener("click", () => {
      const tabId = button.dataset.tab;
      if (tabId === "terminalDock") {
        if (isDesktopTerminal()) {
          openTerminalDock();
          return;
        }
        $$(".nav-item").forEach((item) => item.classList.remove("active"));
        $$(".tab-panel").forEach((panel) => panel.classList.remove("active"));
        button.classList.add("active");
        $("#terminalDock").classList.add("active-mobile");
        $(".tab-panels").classList.add("terminal-mobile-active");
        return;
      }
      $$(".nav-item").forEach((item) => item.classList.remove("active"));
      $$(".tab-panel").forEach((panel) => panel.classList.remove("active"));
      $("#terminalDock").classList.remove("active-mobile");
      $(".tab-panels").classList.remove("terminal-mobile-active");
      button.classList.add("active");
      $(`#${tabId}`).classList.add("active");
    });
  });

  $("#terminalToggleButton").addEventListener("click", toggleTerminalDock);
  $("#terminalCloseButton").addEventListener("click", closeTerminalDock);

  $("#connectButton").addEventListener("click", async () => {
    try {
      await serialAt.connect(Number($("#baudRate").value));
      updateConnectionUi(true);
      showSnackbar("序列埠已連線");
      appendTerminal(`[${timestamp()}] Serial connected at ${$("#baudRate").value}\n`);
      runSequence(FULL_REFRESH);
    } catch (error) {
      showSnackbar(`連線失敗：${error.message}`);
    }
  });

  $("#disconnectButton").addEventListener("click", async () => {
    await serialAt.disconnect();
    updateConnectionUi(false);
    appendTerminal(`\n[${timestamp()}] Serial disconnected\n`);
    showSnackbar("序列埠已斷線");
  });

  if ("serial" in navigator) {
    navigator.serial.addEventListener("disconnect", () => {
      updateConnectionUi(false);
      appendTerminal(`\n[${timestamp()}] Serial device disconnected\n`);
    });
  }

  $("#refreshButton").addEventListener("click", () => runSequence(FULL_REFRESH));

  $$("[data-command]").forEach((button) => {
    button.addEventListener("click", () => {
      const message = button.dataset.confirm;
      if (message && !window.confirm(message)) return;
      enqueueCommand(button.dataset.command, { timeout: Number(button.dataset.timeout || 9000) });
    });
  });

  $$("[data-sequence]").forEach((button) => {
    button.addEventListener("click", () => runSequence(SEQUENCES[button.dataset.sequence] || []));
  });

  $("#saveApnButton").addEventListener("click", async () => {
    const values = validateApn();
    if (!values) return;
    if (!serialAt.isConnected) {
      showSnackbar("請先連線序列埠");
      return;
    }
    await runSequence([
      `AT+CGDCONT=${values.cid},"IP",${atQuote(values.apn)}`,
      { command: `AT+CPNETAPN=2,${atQuote(values.apn)},${atQuote(values.user)},${atQuote(values.password)},${values.auth}`, timeout: 45000 },
      "AT+CGDCONT?",
      "AT+CPNETAPN?"
    ]);
    if (serialAt.isConnected && window.confirm("APN 已儲存。要現在重啟模組讓 USB 上網立即生效嗎？（序列埠會短暫斷線，需重新按「連線」）")) {
      enqueueCommand("AT+CFUN=1,1");
    }
  });

  $("#setCgdcButton").addEventListener("click", () => {
    const values = validateApn();
    if (!values) return;
    enqueueCommand(`AT+CGDCONT=${values.cid},"IP",${atQuote(values.apn)}`);
  });

  $("#setCpnetButton").addEventListener("click", () => {
    const values = validateApn();
    if (!values) return;
    enqueueCommand(`AT+CPNETAPN=2,${atQuote(values.apn)},${atQuote(values.user)},${atQuote(values.password)},${values.auth}`, { timeout: 45000 });
  });

  $("#setTcpApnButton").addEventListener("click", () => {
    const values = validateApn();
    if (!values) return;
    runSequence([
      "AT+CIPSHUT",
      `AT+CSTT=${atQuote(values.apn)},${atQuote(values.user)},${atQuote(values.password)}`,
      { command: "AT+CIICR", timeout: 45000 },
      "AT+CIFSR",
      "AT+CSTT?"
    ]);
  });

  $("#applySysconfigButton").addEventListener("click", () => {
    const command = `AT^SYSCONFIG=${$("#sysMode").value},${$("#sysOrder").value},${$("#sysRoam").value},${$("#sysDomain").value}`;
    enqueueCommand(command);
  });

  $("#manualOperatorButton").addEventListener("click", () => {
    const code = $("#operatorCode").value.trim();
    if (!/^\d{5,6}$/.test(code)) {
      showSnackbar("請輸入 5 到 6 位 MCCMNC，例如 46692");
      return;
    }
    const act = $("#operatorAct").value;
    const command = `AT+COPS=1,2,${atQuote(code)}${act ? `,${act}` : ""}`;
    enqueueCommand(command, { timeout: 60000 });
  });

  $("#setUsbButton").addEventListener("click", () => {
    const mode = $("#usbModeSelect").value;
    const vid = $("#usbVid").value.trim();
    const pid = $("#usbPid").value.trim();
    const command = vid && pid ? `AT+SETUSB=${mode},${vid},${pid}` : `AT+SETUSB=${mode}`;
    enqueueCommand(command);
  });

  $("#setRndisButton").addEventListener("click", () => {
    enqueueCommand(`AT+RNDISCALL=${$("#rndisEnable").value}`);
  });

  $("#setRouteIpButton").addEventListener("click", () => {
    const ip = $("#routeIp").value.trim();
    if (!validateRouteIp(ip)) {
      showSnackbar("ROUTEIP 需為 192.168.X.2，例如 192.168.42.2");
      return;
    }
    enqueueCommand(`AT+ROUTEIP=${atQuote(ip)}`);
  });

  $("#apnProfileSelect").addEventListener("change", (event) => {
    fillApnFormFromProfile(event.target.value);
  });

  $("#sendSmsButton").addEventListener("click", sendSmsFlow);
  $("#smsText").addEventListener("input", updateSmsCounter);
  $("#smsDeleteAllButton").addEventListener("click", () => {
    if (!window.confirm("會刪除 SIM 卡上所有簡訊（含未讀），無法復原。確定？")) return;
    runSequence(["AT+CMGD=1,4", "AT+CMGF=1", { command: 'AT+CMGL="ALL"', timeout: 30000 }]);
  });

  const commandHistory = [];
  let historyIndex = -1;

  $("#terminalForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const command = $("#terminalCommand").value.trim();
    if (!command) return;
    if (commandHistory[commandHistory.length - 1] !== command) {
      commandHistory.push(command);
      if (commandHistory.length > 50) commandHistory.shift();
    }
    historyIndex = -1;
    $("#terminalCommand").value = "";
    enqueueCommand(command);
  });

  $("#terminalCommand").addEventListener("keydown", (event) => {
    if (!commandHistory.length) return;
    if (event.key === "ArrowUp") {
      event.preventDefault();
      historyIndex = historyIndex < 0 ? commandHistory.length - 1 : Math.max(0, historyIndex - 1);
      $("#terminalCommand").value = commandHistory[historyIndex];
    } else if (event.key === "ArrowDown") {
      if (historyIndex < 0) return;
      event.preventDefault();
      historyIndex += 1;
      if (historyIndex >= commandHistory.length) {
        historyIndex = -1;
        $("#terminalCommand").value = "";
      } else {
        $("#terminalCommand").value = commandHistory[historyIndex];
      }
    }
  });

  $("#copyLogButton").addEventListener("click", () => copyText(state.log));
  $("#downloadLogButton").addEventListener("click", () => {
    const blob = new Blob([state.log], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `air780e-at-log-${new Date().toISOString().replace(/[:.]/g, "-")}.txt`;
    anchor.click();
    URL.revokeObjectURL(url);
  });
  $("#clearLogButton").addEventListener("click", () => {
    state.log = "";
    $("#terminal").textContent = "";
  });

  $("#commandSearch").addEventListener("input", (event) => renderCommandLibrary(event.target.value));
}

function initTheme() {
  const system = window.matchMedia("(prefers-color-scheme: dark)");
  system.addEventListener("change", (event) => {
    if (!localStorage.getItem("theme")) {
      document.documentElement.dataset.theme = event.matches ? "dark" : "light";
    }
  });
  $("#themeToggleButton").addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch (error) { /* ignore */ }
  });
}

function boot() {
  initTheme();
  wireEvents();
  renderCommandLibrary();
  updateConnectionUi(false);
  appendTerminal("AIR780E WebSerial 管理台已就緒。請連線 USB AT 埠後開始操作。\n");
}

document.addEventListener("DOMContentLoaded", boot);
