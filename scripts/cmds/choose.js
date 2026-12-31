// choose.js | Developer: Ry Samir
module.exports = {
  config: { name: "choose", aliases: ["pick"], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 0, category: "fun", guide: { en: "{pn}" } },
  onStart: async (ctx) => { const o=(ctx.args||[]).join(" ").split("|").map(x=>x.trim()).filter(Boolean);
    if(o.length<2) return ctx.message.reply("Use: ¢choose cha | coffee");
    return ctx.message.reply("🎯 "+o[Math.floor(Math.random()*o.length)]); },
  run: async (ctx) => { const o=(ctx.args||[]).join(" ").split("|").map(x=>x.trim()).filter(Boolean);
    if(o.length<2) return ctx.message.reply("Use: ¢choose cha | coffee");
    return ctx.message.reply("🎯 "+o[Math.floor(Math.random()*o.length)]); }
};
