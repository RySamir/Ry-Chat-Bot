// autohi event | Developer: Ry Samir
module.exports = {
  config: { name: "autohi", author: "Ry Samir", credits: "Ry Samir", eventType: ["message"], version: "1.0.0" },
  onEvent: async (ctx) => { 
    if(ctx.store.thread(ctx.event.threadID).autohi===false) return false;
    const b=String(ctx.event.body||"").trim().toLowerCase();
    if(["hi","hello","hey","assalamu alaikum","salam"].includes(b))
      return ctx.message.reply("👋 Hello! ¢menu likhle sob command paba. Owner: Ry Samir 👑");
    return false; },
  run: async (ctx) => { 
    if(ctx.store.thread(ctx.event.threadID).autohi===false) return false;
    const b=String(ctx.event.body||"").trim().toLowerCase();
    if(["hi","hello","hey","assalamu alaikum","salam"].includes(b))
      return ctx.message.reply("👋 Hello! ¢menu likhle sob command paba. Owner: Ry Samir 👑");
    return false; }
};
