// qr.js | Developer: Ry Samir
module.exports = {
  config: { name: "qr", aliases: [], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 0, category: "tool", guide: { en: "{pn}" } },
  onStart: async (ctx) => { const s=ctx.args.join(" ");if(!s)return ctx.message.reply("Use: ¢qr hello");return ctx.message.reply("🔳 QR: https://api.qrserver.com/v1/create-qr-code/?size=300x300&data="+encodeURIComponent(s)); },
  run: async (ctx) => { const s=ctx.args.join(" ");if(!s)return ctx.message.reply("Use: ¢qr hello");return ctx.message.reply("🔳 QR: https://api.qrserver.com/v1/create-qr-code/?size=300x300&data="+encodeURIComponent(s)); }
};
