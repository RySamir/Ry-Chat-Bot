// love.js | Developer: Ry Samir
module.exports = {
  config: { name: "love", aliases: ["lovecheck"], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 0, category: "fun", guide: { en: "{pn}" } },
  onStart: async (ctx) => { const n=(ctx.args||[]).join(" ")||"Janu"; const p=Math.floor(Math.random()*101);
    return ctx.message.reply("❤️ "+n+" — Love: "+p+"%\n"+"█".repeat(Math.round(p/10))+"░".repeat(10-Math.round(p/10))); },
  run: async (ctx) => { const n=(ctx.args||[]).join(" ")||"Janu"; const p=Math.floor(Math.random()*101);
    return ctx.message.reply("❤️ "+n+" — Love: "+p+"%\n"+"█".repeat(Math.round(p/10))+"░".repeat(10-Math.round(p/10))); }
};
