// roast.js | Developer: Ry Samir
module.exports = {
  config: { name: "roast", aliases: [], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 0, category: "fun", guide: { en: "{pn}" } },
  onStart: async (ctx) => { const pick=a=>a[Math.floor(Math.random()*a.length)];return ctx.message.reply("🔥 "+pick(["Tumi eto slow, WiFi-o tomake wait kore!","Tomar brain loading-e ache, please wait...","Tumi holo human version of low battery!"])); },
  run: async (ctx) => { const pick=a=>a[Math.floor(Math.random()*a.length)];return ctx.message.reply("🔥 "+pick(["Tumi eto slow, WiFi-o tomake wait kore!","Tomar brain loading-e ache, please wait...","Tumi holo human version of low battery!"])); }
};
