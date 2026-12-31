// sad.js | Developer: Ry Samir
module.exports = {
  config: { name: "sad", aliases: [], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 0, category: "fun", guide: { en: "{pn}" } },
  onStart: async (ctx) => { const pick=a=>a[Math.floor(Math.random()*a.length)];return ctx.message.reply(pick(["🥺 Mon kharap koro na, ami achi to.","💙 Kosto peyo na janu, sob thik hoye jabe."])); },
  run: async (ctx) => { const pick=a=>a[Math.floor(Math.random()*a.length)];return ctx.message.reply(pick(["🥺 Mon kharap koro na, ami achi to.","💙 Kosto peyo na janu, sob thik hoye jabe."])); }
};
