// calc.js | Developer: Ry Samir
module.exports = {
  config: { name: "calc", aliases: ["math"], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 0, category: "tool", guide: { en: "{pn}" } },
  onStart: async (ctx) => { const s=(ctx.args||[]).join(""); if(!/^[0-9+\-*/().% ]+$/.test(s)) return ctx.message.reply("Use: ¢calc 12*5+3");
    try{ const v=Function('"use strict";return('+s+')')(); return ctx.message.reply("🧮 "+s+" = "+v); }
    catch(e){ return ctx.message.reply("❌ Hisab vul ache."); } },
  run: async (ctx) => { const s=(ctx.args||[]).join(""); if(!/^[0-9+\-*/().% ]+$/.test(s)) return ctx.message.reply("Use: ¢calc 12*5+3");
    try{ const v=Function('"use strict";return('+s+')')(); return ctx.message.reply("🧮 "+s+" = "+v); }
    catch(e){ return ctx.message.reply("❌ Hisab vul ache."); } }
};
