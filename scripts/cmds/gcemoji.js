// gcemoji.js | Developer: Ry Samir
module.exports = {
  config: { name: "gcemoji", aliases: ["setemoji"], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 1, category: "admin", guide: { en: "{pn}" } },
  onStart: async (ctx) => { const c=ctx.args[0];if(!c)return ctx.message.reply("Use: ¢gcemoji ❤️");
    try{await ctx.api.changeThreadEmoji(c,ctx.event.threadID);return ctx.message.reply("✅ Group emoji: "+c);}
    catch(e){return ctx.message.reply("❌ Holo na.");} },
  run: async (ctx) => { const c=ctx.args[0];if(!c)return ctx.message.reply("Use: ¢gcemoji ❤️");
    try{await ctx.api.changeThreadEmoji(c,ctx.event.threadID);return ctx.message.reply("✅ Group emoji: "+c);}
    catch(e){return ctx.message.reply("❌ Holo na.");} }
};
