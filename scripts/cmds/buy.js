// buy.js | Developer: Ry Samir
module.exports = {
  config: { name: "buy", aliases: [], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 0, category: "economy", guide: { en: "{pn}" } },
  onStart: async (ctx) => { const items={1:["VIP Badge",500],2:["Golden Frame",1000],3:["King Title",5000]};const it=items[ctx.args[0]];if(!it)return ctx.message.reply("Use: ¢buy 1/2/3");const u=ctx.store.user(ctx.event.senderID);if(u.coins<it[1])return ctx.message.reply("❌ Coin kom. Lagbe "+it[1]);u.coins-=it[1];u.inventory=u.inventory||[];u.inventory.push(it[0]);ctx.store.save();return ctx.message.reply("✅ Kine fella: "+it[0]+" | Balance: "+u.coins); },
  run: async (ctx) => { const items={1:["VIP Badge",500],2:["Golden Frame",1000],3:["King Title",5000]};const it=items[ctx.args[0]];if(!it)return ctx.message.reply("Use: ¢buy 1/2/3");const u=ctx.store.user(ctx.event.senderID);if(u.coins<it[1])return ctx.message.reply("❌ Coin kom. Lagbe "+it[1]);u.coins-=it[1];u.inventory=u.inventory||[];u.inventory.push(it[0]);ctx.store.save();return ctx.message.reply("✅ Kine fella: "+it[0]+" | Balance: "+u.coins); }
};
