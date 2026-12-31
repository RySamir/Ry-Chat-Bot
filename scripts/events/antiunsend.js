// antiunsend event | Developer: Ry Samir
module.exports = {
  config: { name: "antiunsend", author: "Ry Samir", credits: "Ry Samir", eventType: ["message_unsend"], version: "1.0.0" },
  onEvent: async (ctx) => { 
    if(!ctx.store.thread(ctx.event.threadID).antiunsend) return false;
    const old=ctx.cache&&ctx.cache.get(ctx.event.messageID);
    if(old&&old.body) return ctx.message.send("🕵️ Unsend kora message:\n"+old.body);
    return false; },
  run: async (ctx) => { 
    if(!ctx.store.thread(ctx.event.threadID).antiunsend) return false;
    const old=ctx.cache&&ctx.cache.get(ctx.event.messageID);
    if(old&&old.body) return ctx.message.send("🕵️ Unsend kora message:\n"+old.body);
    return false; }
};
