// autohi.js | Developer: Ry Samir
module.exports = {
  config: { name: "autohi", aliases: [], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 1, category: "admin", guide: { en: "{pn}" } },
  onStart: async (ctx) => { const store=ctx.store||require("../../lib/store");const th=store.thread(ctx.event.threadID);
    th.autohi=ctx.args[0]==="on"?true:ctx.args[0]==="off"?false:!(th.autohi!==false);store.save();
    return ctx.message.reply("👋 Auto-hi: "+(th.autohi!==false?"ON ✅":"OFF")); },
  run: async (ctx) => { const store=ctx.store||require("../../lib/store");const th=store.thread(ctx.event.threadID);
    th.autohi=ctx.args[0]==="on"?true:ctx.args[0]==="off"?false:!(th.autohi!==false);store.save();
    return ctx.message.reply("👋 Auto-hi: "+(th.autohi!==false?"ON ✅":"OFF")); }
};
