// dare.js | Developer: Ry Samir
module.exports = {
  config: { name: "dare", aliases: [], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 0, category: "fun", guide: { en: "{pn}" } },
  onStart: async (ctx) => { const pick=a=>a[Math.floor(Math.random()*a.length)];return ctx.message.reply("😈 Dare: "+pick(["Group-e nijer ekta funny chobi dao","¢baby likhe screenshot dao","1 minute ulta kotha bolo"])); },
  run: async (ctx) => { const pick=a=>a[Math.floor(Math.random()*a.length)];return ctx.message.reply("😈 Dare: "+pick(["Group-e nijer ekta funny chobi dao","¢baby likhe screenshot dao","1 minute ulta kotha bolo"])); }
};
