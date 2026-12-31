// rename event | Developer: Ry Samir
module.exports = {
  config: { name: "rename", author: "Ry Samir", credits: "Ry Samir", eventType: ["log:thread-name"], version: "1.0.0" },
  onEvent: async (ctx) => { 
    const n=ctx.event.logMessageData&&(ctx.event.logMessageData.name||ctx.event.logMessageData.threadName);
    return ctx.message.send("✏️ Group name change: "+(n||"notun name")); },
  run: async (ctx) => { 
    const n=ctx.event.logMessageData&&(ctx.event.logMessageData.name||ctx.event.logMessageData.threadName);
    return ctx.message.send("✏️ Group name change: "+(n||"notun name")); }
};
