// rps.js | Developer: Ry Samir
module.exports = {
  config: { name: "rps", aliases: ["rock"], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 0, category: "game", guide: { en: "{pn}" } },
  onStart: async (ctx) => { const c=["rock","paper","scissors"];const me=(ctx.args[0]||"").toLowerCase();
    if(!c.includes(me))return ctx.message.reply("Use: ¢rps rock/paper/scissors");
    const bot=c[Math.floor(Math.random()*3)];
    const res=me===bot?"Draw 🤝":((me==="rock"&&bot==="scissors")||(me==="paper"&&bot==="rock")||(me==="scissors"&&bot==="paper")?"Tumi win 🎉":"Bot win 😎");
    return ctx.message.reply("✊ Tumi: "+me+" | Bot: "+bot+"\n"+res); },
  run: async (ctx) => { const c=["rock","paper","scissors"];const me=(ctx.args[0]||"").toLowerCase();
    if(!c.includes(me))return ctx.message.reply("Use: ¢rps rock/paper/scissors");
    const bot=c[Math.floor(Math.random()*3)];
    const res=me===bot?"Draw 🤝":((me==="rock"&&bot==="scissors")||(me==="paper"&&bot==="rock")||(me==="scissors"&&bot==="paper")?"Tumi win 🎉":"Bot win 😎");
    return ctx.message.reply("✊ Tumi: "+me+" | Bot: "+bot+"\n"+res); }
};
