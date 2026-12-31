// gamble.js | Developer: Ry Samir
module.exports = {
  config: { name: "gamble", aliases: ["bet"], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 0, category: "game", guide: { en: "{pn}" } },
  onStart: async (ctx) => { const amt=parseInt(ctx.args[0]);const u=ctx.store.user(ctx.event.senderID);if(!amt||amt>u.coins)return ctx.message.reply("Use: ¢gamble 100");const win=Math.random()<0.45;u.coins+=win?amt:-amt;ctx.store.save();return ctx.message.reply((win?"🎉 Jitla +":"💀 Harla -")+amt+" | Balance: "+u.coins); },
  run: async (ctx) => { const amt=parseInt(ctx.args[0]);const u=ctx.store.user(ctx.event.senderID);if(!amt||amt>u.coins)return ctx.message.reply("Use: ¢gamble 100");const win=Math.random()<0.45;u.coins+=win?amt:-amt;ctx.store.save();return ctx.message.reply((win?"🎉 Jitla +":"💀 Harla -")+amt+" | Balance: "+u.coins); }
};
