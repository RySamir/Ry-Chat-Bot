// quote.js | Developer: Ry Samir
module.exports = {
  config: { name: "quote", aliases: ["motivation"], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 0, category: "fun", guide: { en: "{pn}" } },
  onStart: async (ctx) => { const a=["Harte hartei manush jitte shekhe.","Chesta korle poth ber hoy.","Ajker kosto, kalke success."];
    return ctx.message.reply("💬 "+a[Math.floor(Math.random()*a.length)]+"\n— Ry Samir"); },
  run: async (ctx) => { const a=["Harte hartei manush jitte shekhe.","Chesta korle poth ber hoy.","Ajker kosto, kalke success."];
    return ctx.message.reply("💬 "+a[Math.floor(Math.random()*a.length)]+"\n— Ry Samir"); }
};
