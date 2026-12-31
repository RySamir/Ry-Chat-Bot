// settitle.js | Developer: Ry Samir
module.exports = {
  config: { name: "settitle", aliases: ["gcname", "title"], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 1, category: "admin", guide: { en: "{pn}" } },
  onStart: async (ctx) => { const t=(ctx.args||[]).join(" "); if(!t) return ctx.message.reply("Use: ¢settitle New Name");
    try{ await ctx.api.setTitle(t,ctx.event.threadID); return ctx.message.reply("✅ Group name change: "+t); }
    catch(e){ return ctx.message.reply("❌ Holo na, bot admin kina check koro."); } },
  run: async (ctx) => { const t=(ctx.args||[]).join(" "); if(!t) return ctx.message.reply("Use: ¢settitle New Name");
    try{ await ctx.api.setTitle(t,ctx.event.threadID); return ctx.message.reply("✅ Group name change: "+t); }
    catch(e){ return ctx.message.reply("❌ Holo na, bot admin kina check koro."); } }
};
