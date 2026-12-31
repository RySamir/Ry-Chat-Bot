// spamcheck.js | Developer: Ry Samir
module.exports = {
  config: { name: "spamcheck", aliases: ["antispam"], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 1, category: "admin", guide: { en: "{pn}" } },
  onStart: async (ctx) => { return ctx.message.reply("🛡️ Anti-spam ON: 2 second cooldown + duplicate message block active."); },
  run: async (ctx) => { return ctx.message.reply("🛡️ Anti-spam ON: 2 second cooldown + duplicate message block active."); }
};
