// nickname event | Developer: Ry Samir
module.exports = {
  config: { name: "nickname", author: "Ry Samir", credits: "Ry Samir", eventType: ["log:user-nickname"], version: "1.0.0" },
  onEvent: async (ctx) => { 
    const d=ctx.event.logMessageData||{};
    return ctx.message.send("🏷️ Nickname change: "+(d.nickname||d.newNickname||"")); },
  run: async (ctx) => { 
    const d=ctx.event.logMessageData||{};
    return ctx.message.send("🏷️ Nickname change: "+(d.nickname||d.newNickname||"")); }
};
