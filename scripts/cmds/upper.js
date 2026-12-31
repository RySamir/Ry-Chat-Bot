// upper.js | Developer: Ry Samir
module.exports = {
  config: { name: "upper", aliases: ["big"], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 0, category: "tool", guide: { en: "{pn}" } },
  onStart: async (ctx) => { const s=(ctx.args||[]).join(" "); return ctx.message.reply(s?s.toUpperCase():"Use: ¢upper hello"); },
  run: async (ctx) => { const s=(ctx.args||[]).join(" "); return ctx.message.reply(s?s.toUpperCase():"Use: ¢upper hello"); }
};
