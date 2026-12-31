// adminchange event | Developer: Ry Samir
module.exports = {
  config: { name: "adminchange", author: "Ry Samir", credits: "Ry Samir", eventType: ["log:thread-admins", "log:admin"], version: "1.0.0" },
  onEvent: async (ctx) => { return ctx.message.send("🛡️ Group admin change hoise!"); },
  run: async (ctx) => { return ctx.message.send("🛡️ Group admin change hoise!"); }
};
