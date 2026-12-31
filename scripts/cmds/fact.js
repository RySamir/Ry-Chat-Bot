// fact.js | Developer: Ry Samir
module.exports = {
  config: { name: "fact", aliases: ["facts"], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 0, category: "info", guide: { en: "{pn}" } },
  onStart: async (ctx) => { const pick=a=>a[Math.floor(Math.random()*a.length)];return ctx.message.reply("💡 "+pick(["Octopus-er 3 ta heart ache.","Honey kokhono nosto hoy na.","Banana ekta berry, kintu strawberry na!","Manusher haddi concrete-er cheye shokto."])); },
  run: async (ctx) => { const pick=a=>a[Math.floor(Math.random()*a.length)];return ctx.message.reply("💡 "+pick(["Octopus-er 3 ta heart ache.","Honey kokhono nosto hoy na.","Banana ekta berry, kintu strawberry na!","Manusher haddi concrete-er cheye shokto."])); }
};
