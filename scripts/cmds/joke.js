// joke.js | Developer: Ry Samir
module.exports = {
  config: { name: "joke", aliases: ["funny"], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 0, category: "fun", guide: { en: "{pn}" } },
  onStart: async (ctx) => { const a=["Teacher: Homework koi? Student: Sir, homework-o chuti nise!","WiFi nai mane basay shanti nai!","Exam er age sobai bole pori nai, result er por sobai first!"];
    return ctx.message.reply("😂 "+a[Math.floor(Math.random()*a.length)]); },
  run: async (ctx) => { const a=["Teacher: Homework koi? Student: Sir, homework-o chuti nise!","WiFi nai mane basay shanti nai!","Exam er age sobai bole pori nai, result er por sobai first!"];
    return ctx.message.reply("😂 "+a[Math.floor(Math.random()*a.length)]); }
};
