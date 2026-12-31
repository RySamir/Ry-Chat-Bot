// shop.js | Developer: Ry Samir
module.exports = {
  config: { name: "shop", aliases: [], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 0, category: "economy", guide: { en: "{pn}" } },
  onStart: async (ctx) => { return ctx.message.reply("🛒 Ry Shop\n1. VIP Badge — 500 coin\n2. Golden Frame — 1000 coin\n3. King Title — 5000 coin\nBuy: ¢buy 1"); },
  run: async (ctx) => { return ctx.message.reply("🛒 Ry Shop\n1. VIP Badge — 500 coin\n2. Golden Frame — 1000 coin\n3. King Title — 5000 coin\nBuy: ¢buy 1"); }
};
