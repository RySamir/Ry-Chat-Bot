// advice.js | Developer: Ry Samir
module.exports = {
  config: { name: "advice", aliases: ["upodesh"], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 0, category: "info", guide: { en: "{pn}" } },
  onStart: async (ctx) => { try{const r=await fetch("https://api.adviceslip.com/advice",{signal:AbortSignal.timeout(8000)});const j=await r.json();return ctx.message.reply("💡 "+j.slip.advice);}catch(e){return ctx.message.reply("💡 Nijer upor biswas rakho.");} },
  run: async (ctx) => { try{const r=await fetch("https://api.adviceslip.com/advice",{signal:AbortSignal.timeout(8000)});const j=await r.json();return ctx.message.reply("💡 "+j.slip.advice);}catch(e){return ctx.message.reply("💡 Nijer upor biswas rakho.");} }
};
