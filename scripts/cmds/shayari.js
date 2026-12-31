// shayari.js | Developer: Ry Samir
module.exports = {
  config: { name: "shayari", aliases: [], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 0, category: "fun", guide: { en: "{pn}" } },
  onStart: async (ctx) => { const pick=a=>a[Math.floor(Math.random()*a.length)];return ctx.message.reply("🌹 "+pick(["Chand uthle mone pore tomar kotha, rat joto govir hoy valobasha toto bare.","Tumi hasle ful fote, tumi kadle brishti name."])); },
  run: async (ctx) => { const pick=a=>a[Math.floor(Math.random()*a.length)];return ctx.message.reply("🌹 "+pick(["Chand uthle mone pore tomar kotha, rat joto govir hoy valobasha toto bare.","Tumi hasle ful fote, tumi kadle brishti name."])); }
};
