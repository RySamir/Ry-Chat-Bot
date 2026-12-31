// night.js | Developer: Ry Samir
module.exports = {
  config: { name: "night", aliases: ["goodnight", "gn"], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 0, category: "fun", guide: { en: "{pn}" } },
  onStart: async (ctx) => { return ctx.message.reply("🌙 Good Night! Valo ghum dao. — Ry Samir 👑"); },
  run: async (ctx) => { return ctx.message.reply("🌙 Good Night! Valo ghum dao. — Ry Samir 👑"); }
};
