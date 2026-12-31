const fs = require("fs");
const path = require("path");
const STORE = "https://ry-cmd-store.vercel.app";
const PROTECTED = ["effect","avatar","wl","ffinfo","shell","slot","song","bet","cmd","load","baby","uptime","ping","prefix","stats","help","lock","cs"];
async function getJSON(url) {
  const r = await fetch(url, { signal: AbortSignal.timeout(10000) });
  if (!r.ok) throw new Error("Store error " + r.status);
  return r.json();
}
function isAdmin(senderID) {
  const c = (global.RyChatBot && global.RyChatBot.config) || {};
  const ids = [...(c.adminBot || []), ...(c.devUsers || [])].map(String);
  return ids.includes(String(senderID));
}
module.exports = {
  config: {
    name: "cs",
    aliases: ["cmdstore2", "rystore"],
    version: "1.7.0",
    author: "Ry Samir",
    countDown: 5,
    role: 0,
    description: "Ry Cmd Store search and install",
    category: "system",
    guide: "{pn} search <word>\n{pn} install <number>\n{pn} list"
  },
  onStart: async function ({ message, args, event }) {
    const sub = (args[0] || "").toLowerCase();
    try {
      if (!sub || sub === "list") {
        return message.reply("🛒 Ry Cmd Store\n📦 Total Commands: 2061\nAuthor: Ry Samir\n\n.cs search gen\n.cs search anime\n.cs install <number>");
      }
      if (sub === "search") {
        const q = args.slice(1).join(" ").trim();
        if (!q) return message.reply("🛒 Ry Cmd Store\n📦 Total Commands: 2061\n\nExample: .cs search gen");
        const d = await getJSON(STORE + "/api/search?q=" + encodeURIComponent(q));
        if (!d.results || !d.results.length) return message.reply("🛒 Ry Cmd Store\n📦 Total Commands: 2061\n\nNo command found for: " + q);
        const lines = d.results.map(c => `#${c.number} .${c.name} (${c.category})`);
        return message.reply("🛒 Ry Cmd Store\n📦 Total Commands: 2061\n🔎 Search: " + q + "\n\n" + lines.join("\n") + "\n\nInstall: .cs install <number>");
      }
      if (sub === "install") {
        if (!isAdmin(event.senderID)) return message.reply("⛔ Only bot admin/owner can install commands.");
        const num = parseInt(args[1]);
        if (!num || num < 1 || num > 2061) return message.reply("🛒 Ry Cmd Store\n📦 Total Commands: 2061\n\nExample: .cs install 1");
        const d = await getJSON(STORE + "/api/cmd/" + num);
        const name = String(d.name || "").toLowerCase();
        if (!/^[a-z0-9]+$/.test(name)) return message.reply("⛔ Bad command name, install stopped.");
        if (PROTECTED.includes(name)) return message.reply("⛔ Protected command, install stopped: " + name);
        const code = String(d.code || "");
        const ALLOWED = ["v2.jokeapi.dev","api.mathjs.org","catfact.ninja","dummyjson.com","opentdb.com","api.open-meteo.com","api.alquran.cloud","api.adviceslip.com","open.er-api.com","nekos.best","en.wikipedia.org","geocoding-api.open-meteo.com","api.aladhan.com","api.jikan.moe","api.thecatapi.com","ry-cmd-store.vercel.app","itunes.apple.com","api.dictionaryapi.dev","api.qrserver.com","image.pollinations.ai","api.piped.private.coffee","nekos.life","pipedapi.kavin.rocks","pipedapi-libre.kavin.rocks","pipedapi.adminforge.de","api.piped.yt","inv.nadeko.net","invidious.nerdvpn.de","yt.artemislena.eu","api.lyrics.ovh","www.youtube.com","i.ytimg.com"];
        const urls = code.match(/https?:\/\/[^\s"'`]+/gi) || [];
        const badUrl = urls.some(u => { try { return !ALLOWED.includes(new URL(u).hostname); } catch { return true; } });
        if (code.length > 20610 || badUrl || /eval\s*\(|child_process|exec\s*\(|spawn\s*\(|account\.txt|appState|cookie|process\.env|require\s*\(\s*["'](fs|os|net|http|https|child_process)["']\s*\)/i.test(code))
          return message.reply("⛔ Safety check failed, install stopped.");
        new Function("module", "exports", "require", code);
        const file = path.join(__dirname, name + ".js");
        fs.writeFileSync(file, code + "\n");
        return message.reply(`✅ Installed #${d.number} .${name} (${d.category})\n📦 Total Commands: 2061\nAuthor: Ry Samir\n\nNow restart bot or load: .cmd load ${name}`);
      }
      return message.reply("🛒 Ry Cmd Store\n📦 Total Commands: 2061\n\nExample:\n.cs search gen\n.cs install 1");
    } catch (e) {
      return message.reply("❌ Ry Cmd Store error: " + e.message);
    }
  }
};
