// inventory.js | Developer: Ry Samir
module.exports = {
  config: { name: "inventory", aliases: ["inv", "bag"], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 0, category: "economy", guide: { en: "{pn}" } },
  onStart: async (ctx) => { const u=ctx.store.user(ctx.event.senderID);return ctx.message.reply("🎒 Bag:\n"+((u.inventory||[]).join("\n")||"khali")); },
  run: async (ctx) => { const u=ctx.store.user(ctx.event.senderID);return ctx.message.reply("🎒 Bag:\n"+((u.inventory||[]).join("\n")||"khali")); }
};
