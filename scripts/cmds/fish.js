// fish.js | Developer: Ry Samir
module.exports = {
  config: { name: "fish", aliases: ["fishing"], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 0, category: "game", guide: { en: "{pn}" } },
  onStart: async (ctx) => { const u=ctx.store.user(ctx.event.senderID);const n=10+Math.floor(Math.random()*90);u.coins+=n;ctx.store.save();return ctx.message.reply("🎣 Mach dhore "+n+" coin pela! Balance: "+u.coins); },
  run: async (ctx) => { const u=ctx.store.user(ctx.event.senderID);const n=10+Math.floor(Math.random()*90);u.coins+=n;ctx.store.save();return ctx.message.reply("🎣 Mach dhore "+n+" coin pela! Balance: "+u.coins); }
};
