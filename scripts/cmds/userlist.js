// userlist.js | Developer: Ry Samir
module.exports = {
  config: { name: "userlist", aliases: ["users"], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 1, category: "admin", guide: { en: "{pn}" } },
  onStart: async (ctx) => { return ctx.message.reply("👤 Total user data: "+Object.keys(ctx.store.data.users).length); },
  run: async (ctx) => { return ctx.message.reply("👤 Total user data: "+Object.keys(ctx.store.data.users).length); }
};
