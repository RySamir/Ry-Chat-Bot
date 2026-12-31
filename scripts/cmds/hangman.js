// hangman.js | Developer: Ry Samir
module.exports = {
  config: { name: "hangman", aliases: [], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 0, category: "game", guide: { en: "{pn}" } },
  onStart: async (ctx) => { const pick=a=>a[Math.floor(Math.random()*a.length)];const w=pick(["BANGLADESH","MESSENGER","SAMIR","GOATBOT"]);return ctx.message.reply("🎯 Hangman: "+"_ ".repeat(w.length)+"\nHint: "+w.length+" letter, first letter "+w[0]); },
  run: async (ctx) => { const pick=a=>a[Math.floor(Math.random()*a.length)];const w=pick(["BANGLADESH","MESSENGER","SAMIR","GOATBOT"]);return ctx.message.reply("🎯 Hangman: "+"_ ".repeat(w.length)+"\nHint: "+w.length+" letter, first letter "+w[0]); }
};
