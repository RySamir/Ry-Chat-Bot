// menu.js | Developer: Ry Samir
module.exports = {
  config: { name: "menu", aliases: ["rymenu", "commands"], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 0, category: "info", guide: { en: "{pn}" } },
  onStart: async (ctx) => { if(ctx.args&&ctx.args[0]){const c=ctx.commands&&ctx.commands.get(String(ctx.args[0]).toLowerCase());
      if(c)return ctx.message.reply("📌 ¢"+c.config.name+"\nCategory: "+c.config.category+"\nAuthor: Ry Samir\nUse: "+((c.config.guide&&c.config.guide.en)||"¢"+c.config.name).replace("{pn}","¢"+c.config.name));
      return ctx.message.reply("❌ Ei command nai. ¢menu likho.");}
    const names=[...new Set([...(ctx.commands||new Map()).values()].map(c=>c.config.name))].sort();
    const list=names.length?names.map((n,i)=>(i+1)+". ¢"+n).join("\n"):"¢ping\n¢uptime\n¢system";
    return ctx.message.reply("👑 RY MESSENGER BOT\nDeveloper: Ry Samir\nPrefix: ¢ (prefix charao cholbe)\n\n"+list); },
  run: async (ctx) => { if(ctx.args&&ctx.args[0]){const c=ctx.commands&&ctx.commands.get(String(ctx.args[0]).toLowerCase());
      if(c)return ctx.message.reply("📌 ¢"+c.config.name+"\nCategory: "+c.config.category+"\nAuthor: Ry Samir\nUse: "+((c.config.guide&&c.config.guide.en)||"¢"+c.config.name).replace("{pn}","¢"+c.config.name));
      return ctx.message.reply("❌ Ei command nai. ¢menu likho.");}
    const names=[...new Set([...(ctx.commands||new Map()).values()].map(c=>c.config.name))].sort();
    const list=names.length?names.map((n,i)=>(i+1)+". ¢"+n).join("\n"):"¢ping\n¢uptime\n¢system";
    return ctx.message.reply("👑 RY MESSENGER BOT\nDeveloper: Ry Samir\nPrefix: ¢ (prefix charao cholbe)\n\n"+list); }
};
