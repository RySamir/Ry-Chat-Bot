// coin.js | Developer: Ry Samir
module.exports = {
  config: { name: "coin", aliases: ["flip", "toss"], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 0, category: "fun", guide: { en: "{pn}" } },
  onStart: async (ctx) => { return ctx.message.reply("🪙 "+(Math.random()<0.5?"Head":"Tail")); },
  run: async (ctx) => { return ctx.message.reply("🪙 "+(Math.random()<0.5?"Head":"Tail")); }
};
