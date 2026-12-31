// happy.js | Developer: Ry Samir
module.exports = {
  config: { name: "happy", aliases: [], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 0, category: "fun", guide: { en: "{pn}" } },
  onStart: async (ctx) => { const pick=a=>a[Math.floor(Math.random()*a.length)];return ctx.message.reply(pick(["😄 Haso, hasle tomake onek sundor lage!","🎉 Ajke party hobe!"])); },
  run: async (ctx) => { const pick=a=>a[Math.floor(Math.random()*a.length)];return ctx.message.reply(pick(["😄 Haso, hasle tomake onek sundor lage!","🎉 Ajke party hobe!"])); }
};
