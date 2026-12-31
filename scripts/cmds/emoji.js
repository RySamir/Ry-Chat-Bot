// emoji.js | Developer: Ry Samir
module.exports = {
  config: { name: "emoji", aliases: ["emojify"], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 0, category: "fun", guide: { en: "{pn}" } },
  onStart: async (ctx) => { const pick=a=>a[Math.floor(Math.random()*a.length)];return ctx.message.reply(pick(["😀","😎","👑","🔥","❤️","😈","🎮","⚡"])+" "+(ctx.args.join(" ")||"Ry Samir")); },
  run: async (ctx) => { const pick=a=>a[Math.floor(Math.random()*a.length)];return ctx.message.reply(pick(["😀","😎","👑","🔥","❤️","😈","🎮","⚡"])+" "+(ctx.args.join(" ")||"Ry Samir")); }
};
