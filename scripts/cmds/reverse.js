// reverse.js | Developer: Ry Samir
module.exports = {
  config: { name: "reverse", aliases: ["rev"], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 0, category: "tool", guide: { en: "{pn}" } },
  onStart: async (ctx) => { const s=(ctx.args||[]).join(" "); return ctx.message.reply(s?[...s].reverse().join(""):"Use: ¢reverse hello"); },
  run: async (ctx) => { const s=(ctx.args||[]).join(" "); return ctx.message.reply(s?[...s].reverse().join(""):"Use: ¢reverse hello"); }
};
