// remind.js | Developer: Ry Samir
module.exports = {
  config: { name: "remind", aliases: ["reminder"], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 0, category: "tool", guide: { en: "{pn}" } },
  onStart: async (ctx) => { const min=parseInt(ctx.args[0]);const s=ctx.args.slice(1).join(" ")||"Reminder!";if(!min||min>1440)return ctx.message.reply("Use: ¢remind 5 pani khao");const t=setTimeout(()=>{try{ctx.api.sendMessage("⏰ Reminder: "+s,ctx.event.threadID);}catch(e){}},min*60000);if(t.unref)t.unref();return ctx.message.reply("⏰ "+min+" minute pore mone koriye dibo."); },
  run: async (ctx) => { const min=parseInt(ctx.args[0]);const s=ctx.args.slice(1).join(" ")||"Reminder!";if(!min||min>1440)return ctx.message.reply("Use: ¢remind 5 pani khao");const t=setTimeout(()=>{try{ctx.api.sendMessage("⏰ Reminder: "+s,ctx.event.threadID);}catch(e){}},min*60000);if(t.unref)t.unref();return ctx.message.reply("⏰ "+min+" minute pore mone koriye dibo."); }
};
