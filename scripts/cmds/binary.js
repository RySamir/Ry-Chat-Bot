// binary.js | Developer: Ry Samir
module.exports = {
  config: { name: "binary", aliases: ["bin"], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 0, category: "tool", guide: { en: "{pn}" } },
  onStart: async (ctx) => { const s=ctx.args.join(" ");return ctx.message.reply(s?"💻 "+[...s].map(c=>c.charCodeAt(0).toString(2).padStart(8,"0")).join(" "):"Use: ¢binary hi"); },
  run: async (ctx) => { const s=ctx.args.join(" ");return ctx.message.reply(s?"💻 "+[...s].map(c=>c.charCodeAt(0).toString(2).padStart(8,"0")).join(" "):"Use: ¢binary hi"); }
};
