// updatecheck.js | Developer: Ry Samir
module.exports = {
  config: { name: "updatecheck", aliases: ["checkupdate"], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 1, category: "admin", guide: { en: "{pn}" } },
  onStart: async (ctx) => { try{const r=await fetch("https://raw.githubusercontent.com/Samir311-c/Ry-Chat-Bot/main/version.json",{signal:AbortSignal.timeout(8000)});const j=await r.json();return ctx.message.reply("🔄 Latest version: v"+j.version+" | Owner: Ry Samir");}catch(e){return ctx.message.reply("❌ Update check fail.");} },
  run: async (ctx) => { try{const r=await fetch("https://raw.githubusercontent.com/Samir311-c/Ry-Chat-Bot/main/version.json",{signal:AbortSignal.timeout(8000)});const j=await r.json();return ctx.message.reply("🔄 Latest version: v"+j.version+" | Owner: Ry Samir");}catch(e){return ctx.message.reply("❌ Update check fail.");} }
};
