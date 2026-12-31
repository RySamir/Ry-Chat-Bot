// work.js | Developer: Ry Samir
module.exports = {
  config: { name: "work", aliases: ["job"], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 0, category: "economy", guide: { en: "{pn}" } },
  onStart: async (ctx) => { const store=ctx.store||require("../../lib/store");const u=store.user(ctx.event.senderID);const now=Date.now();
    if(now-u.lastWork<3600*1000)return ctx.message.reply("⏳ Ek ghonta pore abar kaj koro.");
    const pay=30+Math.floor(Math.random()*70);u.lastWork=now;u.coins+=pay;store.save();
    return ctx.message.reply("💼 Kaj kore +"+pay+" coins! Balance: "+u.coins); },
  run: async (ctx) => { const store=ctx.store||require("../../lib/store");const u=store.user(ctx.event.senderID);const now=Date.now();
    if(now-u.lastWork<3600*1000)return ctx.message.reply("⏳ Ek ghonta pore abar kaj koro.");
    const pay=30+Math.floor(Math.random()*70);u.lastWork=now;u.coins+=pay;store.save();
    return ctx.message.reply("💼 Kaj kore +"+pay+" coins! Balance: "+u.coins); }
};
