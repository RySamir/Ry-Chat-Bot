// story.js | Developer: Ry Samir
module.exports = {
  config: { name: "story", aliases: ["golpo"], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 0, category: "fun", guide: { en: "{pn}" } },
  onStart: async (ctx) => { const pick=a=>a[Math.floor(Math.random()*a.length)];return ctx.message.reply("📖 "+pick(["Ek chilo choto pakhi, se akash chhute cheyechilo. Ekdin se sotti-i ure gelo.","Ek raja chilo, tar mon chilo onek boro. Sobai take valobasto."])); },
  run: async (ctx) => { const pick=a=>a[Math.floor(Math.random()*a.length)];return ctx.message.reply("📖 "+pick(["Ek chilo choto pakhi, se akash chhute cheyechilo. Ekdin se sotti-i ure gelo.","Ek raja chilo, tar mon chilo onek boro. Sobai take valobasto."])); }
};
