// Ry Lock v8.0.0 — author: Ry Samir
// Single file. .lock on dile bot-er built-in adminOnly gate ON hoy:
// admin chara keu kono command use korte parbe na (group + DM).
// Install: scripts/cmds/lock.js te bosao, redeploy, tarpor .lock on

const fs = require("fs");
const path = require("path");

const OWNER_UID = "61572367886521";

function cfg() {
  global.RyChatBot = global.RyChatBot || {};
  global.RyChatBot.config = global.RyChatBot.config || {};
  return global.RyChatBot.config;
}

function adminList() {
  const c = cfg();
  return [...(c.adminBot || []), ...(c.devUsers || []), OWNER_UID].map(String);
}

function isBotAdmin(senderID) {
  return adminList().includes(String(senderID));
}

// Gate apply: handlerEvent isBannedOrOnlyAdmin check kore
// config.adminOnly.enable == true && sender adminBot list-e nai
// && command ignoreCommand-e nai -> block.
// Tai owner/dev der adminBot-eo dhukiye dei, nahole tarao lock hoye jabe.
// ignoreCommand-e "lock" thake jate admin .lock off korte pare
// (non-admin .lock dile vitore check-e atke jabe).
function applyLock(locked) {
  const c = cfg();
  c.adminBot = [...new Set(adminList())];
  c.adminOnly = { enable: !!locked, ignoreCommand: ["lock"] };
  c.hideNotiMessage = c.hideNotiMessage || {};
  if (locked) c.hideNotiMessage.adminOnly = true; // chupchap block, spam reply na
  global.__ryLock = !!locked;
  return !!locked;
}

function persistConfig() {
  try {
    const file = path.join(process.cwd(), "config.json");
    const disk = JSON.parse(fs.readFileSync(file, "utf8"));
    const c = cfg();
    disk.adminBot = c.adminBot;
    disk.adminOnly = c.adminOnly;
    disk.hideNotiMessage = c.hideNotiMessage;
    fs.writeFileSync(file, JSON.stringify(disk, null, 2));
    return true;
  } catch (e) {
    console.error("[Ry Lock] config.json save fail:", e.message);
    return false;
  }
}

async function saveLock(locked, globalData, by) {
  applyLock(locked);
  persistConfig();
  try {
    if (globalData) {
      const __lockState = { locked: !!locked, by: String(by || ""), at: Date.now() };
      // globalData.set() never creates a missing key (KEY_NOT_FOUND),
      // so the old save silently failed every time and lock reset to
      // OFF on every restart. Create first, then update.
      try { await globalData.create("ryLock", { data: __lockState }); }
      catch (e) { await globalData.set("ryLock", __lockState, "data"); }
      const __back = await globalData.get("ryLock", "data", null);
      console.log("[Ry Lock] saved | locked=" + (__back && __back.locked));
    }
  } catch (e) {
    console.error("[Ry Lock] globalData save fail:", e.message);
  }
}

async function readSavedLock(globalData) {
  // globalData first: config.json resets to the repo copy on every
  // redeploy (adminOnly.enable=false), and reading it first made a
  // saved LOCK ON vanish after redeploy.
  try {
    if (globalData) {
      const d = await globalData.get("ryLock", "data", null);
      if (d && typeof d.locked === "boolean") return d.locked;
    }
  } catch (e) {}
  try {
    const disk = JSON.parse(fs.readFileSync(path.join(process.cwd(), "config.json"), "utf8"));
    if (disk.adminOnly && typeof disk.adminOnly.enable === "boolean")
      return disk.adminOnly.enable;
  } catch (e) {}
  return false;
}

module.exports = {
  config: {
    name: "lock",
    aliases: ["lockbot"],
    version: "8.0.0",
    author: "Ry Samir",
    countDown: 3,
    role: { onStart: 2, onChat: 0 },
    category: "system",
    guide: {
      en: "{pn} on — admin chara keu bot use korte parbe na\n{pn} off — shobar jonno khule dibe\n{pn} status — lock on/off dekhabe"
    }
  },

  onLoad: async function ({ globalData } = {}) {
    try {
      const locked = await readSavedLock(globalData);
      applyLock(locked);
      console.log(`[Ry Lock] boot apply: ${locked ? "LOCK ON" : "LOCK OFF"}`);
    } catch (e) {
      console.error("[Ry Lock] onLoad fail:", e.message);
    }
  },

  onChat: async function ({ globalData } = {}) {
    try {
      if (typeof global.__ryLock !== "boolean") {
        applyLock(await readSavedLock(globalData));
      } else if (!!cfg().adminOnly?.enable !== global.__ryLock) {
        applyLock(global.__ryLock);
      }
    } catch (e) {}
  },

  onStart: async function ({ event, args, message, globalData }) {
    if (!isBotAdmin(event.senderID))
      return message.reply("⛔ Ei command sudhu bot admin use korte parbe.");

    const action = String(args[0] || "status").toLowerCase();

    if (action === "on" || action === "off") {
      const locked = action === "on";
      await saveLock(locked, globalData, event.senderID);
      return message.reply(locked
        ? "🔒 Bot LOCK ON\nEkhn admin chara keu bot use korte parbe na."
        : "🔓 Bot LOCK OFF\nEkhn shobai bot use korte parbe.");
    }

    if (action === "status") {
      const locked = typeof global.__ryLock === "boolean"
        ? global.__ryLock
        : await readSavedLock(globalData);
      return message.reply(locked
        ? "🔒 Bot LOCK ON ache — sudhu admin use korte parbe."
        : "🔓 Bot LOCK OFF ache — shobai use korte parbe.");
    }

    return message.reply("Use: .lock on | .lock off | .lock status");
  }
};
