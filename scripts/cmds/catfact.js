// catfact.js | Developer: Ry Samir
module.exports = {
  config: { name: "catfact", aliases: ["cat"], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 0, category: "fun", guide: { en: "{pn}" } },
  onStart: async (ctx) => { try{const r=await fetch("https://catfact.ninja/fact",{signal:AbortSignal.timeout(8000)});const j=await r.json();return ctx.message.reply("🐱 "+j.fact);}catch(e){return ctx.message.reply("🐱 Biral din-e 12-16 ghonta ghumay.");} },
  run: async (ctx) => { try{const r=await fetch("https://catfact.ninja/fact",{signal:AbortSignal.timeout(8000)});const j=await r.json();return ctx.message.reply("🐱 "+j.fact);}catch(e){return ctx.message.reply("🐱 Biral din-e 12-16 ghonta ghumay.");} }
};
