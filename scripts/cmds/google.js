// google.js | Developer: Ry Samir
module.exports = {
  config: { name: "google", aliases: ["search"], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 0, category: "tool", guide: { en: "{pn}" } },
  onStart: async (ctx) => { const q=ctx.args.join(" ");return ctx.message.reply("🔎 Google: https://www.google.com/search?q="+encodeURIComponent(q||"Ry Samir")); },
  run: async (ctx) => { const q=ctx.args.join(" ");return ctx.message.reply("🔎 Google: https://www.google.com/search?q="+encodeURIComponent(q||"Ry Samir")); }
};
