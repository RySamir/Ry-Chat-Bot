// currency.js | Developer: Ry Samir
module.exports = {
  config: { name: "currency", aliases: ["convert"], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 0, category: "tool", guide: { en: "{pn}" } },
  onStart: async (ctx) => { const amt=parseFloat(ctx.args[0])||1;const from=(ctx.args[1]||"USD").toUpperCase(),to=(ctx.args[2]||"BDT").toUpperCase();try{const r=await fetch("https://open.er-api.com/v6/latest/"+from,{signal:AbortSignal.timeout(8000)});const j=await r.json();return ctx.message.reply("💱 "+amt+" "+from+" = "+(amt*j.rates[to]).toFixed(2)+" "+to);}catch(e){return ctx.message.reply("❌ Rate pawa gelo na.");} },
  run: async (ctx) => { const amt=parseFloat(ctx.args[0])||1;const from=(ctx.args[1]||"USD").toUpperCase(),to=(ctx.args[2]||"BDT").toUpperCase();try{const r=await fetch("https://open.er-api.com/v6/latest/"+from,{signal:AbortSignal.timeout(8000)});const j=await r.json();return ctx.message.reply("💱 "+amt+" "+from+" = "+(amt*j.rates[to]).toFixed(2)+" "+to);}catch(e){return ctx.message.reply("❌ Rate pawa gelo na.");} }
};
