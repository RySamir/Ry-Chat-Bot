// divorce.js | Developer: Ry Samir
module.exports = {
  config: { name: "divorce", aliases: [], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 0, category: "fun", guide: { en: "{pn}" } },
  onStart: async (ctx) => { const u=ctx.store.user(ctx.event.senderID);delete u.partner;ctx.store.save();return ctx.message.reply("💔 Divorce hoye gelo."); },
  run: async (ctx) => { const u=ctx.store.user(ctx.event.senderID);delete u.partner;ctx.store.save();return ctx.message.reply("💔 Divorce hoye gelo."); }
};
