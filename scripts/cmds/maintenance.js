// maintenance.js | Developer: Ry Samir
module.exports = {
  config: { name: "maintenance", aliases: ["maint"], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 1, category: "admin", guide: { en: "{pn}" } },
  onStart: async (ctx) => { const g=ctx.store.data.global||(ctx.store.data.global={});g.maintenance=ctx.args[0]==="on";ctx.store.save();return ctx.message.reply("🛠️ Maintenance "+(g.maintenance?"ON":"OFF")); },
  run: async (ctx) => { const g=ctx.store.data.global||(ctx.store.data.global={});g.maintenance=ctx.args[0]==="on";ctx.store.save();return ctx.message.reply("🛠️ Maintenance "+(g.maintenance?"ON":"OFF")); }
};
