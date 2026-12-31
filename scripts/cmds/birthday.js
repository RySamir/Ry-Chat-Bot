// birthday.js | Developer: Ry Samir
module.exports = {
  config: { name: "birthday", aliases: ["wish"], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 0, category: "fun", guide: { en: "{pn}" } },
  onStart: async (ctx) => { const n=ctx.args.join(" ")||"Janu";return ctx.message.reply("🎂 Happy Birthday "+n+"! 🎉\n— Ry Samir 👑"); },
  run: async (ctx) => { const n=ctx.args.join(" ")||"Janu";return ctx.message.reply("🎂 Happy Birthday "+n+"! 🎉\n— Ry Samir 👑"); }
};
