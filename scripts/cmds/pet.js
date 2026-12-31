// pet.js | Developer: Ry Samir
module.exports = {
  config: { name: "pet", aliases: [], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 0, category: "game", guide: { en: "{pn}" } },
  onStart: async (ctx) => { const u=ctx.store.user(ctx.event.senderID);if(!u.pet){u.pet=ctx.args.join(" ")||"Ry Pet";ctx.store.save();return ctx.message.reply("🐾 Pet banano holo: "+u.pet);}return ctx.message.reply("🐾 Tomar pet: "+u.pet); },
  run: async (ctx) => { const u=ctx.store.user(ctx.event.senderID);if(!u.pet){u.pet=ctx.args.join(" ")||"Ry Pet";ctx.store.save();return ctx.message.reply("🐾 Pet banano holo: "+u.pet);}return ctx.message.reply("🐾 Tomar pet: "+u.pet); }
};
