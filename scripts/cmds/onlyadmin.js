// onlyadmin.js | Developer: Ry Samir
module.exports = {
  config: { name: "onlyadmin", aliases: ["adminonly"], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 1, category: "admin", guide: { en: "{pn}" } },
  onStart: async (ctx) => { const g=ctx.store.data.global||(ctx.store.data.global={});g.onlyAdmin=ctx.args[0]==="on";ctx.store.save();return ctx.message.reply("⛔ OnlyAdmin "+(g.onlyAdmin?"ON":"OFF")); },
  run: async (ctx) => { const g=ctx.store.data.global||(ctx.store.data.global={});g.onlyAdmin=ctx.args[0]==="on";ctx.store.save();return ctx.message.reply("⛔ OnlyAdmin "+(g.onlyAdmin?"ON":"OFF")); }
};
