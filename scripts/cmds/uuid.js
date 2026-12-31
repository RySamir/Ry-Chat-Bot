// uuid.js | Developer: Ry Samir
module.exports = {
  config: { name: "uuid", aliases: [], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 0, category: "tool", guide: { en: "{pn}" } },
  onStart: async (ctx) => { return ctx.message.reply("🆔 "+require("crypto").randomUUID()); },
  run: async (ctx) => { return ctx.message.reply("🆔 "+require("crypto").randomUUID()); }
};
