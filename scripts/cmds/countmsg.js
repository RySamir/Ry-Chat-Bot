// countmsg.js | Developer: Ry Samir
module.exports = {
  config: { name: "countmsg", aliases: ["msgcount", "countmessage"], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 0, category: "info", guide: { en: "{pn}" } },
  onStart: async (ctx) => { 
    const u=ctx.store.user(ctx.event.senderID); const th=ctx.store.thread(ctx.event.threadID);
    return ctx.message.reply("💬 Tomar message: "+(u.msgCount||0)+"\n👥 Group message: "+(th.msgCount||0)); },
  run: async (ctx) => { 
    const u=ctx.store.user(ctx.event.senderID); const th=ctx.store.thread(ctx.event.threadID);
    return ctx.message.reply("💬 Tomar message: "+(u.msgCount||0)+"\n👥 Group message: "+(th.msgCount||0)); }
};
