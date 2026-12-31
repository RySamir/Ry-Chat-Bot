// time.js | Developer: Ry Samir

// Messenger effect helper | Ry Samir
const EFFECTS = ["LOVE", "FIRE", "CELEBRATION", "GIFT_WRAP"];
function effectReply(api, event, message, text, cb) {
  const effect = EFFECTS[Math.floor(Math.random() * EFFECTS.length)];
  return new Promise(resolve => {
    let done = false;
    const finish = info => { if (!done) { done = true; clearTimeout(timer); resolve(info); } };
    const timer = setTimeout(() => {
      try { const r = message.reply(text, cb); if (r && r.then) r.then(finish, () => finish(null)); else finish(r); }
      catch (e) { finish(null); }
    }, 15000);
    try {
      const r = api.sendMessage({ body: text, effect }, event.threadID, (err, info) => {
        if (err) {
          try { const r2 = message.reply(text, cb); if (r2 && r2.then) r2.then(finish, () => finish(null)); else finish(r2); }
          catch (e) { finish(null); }
        } else {
          if (cb) cb(null, info);
          finish(info);
        }
      });
      if (r && typeof r.then === "function") r.then(info => { if (cb && info) cb(null, info); finish(info); }, () => {});
    } catch (e) {
      try { const r2 = message.reply(text, cb); if (r2 && r2.then) r2.then(finish, () => finish(null)); else finish(r2); }
      catch (e2) { finish(null); }
    }
  });
}
module.exports = {
  config: { name: "time", aliases: ["bdtime", "date"], version: "1.1.0", author: "Ry Samir", credits: "Ry Samir", role: 0, category: "info", guide: { en: "{pn}" } },
  onStart: async (ctx) => { const t=new Date().toLocaleString("en-GB",{timeZone:"Asia/Dhaka",dateStyle:"full",timeStyle:"medium"});
    return effectReply(ctx.api, ctx.event, ctx.message, "🇧🇩 Bangladesh time:\n"+t); },
  run: async (ctx) => { const t=new Date().toLocaleString("en-GB",{timeZone:"Asia/Dhaka",dateStyle:"full",timeStyle:"medium"});
    return effectReply(ctx.api, ctx.event, ctx.message, "🇧🇩 Bangladesh time:\n"+t); }
};
