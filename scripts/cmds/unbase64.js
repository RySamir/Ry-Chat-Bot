// unbase64.js | Developer: Ry Samir
module.exports = {
  config: { name: "unbase64", aliases: ["unb64"], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 0, category: "tool", guide: { en: "{pn}" } },
  onStart: async (ctx) => { const s=ctx.args.join(" ");try{return ctx.message.reply("🔤 "+Buffer.from(s,"base64").toString());}catch(e){return ctx.message.reply("❌ Vul base64");} },
  run: async (ctx) => { const s=ctx.args.join(" ");try{return ctx.message.reply("🔤 "+Buffer.from(s,"base64").toString());}catch(e){return ctx.message.reply("❌ Vul base64");} }
};
