// poem.js | Developer: Ry Samir
module.exports = {
  config: { name: "poem", aliases: ["kobita"], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 0, category: "fun", guide: { en: "{pn}" } },
  onStart: async (ctx) => { const pick=a=>a[Math.floor(Math.random()*a.length)];return ctx.message.reply("📜 "+pick(["Nodir pare boshe achi, mone tomar chobi, hawa bole valobasho, ami boli sobi.","Akash jure tara jole, mon jure tumi, valobashar ei golpo ta shesh hobe na konodin."])); },
  run: async (ctx) => { const pick=a=>a[Math.floor(Math.random()*a.length)];return ctx.message.reply("📜 "+pick(["Nodir pare boshe achi, mone tomar chobi, hawa bole valobasho, ami boli sobi.","Akash jure tara jole, mon jure tumi, valobashar ei golpo ta shesh hobe na konodin."])); }
};
