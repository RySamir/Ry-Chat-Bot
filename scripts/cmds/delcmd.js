const fs = require("fs");
const path = require("path");

module.exports = {
  config: {
    name: "delcmd",
    aliases: ["deletecmd", "rmcmd"],
    version: "1.1.0",
    author: "Ry Samir",
    countDown: 3,
    role: 2,
    description: "Delete many commands at once",
    category: "system",
    guide: { en: "{pn} baby song slot\n{pn} all <name1> <name2> ..." }
  },
  onStart: async function ({ args, message }) {
    const names = args.map(a => a.toLowerCase().replace(/\.js$/, "")).filter(a => a && a !== "all");
    if (!names.length) return message.reply("⚠️ Example: /delcmd baby song slot");
    const keep = ["cmd", "load", "delcmd", "help"];
    const done = [], skip = [], fail = [];
    for (const n of names) {
      if (!/^[a-z0-9_-]+$/.test(n)) { fail.push(n + " (bad name)"); continue; }
      if (keep.includes(n)) { skip.push(n); continue; }
      const file = path.join(__dirname, n + ".js");
      try {
        if (fs.existsSync(file)) { fs.unlinkSync(file); done.push(n); }
        else fail.push(n + " (not found)");
        try {
          global.RyChatBot.commands.delete(n);
          for (const [alias, cmd] of global.RyChatBot.aliases) if (cmd === n) global.RyChatBot.aliases.delete(alias);
        } catch (e) {}
      } catch (e) { fail.push(n); }
    }
    let txt = "🗑️ Delete done\n";
    if (done.length) txt += `✅ Deleted (${done.length}): ${done.join(", ")}\n`;
    if (skip.length) txt += `🛡️ Protected, not deleted: ${skip.join(", ")}\n`;
    if (fail.length) txt += `❌ Failed: ${fail.join(", ")}\n`;
    txt += "\n⚠️ Railway Redeploy dile GitHub theke abar ashte pare. Permanent delete chaile amake bolo, GitHub thekeo delete kore dibo.";
    return message.reply(txt);
  }
};
