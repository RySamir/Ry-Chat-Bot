// base64.js | Developer: Ry Samir
module.exports = {
  config: { name: "base64", aliases: ["b64"], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 0, category: "tool", guide: { en: "{pn}" } },
  onStart: async (ctx) => { const s=ctx.args.join(" ");return ctx.message.reply(s?"🔤 "+Buffer.from(s).toString("base64"):"Use: ¢base64 hello"); },
  run: async (ctx) => { const s=ctx.args.join(" ");return ctx.message.reply(s?"🔤 "+Buffer.from(s).toString("base64"):"Use: ¢base64 hello"); }
};
