// profile.js | Developer: Ry Samir
module.exports = {
  config: { name: "profile", aliases: ["fbprofile"], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 0, category: "info", guide: { en: "{pn}" } },
  onStart: async (ctx) => { const id=String((ctx.event.mentions&&Object.keys(ctx.event.mentions)[0])||ctx.args[0]||ctx.event.senderID);return ctx.message.reply("👤 Profile: https://facebook.com/profile.php?id="+id+"\n🖼️ Pic: https://graph.facebook.com/"+id+"/picture?type=large"); },
  run: async (ctx) => { const id=String((ctx.event.mentions&&Object.keys(ctx.event.mentions)[0])||ctx.args[0]||ctx.event.senderID);return ctx.message.reply("👤 Profile: https://facebook.com/profile.php?id="+id+"\n🖼️ Pic: https://graph.facebook.com/"+id+"/picture?type=large"); }
};
