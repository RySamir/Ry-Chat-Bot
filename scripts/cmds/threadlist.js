// threadlist.js | Developer: Ry Samir
module.exports = {
  config: { name: "threadlist", aliases: ["groups"], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 1, category: "admin", guide: { en: "{pn}" } },
  onStart: async (ctx) => { const th=Object.keys(ctx.store.data.threads);return ctx.message.reply("👥 Bot joto group-e message peyeche: "+th.length); },
  run: async (ctx) => { const th=Object.keys(ctx.store.data.threads);return ctx.message.reply("👥 Bot joto group-e message peyeche: "+th.length); }
};
