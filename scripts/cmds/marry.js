// marry.js | Developer: Ry Samir
module.exports = {
  config: { name: "marry", aliases: [], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 0, category: "fun", guide: { en: "{pn}" } },
  onStart: async (ctx) => { const id=String((ctx.event.mentions&&Object.keys(ctx.event.mentions)[0])||"");if(!id)return ctx.message.reply("Use: ¢marry @user");const u=ctx.store.user(ctx.event.senderID);u.partner=id;ctx.store.save();return ctx.message.reply("💍 Biye hoye gelo! Partner UID: "+id); },
  run: async (ctx) => { const id=String((ctx.event.mentions&&Object.keys(ctx.event.mentions)[0])||"");if(!id)return ctx.message.reply("Use: ¢marry @user");const u=ctx.store.user(ctx.event.senderID);u.partner=id;ctx.store.save();return ctx.message.reply("💍 Biye hoye gelo! Partner UID: "+id); }
};
