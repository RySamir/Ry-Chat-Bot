// mathquiz.js | Developer: Ry Samir
module.exports = {
  config: { name: "mathquiz", aliases: [], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 0, category: "game", guide: { en: "{pn}" } },
  onStart: async (ctx) => { const a=2+Math.floor(Math.random()*20),b=2+Math.floor(Math.random()*20);return ctx.message.reply("🧮 "+a+" + "+b+" = ?\nAnswer: "+(a+b)); },
  run: async (ctx) => { const a=2+Math.floor(Math.random()*20),b=2+Math.floor(Math.random()*20);return ctx.message.reply("🧮 "+a+" + "+b+" = ?\nAnswer: "+(a+b)); }
};
