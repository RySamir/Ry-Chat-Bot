// clean.js | Author: Ry Samir
const fs = require("fs");
const path = require("path");
const KEEP = new Set(["acp", "acpme", "adboxonly", "adduser", "admin", "age", "album", "all", "anime", "anisearch", "antichangeinfobox", "antiout", "approve", "arrest", "baby", "balance", "ban", "bet", "bluearchive", "boxinfo", "busy", "callad", "caption", "cat", "catbox", "cdp", "cdp2", "clearcache", "cloudinary", "clown", "cmd", "cmdstore", "count", "cow", "customrankcard", "daily", "delcmd", "developer", "dice", "dog", "dog2", "donkey", "edit", "effect", "emojimean", "emojimix", "event", "fbcard", "ffinfo", "ffquiz", "file", "filteruser", "findgay", "flaggame", "font", "gcadmin", "genry", "gif", "github", "give", "god", "googleimagesearch", "gorib", "guessnumber", "help", "hug", "hunt", "ignoreonlyad", "ignoreonlyadbox", "imageuplod", "imgbb", "imgur", "inbox", "islamicquiz", "jail", "kick", "kicked", "kidnap", "kiss", "lens", "listbox", "load", "lyrics", "married", "marry2", "mathgame", "maze", "meme", "murf-tts", "murgi", "myboy", "myex", "mygirl", "namaz", "newcommand.eg", "nokia", "noprefix", "notification", "out", "owner", "pair", "pair2", "pair3", "pending", "pfp", "pickupline", "ping", "pinterest", "poli", "prefix", "premium", "prompt", "propose", "punch", "quiz", "ramadan", "rank", "restart", "riddle", "rip", "rules", "sanda", "say", "say2", "set", "setalias", "setavt", "setcover", "setlang", "setleave", "setname", "setrankup", "setrole", "settings", "setwelcome", "shell", "singvibe", "slap", "slot", "slot2", "slot3", "song", "ss", "stats", "supportgc", "tag", "theme", "thread", "tid", "tinyurl", "together", "toilet", "top", "topexp", "translate", "trash", "truthordare", "ttt", "uid", "unsent", "up", "uptime", "uptime2", "uptime3", "usage", "user", "waifu", "wanted", "warn", "weather", "wl"]);
module.exports = {
  config: { name: "clean", aliases: ["cleanup"], version: "1.0.0", author: "Ry Samir", countDown: 5, role: 2, description: "Delete extra command files not in Ry list", category: "system", guide: { en: "{pn}" } },
  onStart: async function ({ message }) {
    const files = fs.readdirSync(__dirname).filter(f => f.endsWith(".js"));
    const extra = files.filter(f => !KEEP.has(f.replace(/\.js$/, "")) && f !== "clean.js");
    let done = [];
    for (const f of extra) {
      try { fs.unlinkSync(path.join(__dirname, f)); done.push(f.replace(/\.js$/, "")); } catch (e) {}
      try { global.RyChatBot.commands.delete(f.replace(/\.js$/, "")); } catch (e) {}
    }
    return message.reply("🧹 Clean done\n✅ Extra deleted: " + done.length + (done.length ? "\n" + done.join(", ") : "") + "\n📦 Ry commands baki: " + KEEP.size + "\nEkhn .cmd loadAll dao.");
  }
};
