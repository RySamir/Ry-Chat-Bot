// unban.js | Developer: Ry Samir
module.exports = {
  config: { name: "unban", aliases: [], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 1, category: "admin", guide: { en: "{pn}" } },
  onStart: async (ctx) => { const store=ctx.store||require("../../lib/store");let id=ctx.event.mentions&&Object.keys(ctx.event.mentions)[0]||ctx.args[0];
    if(!id)return ctx.message.reply("Use: ¢unban @user / UID");
    delete store.data.banned[id];store.save();return ctx.message.reply("✅ Unban: "+id); },
  run: async (ctx) => { const store=ctx.store||require("../../lib/store");let id=ctx.event.mentions&&Object.keys(ctx.event.mentions)[0]||ctx.args[0];
    if(!id)return ctx.message.reply("Use: ¢unban @user / UID");
    delete store.data.banned[id];store.save();return ctx.message.reply("✅ Unban: "+id); }
};
