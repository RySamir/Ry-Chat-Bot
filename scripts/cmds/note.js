// note.js | Developer: Ry Samir
module.exports = {
  config: { name: "note", aliases: [], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 0, category: "tool", guide: { en: "{pn}" } },
  onStart: async (ctx) => { const u=ctx.store.user(ctx.event.senderID);u.notes=u.notes||[];const s=ctx.args.join(" ");if(!s)return ctx.message.reply("📝 Notes:\n"+(u.notes.map((n,i)=>(i+1)+". "+n).join("\n")||"khali"));u.notes.push(s);ctx.store.save();return ctx.message.reply("📝 Note save holo ("+u.notes.length+")"); },
  run: async (ctx) => { const u=ctx.store.user(ctx.event.senderID);u.notes=u.notes||[];const s=ctx.args.join(" ");if(!s)return ctx.message.reply("📝 Notes:\n"+(u.notes.map((n,i)=>(i+1)+". "+n).join("\n")||"khali"));u.notes.push(s);ctx.store.save();return ctx.message.reply("📝 Note save holo ("+u.notes.length+")"); }
};
