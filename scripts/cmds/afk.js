// afk.js | Developer: Ry Samir
module.exports = {
  config: { name: "afk", aliases: [], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 0, category: "fun", guide: { en: "{pn}" } },
  onStart: async (ctx) => { const u=ctx.store.user(ctx.event.senderID);u.afk=ctx.args.join(" ")||"busy";ctx.store.save();return ctx.message.reply("💤 AFK set: "+u.afk); },
  run: async (ctx) => { const u=ctx.store.user(ctx.event.senderID);u.afk=ctx.args.join(" ")||"busy";ctx.store.save();return ctx.message.reply("💤 AFK set: "+u.afk); }
};
