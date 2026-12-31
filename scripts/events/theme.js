// theme event | Developer: Ry Samir
module.exports = {
  config: { name: "theme", author: "Ry Samir", credits: "Ry Samir", eventType: ["log:thread-color"], version: "1.0.0" },
  onEvent: async (ctx) => { return ctx.message.send("🎨 Group theme change hoise!"); },
  run: async (ctx) => { return ctx.message.send("🎨 Group theme change hoise!"); }
};
