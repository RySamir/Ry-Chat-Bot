// members.js | Developer: Ry Samir
module.exports = {
  config: { name: "members", aliases: [], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 0, category: "group", guide: { en: "{pn}" } },
  onStart: async (ctx) => { try{const info=await new Promise((res,rej)=>ctx.api.getThreadInfo(ctx.event.threadID,(e,i)=>e?rej(e):res(i)));return ctx.message.reply("👥 Members: "+(info.participantIDs||[]).length+" jon");}catch(e){return ctx.message.reply("❌ Member list pawa gelo na.");} },
  run: async (ctx) => { try{const info=await new Promise((res,rej)=>ctx.api.getThreadInfo(ctx.event.threadID,(e,i)=>e?rej(e):res(i)));return ctx.message.reply("👥 Members: "+(info.participantIDs||[]).length+" jon");}catch(e){return ctx.message.reply("❌ Member list pawa gelo na.");} }
};
