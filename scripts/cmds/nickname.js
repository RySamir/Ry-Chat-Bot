// nickname.js | Developer: Ry Samir
module.exports = {
  config: { name: "nickname", aliases: ["nick", "setnick"], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 1, category: "admin", guide: { en: "{pn}" } },
  onStart: async (ctx) => { let id=ctx.event.mentions&&Object.keys(ctx.event.mentions)[0];
    const name=ctx.args.filter(a=>!a.startsWith("@")).join(" ");
    if(!id||!name)return ctx.message.reply("Use: ¢nickname @user NewName");
    try{await ctx.api.changeNickname(name,ctx.event.threadID,id);return ctx.message.reply("✅ Nickname: "+name);}
    catch(e){return ctx.message.reply("❌ Holo na, bot admin kina check koro.");} },
  run: async (ctx) => { let id=ctx.event.mentions&&Object.keys(ctx.event.mentions)[0];
    const name=ctx.args.filter(a=>!a.startsWith("@")).join(" ");
    if(!id||!name)return ctx.message.reply("Use: ¢nickname @user NewName");
    try{await ctx.api.changeNickname(name,ctx.event.threadID,id);return ctx.message.reply("✅ Nickname: "+name);}
    catch(e){return ctx.message.reply("❌ Holo na, bot admin kina check koro.");} }
};
