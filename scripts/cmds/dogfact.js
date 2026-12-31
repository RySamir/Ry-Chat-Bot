// dogfact.js | Developer: Ry Samir
module.exports = {
  config: { name: "dogfact", aliases: ["dog"], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 0, category: "fun", guide: { en: "{pn}" } },
  onStart: async (ctx) => { try{const r=await fetch("https://dogapi.dog/api/v2/facts",{signal:AbortSignal.timeout(8000)});const j=await r.json();return ctx.message.reply("🐶 "+j.data[0].attributes.body);}catch(e){return ctx.message.reply("🐶 Kukurer ghran shakti manusher cheye onek beshi.");} },
  run: async (ctx) => { try{const r=await fetch("https://dogapi.dog/api/v2/facts",{signal:AbortSignal.timeout(8000)});const j=await r.json();return ctx.message.reply("🐶 "+j.data[0].attributes.body);}catch(e){return ctx.message.reply("🐶 Kukurer ghran shakti manusher cheye onek beshi.");} }
};
