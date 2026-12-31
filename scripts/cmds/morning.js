// morning.js | Developer: Ry Samir
module.exports = {
  config: { name: "morning", aliases: ["goodmorning", "gm"], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 0, category: "fun", guide: { en: "{pn}" } },
  onStart: async (ctx) => { return ctx.message.reply("🌅 Good Morning! Din ta valo katuk. — Ry Samir 👑"); },
  run: async (ctx) => { return ctx.message.reply("🌅 Good Morning! Din ta valo katuk. — Ry Samir 👑"); }
};
