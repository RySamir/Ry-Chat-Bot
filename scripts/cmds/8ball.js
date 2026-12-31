// 8ball.js | Developer: Ry Samir
module.exports = {
  config: { name: "8ball", aliases: ["ask"], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 0, category: "fun", guide: { en: "{pn}" } },
  onStart: async (ctx) => { const a=["Hya, obosshoi.","Na, hobe na.","Hote pare.","Ekhon na, pore try koro.","100% hobe.","Vaggo valo na ajke."];
    return ctx.message.reply("🎱 "+a[Math.floor(Math.random()*a.length)]); },
  run: async (ctx) => { const a=["Hya, obosshoi.","Na, hobe na.","Hote pare.","Ekhon na, pore try koro.","100% hobe.","Vaggo valo na ajke."];
    return ctx.message.reply("🎱 "+a[Math.floor(Math.random()*a.length)]); }
};
