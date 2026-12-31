// lottery.js | Developer: Ry Samir
module.exports = {
  config: { name: "lottery", aliases: ["lotto"], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 0, category: "game", guide: { en: "{pn}" } },
  onStart: async (ctx) => { const u=ctx.store.user(ctx.event.senderID);if(u.coins<50)return ctx.message.reply("❌ 50 coin lagbe.");u.coins-=50;const win=Math.random()<0.1?1000:0;u.coins+=win;ctx.store.save();return ctx.message.reply(win?"🎉 Lottery jitla 1000 coin!":"🎟️ Lottery harla. Balance: "+u.coins); },
  run: async (ctx) => { const u=ctx.store.user(ctx.event.senderID);if(u.coins<50)return ctx.message.reply("❌ 50 coin lagbe.");u.coins-=50;const win=Math.random()<0.1?1000:0;u.coins+=win;ctx.store.save();return ctx.message.reply(win?"🎉 Lottery jitla 1000 coin!":"🎟️ Lottery harla. Balance: "+u.coins); }
};
