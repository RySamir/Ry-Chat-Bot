// antiunsend.js | Developer: Ry Samir
module.exports = {
  config: { name: "antiunsend", aliases: [], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 1, category: "admin", guide: { en: "{pn}" } },
  onStart: async (ctx) => { const store=ctx.store||require("../../lib/store");const th=store.thread(ctx.event.threadID);
    th.antiunsend=ctx.args[0]==="on"?true:ctx.args[0]==="off"?false:!th.antiunsend;store.save();
    return ctx.message.reply("🕵️ Anti-unsend: "+(th.antiunsend?"ON ✅":"OFF")); },
  run: async (ctx) => { const store=ctx.store||require("../../lib/store");const th=store.thread(ctx.event.threadID);
    th.antiunsend=ctx.args[0]==="on"?true:ctx.args[0]==="off"?false:!th.antiunsend;store.save();
    return ctx.message.reply("🕵️ Anti-unsend: "+(th.antiunsend?"ON ✅":"OFF")); }
};
