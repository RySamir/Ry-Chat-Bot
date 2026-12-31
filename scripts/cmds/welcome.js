// welcome.js | Developer: Ry Samir
module.exports = {
  config: { name: "welcome", aliases: ["setwelcome"], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 1, category: "admin", guide: { en: "{pn}" } },
  onStart: async (ctx) => { const store=ctx.store||require("../../lib/store");const th=store.thread(ctx.event.threadID);
    if(ctx.args[0]==="off"){th.events=th.events||{};th.events.welcome=false;store.save();return ctx.message.reply("👋 Welcome event OFF");}
    if(ctx.args[0]==="on"){th.events=th.events||{};th.events.welcome=true;store.save();return ctx.message.reply("👋 Welcome event ON ✅");}
    const msg=ctx.args.join(" ");
    if(msg){th.welcomeMsg=msg;store.save();return ctx.message.reply("✅ Welcome message set hoise.");}
    return ctx.message.reply("Use: ¢welcome <message> | ¢welcome on/off"); },
  run: async (ctx) => { const store=ctx.store||require("../../lib/store");const th=store.thread(ctx.event.threadID);
    if(ctx.args[0]==="off"){th.events=th.events||{};th.events.welcome=false;store.save();return ctx.message.reply("👋 Welcome event OFF");}
    if(ctx.args[0]==="on"){th.events=th.events||{};th.events.welcome=true;store.save();return ctx.message.reply("👋 Welcome event ON ✅");}
    const msg=ctx.args.join(" ");
    if(msg){th.welcomeMsg=msg;store.save();return ctx.message.reply("✅ Welcome message set hoise.");}
    return ctx.message.reply("Use: ¢welcome <message> | ¢welcome on/off"); }
};
