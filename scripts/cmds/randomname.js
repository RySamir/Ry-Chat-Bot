// randomname.js | Developer: Ry Samir
module.exports = {
  config: { name: "randomname", aliases: ["namegen"], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 0, category: "fun", guide: { en: "{pn}" } },
  onStart: async (ctx) => { const pick=a=>a[Math.floor(Math.random()*a.length)];return ctx.message.reply("✨ Name: "+pick(["Ry","Shadow","Dark","King","Pro"])+" "+pick(["Samir","Hunter","Boss","Star","Legend"])); },
  run: async (ctx) => { const pick=a=>a[Math.floor(Math.random()*a.length)];return ctx.message.reply("✨ Name: "+pick(["Ry","Shadow","Dark","King","Pro"])+" "+pick(["Samir","Hunter","Boss","Star","Legend"])); }
};
