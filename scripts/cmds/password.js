// password.js | Developer: Ry Samir
module.exports = {
  config: { name: "password", aliases: ["passgen"], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 0, category: "tool", guide: { en: "{pn}" } },
  onStart: async (ctx) => { const c="ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789@#$";let p="";for(let i=0;i<14;i++)p+=c[Math.floor(Math.random()*c.length)];return ctx.message.reply("🔐 Strong password:\n"+p); },
  run: async (ctx) => { const c="ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789@#$";let p="";for(let i=0;i<14;i++)p+=c[Math.floor(Math.random()*c.length)];return ctx.message.reply("🔐 Strong password:\n"+p); }
};
