// setprefix.js | Developer: Ry Samir
module.exports = {
  config: { name: "setprefix", aliases: [], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 1, category: "admin", guide: { en: "{pn}" } },
  onStart: async (ctx) => { const store=ctx.store||require("../../lib/store");const p=ctx.args[0];if(!p||p.length>2)return ctx.message.reply("Use: ¢setprefix !");
    store.thread(ctx.event.threadID).prefix=p;store.save();
    return ctx.message.reply("✅ Ei group-er prefix ekhn: "+p); },
  run: async (ctx) => { const store=ctx.store||require("../../lib/store");const p=ctx.args[0];if(!p||p.length>2)return ctx.message.reply("Use: ¢setprefix !");
    store.thread(ctx.event.threadID).prefix=p;store.save();
    return ctx.message.reply("✅ Ei group-er prefix ekhn: "+p); }
};
