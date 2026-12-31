// avatar.js | Developer: Ry Samir
module.exports = {
  config: { name: "avatar", aliases: ["dp"], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 0, category: "info", guide: { en: "{pn}" } },
  onStart: async (ctx) => { let id=ctx.event.senderID; const m=ctx.event.mentions&&Object.keys(ctx.event.mentions)[0]; if(m)id=m;
    return ctx.message.reply("🖼️ Avatar: https://graph.facebook.com/"+id+"/picture?width=720&height=720"); },
  run: async (ctx) => { let id=ctx.event.senderID; const m=ctx.event.mentions&&Object.keys(ctx.event.mentions)[0]; if(m)id=m;
    return ctx.message.reply("🖼️ Avatar: https://graph.facebook.com/"+id+"/picture?width=720&height=720"); }
};
