// dictionary.js | Developer: Ry Samir
module.exports = {
  config: { name: "dictionary", aliases: ["dict", "meaning"], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 0, category: "tool", guide: { en: "{pn}" } },
  onStart: async (ctx) => { const w=ctx.args[0];if(!w)return ctx.message.reply("Use: ¢dictionary love");try{const r=await fetch("https://api.dictionaryapi.dev/api/v2/entries/en/"+w,{signal:AbortSignal.timeout(8000)});const j=await r.json();return ctx.message.reply("📖 "+w+": "+j[0].meanings[0].definitions[0].definition);}catch(e){return ctx.message.reply("❌ Meaning pawa gelo na.");} },
  run: async (ctx) => { const w=ctx.args[0];if(!w)return ctx.message.reply("Use: ¢dictionary love");try{const r=await fetch("https://api.dictionaryapi.dev/api/v2/entries/en/"+w,{signal:AbortSignal.timeout(8000)});const j=await r.json();return ctx.message.reply("📖 "+w+": "+j[0].meanings[0].definitions[0].definition);}catch(e){return ctx.message.reply("❌ Meaning pawa gelo na.");} }
};
