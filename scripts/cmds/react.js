// react.js | Developer: Ry Samir
module.exports = {
  config: { name: "react", aliases: ["reaction"], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 0, category: "fun", guide: { en: "{pn}" } },
  onStart: async (ctx) => { const id=ctx.event.messageReply&&ctx.event.messageReply.messageID;
    if(!id)return ctx.message.reply("Message-e reply diye ¢react ❤️ dao.");
    try{await ctx.api.setMessageReaction(ctx.args[0]||"❤️",id); }catch(e){return ctx.message.reply("❌ React holo na.");} },
  run: async (ctx) => { const id=ctx.event.messageReply&&ctx.event.messageReply.messageID;
    if(!id)return ctx.message.reply("Message-e reply diye ¢react ❤️ dao.");
    try{await ctx.api.setMessageReaction(ctx.args[0]||"❤️",id); }catch(e){return ctx.message.reply("❌ React holo na.");} }
};
