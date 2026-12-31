// freefire.js | Developer: Ry Samir
module.exports = {
  config: { name: "freefire", aliases: ["ff"], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 0, category: "game", guide: { en: "{pn}" } },
  onStart: async (ctx) => { const tips=["Headshot er jonno sensitivity baraw, drag up koro.","Zone er edge diye ghuro, majhkhane jeyo na.","Booyah! Ry Samir style-e khelo 👑","M1887 close range, AWM long range best."];
    return ctx.message.reply("🔥 FREE FIRE\n"+tips[Math.floor(Math.random()*tips.length)]); },
  run: async (ctx) => { const tips=["Headshot er jonno sensitivity baraw, drag up koro.","Zone er edge diye ghuro, majhkhane jeyo na.","Booyah! Ry Samir style-e khelo 👑","M1887 close range, AWM long range best."];
    return ctx.message.reply("🔥 FREE FIRE\n"+tips[Math.floor(Math.random()*tips.length)]); }
};
