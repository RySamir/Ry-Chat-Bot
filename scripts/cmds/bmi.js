// bmi.js | Developer: Ry Samir
module.exports = {
  config: { name: "bmi", aliases: [], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 0, category: "tool", guide: { en: "{pn}" } },
  onStart: async (ctx) => { const w=parseFloat(ctx.args[0]),h=parseFloat(ctx.args[1]);if(!w||!h)return ctx.message.reply("Use: ¢bmi 60 1.70 (kg, meter)");const b=(w/(h*h)).toFixed(1);return ctx.message.reply("⚖️ BMI: "+b); },
  run: async (ctx) => { const w=parseFloat(ctx.args[0]),h=parseFloat(ctx.args[1]);if(!w||!h)return ctx.message.reply("Use: ¢bmi 60 1.70 (kg, meter)");const b=(w/(h*h)).toFixed(1);return ctx.message.reply("⚖️ BMI: "+b); }
};
