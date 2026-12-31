// imagine.js | Developer: Ry Samir
module.exports = {
  config: { name: "imagine", aliases: ["draw", "imggen"], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 0, category: "ai", guide: { en: "{pn}" } },
  onStart: async (ctx) => { const q=ctx.args.join(" ")||"a king";return ctx.message.reply("🎨 Image: https://image.pollinations.ai/prompt/"+encodeURIComponent(q)); },
  run: async (ctx) => { const q=ctx.args.join(" ")||"a king";return ctx.message.reply("🎨 Image: https://image.pollinations.ai/prompt/"+encodeURIComponent(q)); }
};
