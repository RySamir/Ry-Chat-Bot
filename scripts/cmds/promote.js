// promote.js | Developer: Ry Samir
module.exports = {
  config: { name: "promote", aliases: [], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 1, category: "admin", guide: { en: "{pn}" } },
  onStart: async (ctx) => { const id=String((ctx.event.mentions&&Object.keys(ctx.event.mentions)[0])||ctx.args[0]||"");if(!id||!ctx.api.changeAdminStatus)return ctx.message.reply("Use: ¢promote @user");ctx.api.changeAdminStatus(ctx.event.threadID,id,true,()=>{});return ctx.message.reply("🛡️ Group admin banano holo: "+id); },
  run: async (ctx) => { const id=String((ctx.event.mentions&&Object.keys(ctx.event.mentions)[0])||ctx.args[0]||"");if(!id||!ctx.api.changeAdminStatus)return ctx.message.reply("Use: ¢promote @user");ctx.api.changeAdminStatus(ctx.event.threadID,id,true,()=>{});return ctx.message.reply("🛡️ Group admin banano holo: "+id); }
};
