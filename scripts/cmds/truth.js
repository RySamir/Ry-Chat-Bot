// truth.js | Developer: Ry Samir
module.exports = {
  config: { name: "truth", aliases: [], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 0, category: "fun", guide: { en: "{pn}" } },
  onStart: async (ctx) => { const pick=a=>a[Math.floor(Math.random()*a.length)];return ctx.message.reply("🤫 Truth: "+pick(["Tomar crush ke?","Last kake mithya bolso?","Phone-e sobcheye beshi kar sathe chat koro?"])); },
  run: async (ctx) => { const pick=a=>a[Math.floor(Math.random()*a.length)];return ctx.message.reply("🤫 Truth: "+pick(["Tomar crush ke?","Last kake mithya bolso?","Phone-e sobcheye beshi kar sathe chat koro?"])); }
};
