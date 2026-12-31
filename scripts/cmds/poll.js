// poll.js | Developer: Ry Samir
module.exports = {
  config: { name: "poll", aliases: ["vote"], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 0, category: "group", guide: { en: "{pn}" } },
  onStart: async (ctx) => { const seg=(ctx.args||[]).join(" ").split("|").map(x=>x.trim()).filter(Boolean);
    if(seg.length<3)return ctx.message.reply("Use: ¢poll Question | Option1 | Option2");
    try{await ctx.api.createPoll(seg[0],ctx.event.threadID,seg.slice(1).map(t=>({text:t})));return ctx.message.reply("📊 Poll banano hoise!");}
    catch(e){return ctx.message.reply("📊 "+seg[0]+"\n"+seg.slice(1).map((o,i)=>(i+1)+". "+o).join("\n"));} },
  run: async (ctx) => { const seg=(ctx.args||[]).join(" ").split("|").map(x=>x.trim()).filter(Boolean);
    if(seg.length<3)return ctx.message.reply("Use: ¢poll Question | Option1 | Option2");
    try{await ctx.api.createPoll(seg[0],ctx.event.threadID,seg.slice(1).map(t=>({text:t})));return ctx.message.reply("📊 Poll banano hoise!");}
    catch(e){return ctx.message.reply("📊 "+seg[0]+"\n"+seg.slice(1).map((o,i)=>(i+1)+". "+o).join("\n"));} }
};
