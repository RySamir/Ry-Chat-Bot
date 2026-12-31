// threadicon event | Developer: Ry Samir
module.exports = {
  config: { name: "threadicon", author: "Ry Samir", credits: "Ry Samir", eventType: ["log:thread-icon"], version: "1.0.0" },
  onEvent: async (ctx) => { 
    const e=ctx.event.logMessageData&&(ctx.event.logMessageData.thread_icon||ctx.event.logMessageData.emoji);
    return ctx.message.send("😀 Group emoji change: "+(e||"")); },
  run: async (ctx) => { 
    const e=ctx.event.logMessageData&&(ctx.event.logMessageData.thread_icon||ctx.event.logMessageData.emoji);
    return ctx.message.send("😀 Group emoji change: "+(e||"")); }
};
