// ytsearch.js | Developer: Ry Samir
module.exports = {
  config: { name: "ytsearch", aliases: ["youtube", "yt"], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 0, category: "tool", guide: { en: "{pn}" } },
  onStart: async (ctx) => { const q=ctx.args.join(" ");return ctx.message.reply("▶️ YouTube: https://www.youtube.com/results?search_query="+encodeURIComponent(q||"Ry Samir")); },
  run: async (ctx) => { const q=ctx.args.join(" ");return ctx.message.reply("▶️ YouTube: https://www.youtube.com/results?search_query="+encodeURIComponent(q||"Ry Samir")); }
};
