// loveletter.js | Developer: Ry Samir
module.exports = {
  config: { name: "loveletter", aliases: [], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 0, category: "fun", guide: { en: "{pn}" } },
  onStart: async (ctx) => { const n=ctx.args.join(" ")||"Janu";return ctx.message.reply("💌 Priyo "+n+",\nTumi amar jiboner sobcheye sundor golpo.\n— Ry Samir ❤️"); },
  run: async (ctx) => { const n=ctx.args.join(" ")||"Janu";return ctx.message.reply("💌 Priyo "+n+",\nTumi amar jiboner sobcheye sundor golpo.\n— Ry Samir ❤️"); }
};
