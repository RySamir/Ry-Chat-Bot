// info.js | Developer: Ry Samir
module.exports = {
  config: { name: "info", aliases: ["userinfo"], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 0, category: "info", guide: { en: "{pn}" } },
  onStart: async (ctx) => { let id=ctx.event.senderID; const m=ctx.event.mentions&&Object.keys(ctx.event.mentions)[0]; if(m)id=m;
    if(ctx.event.messageReply&&ctx.event.messageReply.senderID)id=ctx.event.messageReply.senderID;
    try{ if(ctx.api.getUserInfo){ const u=await ctx.api.getUserInfo(id); const x=u[id]||u;
      return ctx.message.reply("👤 "+(x.name||"Unknown")+"\n🆔 UID: "+id+"\n🔗 "+(x.profileUrl||("https://facebook.com/"+id))); } }catch(e){}
    return ctx.message.reply("🆔 UID: "+id+"\n🔗 https://facebook.com/"+id); },
  run: async (ctx) => { let id=ctx.event.senderID; const m=ctx.event.mentions&&Object.keys(ctx.event.mentions)[0]; if(m)id=m;
    if(ctx.event.messageReply&&ctx.event.messageReply.senderID)id=ctx.event.messageReply.senderID;
    try{ if(ctx.api.getUserInfo){ const u=await ctx.api.getUserInfo(id); const x=u[id]||u;
      return ctx.message.reply("👤 "+(x.name||"Unknown")+"\n🆔 UID: "+id+"\n🔗 "+(x.profileUrl||("https://facebook.com/"+id))); } }catch(e){}
    return ctx.message.reply("🆔 UID: "+id+"\n🔗 https://facebook.com/"+id); }
};
