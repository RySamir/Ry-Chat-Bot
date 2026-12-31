// wl.js - Whitelist user & thread, thread on/off/add-e Messenger effect - Ry Samir
const fs = require("fs");

const EFFECTS = ["LOVE", "FIRE", "CELEBRATION", "GIFT_WRAP"];

function effectReply(api, event, message, text) {
  return new Promise(resolve => {
    let done = false;
    const finish = () => { if (!done) { done = true; resolve(); } };
    const fallback = () => {
      try { Promise.resolve(message.reply(text)).then(finish, finish); }
      catch (e) { finish(); }
    };
    try {
      const effect = EFFECTS[Math.floor(Math.random() * EFFECTS.length)];
      const timer = setTimeout(fallback, 15000);
      api.sendMessage({ body: text, effect }, event.threadID, err => {
        clearTimeout(timer);
        if (err) fallback();
        else finish();
      });
    } catch (e) {
      fallback();
    }
  });
}

module.exports = {
  config: {
    name: "wl",
    aliases: ["whitelist"],
    version: "5.3",
    author: "Ry Samir",
    countDown: 3,
    role: 2,
    shortDescription: "Manage user & thread whitelist",
    longDescription: "User and thread whitelist in one command. Thread on/off/add replies come with Messenger effect.",
    category: "owner",
    guide: "{pn} thread on | off | add | remove | list\n{pn} user on | off | add | remove | list\n{pn} status"
  },

  onStart: async function ({ api, event, message, args, threadsData, globalData }) {
    const { config } = global.RyChatBot;
    const { client } = global;

    if (!config.whiteListMode) config.whiteListMode = { enable: false, whiteListIds: [] };
    if (!Array.isArray(config.whiteListMode.whiteListIds)) config.whiteListMode.whiteListIds = [];
    if (!config.whiteListModeThread) config.whiteListModeThread = { enable: false, whiteListThreadIds: [] };
    if (!Array.isArray(config.whiteListModeThread.whiteListThreadIds)) config.whiteListModeThread.whiteListThreadIds = [];

    config.whiteListMode.whiteListIds = config.whiteListMode.whiteListIds.map(String);
    config.whiteListModeThread.whiteListThreadIds = config.whiteListModeThread.whiteListThreadIds.map(String);

    const saveConfig = async () => {
      try { fs.writeFileSync(client.dirConfig, JSON.stringify(config, null, 2)); }
      catch (e) { console.error("[Ry Bot] WL config save error:", e.message); }
      try {
        if (globalData) {
          const __wlState = {
            enable: !!config.whiteListModeThread.enable,
            whiteListThreadIds: config.whiteListModeThread.whiteListThreadIds.map(String)
          };
          // globalData.set() never creates a missing key (KEY_NOT_FOUND),
          // so the old save silently failed every time and WL reset to
          // OFF on every restart. Create first, then update.
          try { await globalData.create("ryWhiteListThread", { data: __wlState }); }
          catch (e) { await globalData.set("ryWhiteListThread", __wlState, "data"); }
          const __back = await globalData.get("ryWhiteListThread", "data", null);
          console.log("[Ry Bot] WL thread saved | enable=" + (__back && __back.enable) +
            " groups=" + ((__back && __back.whiteListThreadIds) || []).length);
        }
        global.__ryWlLoaded = true;
      } catch (e) { console.error("[Ry Bot] WL db save error:", e.message); }
    };

    const type = (args[0] || "").toLowerCase();
    const sub = (args[1] || "").toLowerCase();
    const adminBot = (config.adminBot || []).map(String);

    const extractUIDs = () => {
      const ids = [];
      if (event.messageReply && event.messageReply.senderID) ids.push(String(event.messageReply.senderID));
      if (event.mentions) ids.push(...Object.keys(event.mentions).map(String));
      for (const a of args.slice(2)) if (/^\d+$/.test(a)) ids.push(a);
      return [...new Set(ids)];
    };

    if (type === "user" || type === "u") {
      const wConfig = config.whiteListMode;
      switch (sub) {
        case "on":
          wConfig.enable = true; await saveConfig();
          return message.reply("✅ | User whitelist mode: ON\n🔒 Sudhu whitelist user + admin bot use korte parbe.");
        case "off":
          wConfig.enable = false; await saveConfig();
          return message.reply("✅ | User whitelist mode: OFF\n🌍 Sobai bot use korte parbe.");
        case "add": {
          const uids = extractUIDs().filter(id => !adminBot.includes(id));
          if (!uids.length) return message.reply("⚠ | UID/tag/reply diye user dao.");
          const added = uids.filter(id => !wConfig.whiteListIds.includes(id));
          wConfig.whiteListIds.push(...added); await saveConfig();
          return message.reply("✅ | Whitelist-e add hoise " + added.length + " jon:\n" + (added.join("\n") || "keu na, age thekei chilo"));
        }
        case "remove": {
          const uids = extractUIDs();
          if (!uids.length) return message.reply("⚠ | UID/tag/reply diye user dao.");
          const removed = uids.filter(id => wConfig.whiteListIds.includes(id));
          wConfig.whiteListIds = wConfig.whiteListIds.filter(id => !uids.includes(id)); await saveConfig();
          return message.reply("✅ | Whitelist theke remove hoise " + removed.length + " jon.");
        }
        case "list":
          if (!wConfig.whiteListIds.length) return message.reply("👑 | Whitelist-e kono user nai.");
          return message.reply("👑 | Whitelisted users:\n" + wConfig.whiteListIds.map(id => "• " + id).join("\n"));
        default:
          return message.reply("⚠ | Use: .wl user on | off | add | remove | list");
      }
    }

    if (type === "thread" || type === "t") {
      const wltConfig = config.whiteListModeThread;
      const tidArg = args[2];
      const targetID = tidArg && /^\d+$/.test(tidArg) ? tidArg : String(event.threadID);
      const usingCurrent = targetID === String(event.threadID) && !tidArg;

      switch (sub) {
        case "on":
          wltConfig.enable = true; await saveConfig();
          return effectReply(api, event, message,
            "✅ WHITELIST-THREAD MODE: ON ✨\n" +
            "━━━━━━━━━━━━━━━━━━\n" +
            "🔒 Whitelist-e na thaka group-e sudhu admin bot use korte parbe.\n" +
            "📋 Whitelisted groups: " + wltConfig.whiteListThreadIds.length + "\n" +
            (wltConfig.whiteListThreadIds.map(String).includes(String(event.threadID)) ? "" : "⚠ Ei group list-e nai, ekhn .wl thread add dao\n") +
            "👑 Ry Samir");
        case "off":
          wltConfig.enable = false; await saveConfig();
          return effectReply(api, event, message,
            "🚫 WHITELIST-THREAD MODE: OFF ✨\n" +
            "━━━━━━━━━━━━━━━━━━\n" +
            "🌍 Ekhn sob group-e sobai bot use korte parbe.\n" +
            "👑 Ry Samir");
        case "add": {
          if (wltConfig.whiteListThreadIds.includes(targetID)) {
            return effectReply(api, event, message,
              "ℹ️ Group " + targetID + " age thekei whitelist-e ache ✨\n👑 Ry Samir");
          }
          wltConfig.whiteListThreadIds.push(targetID); await saveConfig();
          return effectReply(api, event, message,
            "✅ ADDED ✨\n" +
            "━━━━━━━━━━━━━━━━━━\n" +
            "📌 " + (usingCurrent ? "Ei group" : "Group " + targetID) + " whitelist-e add hoise.\n" +
            "📋 Mot whitelisted groups: " + wltConfig.whiteListThreadIds.length + "\n" +
            "👑 Ry Samir");
        }
        case "remove": {
          if (!wltConfig.whiteListThreadIds.includes(targetID))
            return message.reply("ℹ️ Group " + targetID + " whitelist-e chilo na.");
          wltConfig.whiteListThreadIds = wltConfig.whiteListThreadIds.filter(id => id !== targetID);
          await saveConfig();
          return message.reply("✅ REMOVED\n📌 " + (usingCurrent ? "Ei group" : "Group " + targetID) + " whitelist theke remove hoise.");
        }
        case "list": {
          if (!wltConfig.whiteListThreadIds.length) return message.reply("📋 Whitelist-e kono group nai.");
          const labels = [];
          for (const tid of wltConfig.whiteListThreadIds) {
            let label = tid;
            try {
              const t = threadsData && await threadsData.get(tid);
              if (t && t.threadName) label = t.threadName + " (" + tid + ")";
            } catch (e) {}
            labels.push("• " + label);
          }
          return message.reply("📋 WHITELISTED GROUPS\n" + labels.join("\n"));
        }
        default:
          return message.reply("⚠ | Use: .wl thread on | off | add | remove | list");
      }
    }

    if (type === "status" || type === "s" || type === "") {
      return message.reply(
        "🔐 WHITELIST STATUS\n" +
        "━━━━━━━━━━━━━━━━━━\n" +
        "👤 User mode   : " + (config.whiteListMode.enable ? "ON ✅" : "OFF 🚫") + "\n" +
        "👥 Thread mode : " + (config.whiteListModeThread.enable ? "ON ✅" : "OFF 🚫") + "\n" +
        "• Whitelisted users   : " + config.whiteListMode.whiteListIds.length + "\n" +
        "• Whitelisted threads : " + config.whiteListModeThread.whiteListThreadIds.length + "\n" +
        "• Ei group list-e      : " + (config.whiteListModeThread.whiteListThreadIds.map(String).includes(String(event.threadID)) ? "ACHE ✅" : "NAI ❌ (.wl thread add dao)")
      );
    }

    return message.reply("⚠ | Use: .wl thread on/off/add | .wl user on/off/add | .wl status");
  }
};
