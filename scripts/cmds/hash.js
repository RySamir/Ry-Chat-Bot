// hash.js | Developer: Ry Samir
module.exports = {
  config: { name: "hash", aliases: ["md5"], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 0, category: "tool", guide: { en: "{pn}" } },
  onStart: async (ctx) => { const s=ctx.args.join(" ");return ctx.message.reply(s?"#️⃣ "+require("crypto").createHash("md5").update(s).digest("hex"):"Use: ¢hash hello"); },
  run: async (ctx) => { const s=ctx.args.join(" ");return ctx.message.reply(s?"#️⃣ "+require("crypto").createHash("md5").update(s).digest("hex"):"Use: ¢hash hello"); }
};
