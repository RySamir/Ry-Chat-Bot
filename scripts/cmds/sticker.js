// sticker.js | Developer: Ry Samir
module.exports = {
  config: { name: "sticker", aliases: [], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 0, category: "fun", guide: { en: "{pn}" } },
  onStart: async (ctx) => { const s=ctx.args.join(" ")||"Ry Samir";return ctx.message.reply("🏷️ Sticker text: 【 "+s+" 】👑"); },
  run: async (ctx) => { const s=ctx.args.join(" ")||"Ry Samir";return ctx.message.reply("🏷️ Sticker text: 【 "+s+" 】👑"); }
};
