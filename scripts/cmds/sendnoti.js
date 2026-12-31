// sendnoti.js | Developer: Ry Samir
module.exports = {
  config: { name: "sendnoti", aliases: ["notify", "broadcast"], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 1, category: "admin", guide: { en: "{pn}" } },
  onStart: async (ctx) => { 
    const msg=ctx.args.join(" "); if(!msg) return ctx.message.reply("Use: ¢sendnoti <message>");
    const threads=Object.keys(ctx.store.data.threads); let ok=0;
    for(const tid of threads){ try{ await ctx.api.sendMessage("📢 Notice from Ry Samir 👑\n"+msg,tid); ok++; }catch(e){} }
    return ctx.message.reply("✅ "+ok+" group-e notice geche."); },
  run: async (ctx) => { 
    const msg=ctx.args.join(" "); if(!msg) return ctx.message.reply("Use: ¢sendnoti <message>");
    const threads=Object.keys(ctx.store.data.threads); let ok=0;
    for(const tid of threads){ try{ await ctx.api.sendMessage("📢 Notice from Ry Samir 👑\n"+msg,tid); ok++; }catch(e){} }
    return ctx.message.reply("✅ "+ok+" group-e notice geche."); }
};
