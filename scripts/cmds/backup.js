// backup.js | Developer: Ry Samir
module.exports = {
  config: { name: "backup", aliases: [], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 1, category: "admin", guide: { en: "{pn}" } },
  onStart: async (ctx) => { const d=ctx.store.data;return ctx.message.reply("💾 Backup ready\nUsers: "+Object.keys(d.users).length+" | Groups: "+Object.keys(d.threads).length+"\nData file: data/store.json (hosting-e safe rakho)"); },
  run: async (ctx) => { const d=ctx.store.data;return ctx.message.reply("💾 Backup ready\nUsers: "+Object.keys(d.users).length+" | Groups: "+Object.keys(d.threads).length+"\nData file: data/store.json (hosting-e safe rakho)"); }
};
