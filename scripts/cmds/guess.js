// guess.js | Developer: Ry Samir
module.exports = {
  config: { name: "guess", aliases: ["number"], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 0, category: "game", guide: { en: "{pn}" } },
  onStart: async (ctx) => {
    const info = await ctx.message.reply("🎲 1-10 er moddhe ekta number guess koro, ei message-e reply dao!");
    ctx.registerReply(info && info.messageID, { commandName: "guess", answer: 1 + Math.floor(Math.random() * 10), author: ctx.event.senderID });
  },
  onReply: async (ctx) => {
    const n = parseInt(ctx.args[0]);
    if (n === ctx.Reply.answer) {
      const u = ctx.store.user(ctx.event.senderID); u.coins += 50; ctx.store.save();
      return ctx.message.reply("🎉 Thik guess! +50 coins. Balance: " + u.coins);
    }
    return ctx.message.reply("😢 Vul, answer chilo " + ctx.Reply.answer);
  }
};
