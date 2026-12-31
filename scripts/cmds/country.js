// country.js | Developer: Ry Samir
module.exports = {
  config: { name: "country", aliases: [], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 0, category: "info", guide: { en: "{pn}" } },
  onStart: async (ctx) => { const q=ctx.args.join(" ")||"Bangladesh";try{const r=await fetch("https://en.wikipedia.org/api/rest_v1/page/summary/"+encodeURIComponent(q),{signal:AbortSignal.timeout(8000)});const j=await r.json();return ctx.message.reply("🌍 "+j.title+"\n"+String(j.extract||"").slice(0,400));}catch(e){return ctx.message.reply("❌ Country pawa gelo na.");} },
  run: async (ctx) => { const q=ctx.args.join(" ")||"Bangladesh";try{const r=await fetch("https://en.wikipedia.org/api/rest_v1/page/summary/"+encodeURIComponent(q),{signal:AbortSignal.timeout(8000)});const j=await r.json();return ctx.message.reply("🌍 "+j.title+"\n"+String(j.extract||"").slice(0,400));}catch(e){return ctx.message.reply("❌ Country pawa gelo na.");} }
};
