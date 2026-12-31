// calladmin.js | Developer: Ry Samir
module.exports = {
  config: { name: "calladmin", aliases: ["report", "admincall"], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 0, category: "info", guide: { en: "{pn}" } },
  onStart: async (ctx) => { 
    const msg=ctx.args.join(" "); if(!msg) return ctx.message.reply("Use: ¢calladmin <message>");
    let sent=0;
    for(const id of ctx.adminIDs){ try{ await ctx.api.sendMessage("📩 CallAdmin\nFrom: "+ctx.event.senderID+"\nThread: "+ctx.event.threadID+"\n"+msg,id); sent++; }catch(e){} }
    return ctx.message.reply(sent?"✅ Admin ke pathano hoise.":"⚠️ Admin ID set nai (config.js / RY_ADMIN_ID)."); },
  run: async (ctx) => { 
    const msg=ctx.args.join(" "); if(!msg) return ctx.message.reply("Use: ¢calladmin <message>");
    let sent=0;
    for(const id of ctx.adminIDs){ try{ await ctx.api.sendMessage("📩 CallAdmin\nFrom: "+ctx.event.senderID+"\nThread: "+ctx.event.threadID+"\n"+msg,id); sent++; }catch(e){} }
    return ctx.message.reply(sent?"✅ Admin ke pathano hoise.":"⚠️ Admin ID set nai (config.js / RY_ADMIN_ID)."); }
};
