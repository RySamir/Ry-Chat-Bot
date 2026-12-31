// compliment.js | Developer: Ry Samir
module.exports = {
  config: { name: "compliment", aliases: ["praise"], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 0, category: "fun", guide: { en: "{pn}" } },
  onStart: async (ctx) => { const pick=a=>a[Math.floor(Math.random()*a.length)];return ctx.message.reply("💖 "+pick(["Tumi onek valo manush!","Tomar hasi ta best!","Tumi thakle group jome jay!"])); },
  run: async (ctx) => { const pick=a=>a[Math.floor(Math.random()*a.length)];return ctx.message.reply("💖 "+pick(["Tumi onek valo manush!","Tomar hasi ta best!","Tumi thakle group jome jay!"])); }
};
