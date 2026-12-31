// unsend.js | Developer: Ry Samir
module.exports = {
  config: { name: "unsend", aliases: ["del"], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 1, category: "admin", guide: { en: "{pn}" } },
  onStart: async (ctx) => { const id=ctx.event.messageReply&&ctx.event.messageReply.messageID;
    if(!id) return ctx.message.reply("Bot er message-e reply diye ¢unsend dao.");
    try{ await ctx.api.unsendMessage(id); }catch(e){ return ctx.message.reply("❌ Unsend holo na."); } },
  run: async (ctx) => { const id=ctx.event.messageReply&&ctx.event.messageReply.messageID;
    if(!id) return ctx.message.reply("Bot er message-e reply diye ¢unsend dao.");
    try{ await ctx.api.unsendMessage(id); }catch(e){ return ctx.message.reply("❌ Unsend holo na."); } }
};
