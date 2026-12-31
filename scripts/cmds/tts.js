// tts.js | Developer: Ry Samir
module.exports = {
  config: { name: "tts", aliases: ["voice", "speak"], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 0, category: "tool", guide: { en: "{pn}" } },
  onStart: async (ctx) => { const s=ctx.args.join(" ");if(!s)return ctx.message.reply("Use: ¢tts hello");return ctx.message.reply("🔊 Voice: https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=bn&q="+encodeURIComponent(s.slice(0,180))); },
  run: async (ctx) => { const s=ctx.args.join(" ");if(!s)return ctx.message.reply("Use: ¢tts hello");return ctx.message.reply("🔊 Voice: https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=bn&q="+encodeURIComponent(s.slice(0,180))); }
};
