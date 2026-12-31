// wiki.js | Developer: Ry Samir
module.exports = {
  config: { name: "wiki", aliases: ["wikipedia"], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 0, category: "info", guide: { en: "{pn}" } },
  onStart: async (ctx) => { const q=(ctx.args||[]).join(" ");if(!q)return ctx.message.reply("Use: ¢wiki Bangladesh");
    try{const r=await fetch("https://en.wikipedia.org/api/rest_v1/page/summary/"+encodeURIComponent(q),{signal:AbortSignal.timeout(8000)});
      const j=await r.json();if(!j.extract)throw 0;
      return ctx.message.reply("📚 "+j.title+"\n"+j.extract.slice(0,700));}
    catch(e){return ctx.message.reply("❌ Pawa gelo na.");} },
  run: async (ctx) => { const q=(ctx.args||[]).join(" ");if(!q)return ctx.message.reply("Use: ¢wiki Bangladesh");
    try{const r=await fetch("https://en.wikipedia.org/api/rest_v1/page/summary/"+encodeURIComponent(q),{signal:AbortSignal.timeout(8000)});
      const j=await r.json();if(!j.extract)throw 0;
      return ctx.message.reply("📚 "+j.title+"\n"+j.extract.slice(0,700));}
    catch(e){return ctx.message.reply("❌ Pawa gelo na.");} }
};
