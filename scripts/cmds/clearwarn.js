// clearwarn.js | Developer: Ry Samir
module.exports = {
  config: { name: "clearwarn", aliases: [], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 1, category: "admin", guide: { en: "{pn}" } },
  onStart: async (ctx) => { const id=String((ctx.event.mentions&&Object.keys(ctx.event.mentions)[0])||ctx.args[0]||"");if(id&&ctx.store.data.warns)delete ctx.store.data.warns[id];ctx.store.save();return ctx.message.reply("✅ Warn clear: "+id); },
  run: async (ctx) => { const id=String((ctx.event.mentions&&Object.keys(ctx.event.mentions)[0])||ctx.args[0]||"");if(id&&ctx.store.data.warns)delete ctx.store.data.warns[id];ctx.store.save();return ctx.message.reply("✅ Warn clear: "+id); }
};
