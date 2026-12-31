"use strict";
// Ry Chat Bot - Author: Ry Samir
const EFFECTS = [
  "love", "gift_wrap", "celebration", "fire", "halloween",
  "nom_nom_dash", "new_years", "valentines_day", "anti_valentines",
  "avatar_love", "avatar_anger", "avatar_laugh", "avatar_cry"
];
module.exports = {
  name: "effect", category: "fun", description: "Send text with a Messenger effect",
  effects: EFFECTS,
  async run({ event, args, send }) {
    const name = (args[0] || "").toLowerCase();
    if (!name || name === "list") return send("Effects:\n" + EFFECTS.join("\n"), event.threadID);
    if (!EFFECTS.includes(name)) return send("Unknown effect. Use: .effect list", event.threadID);
    const text = args.slice(1).join(" ") || name;
    try { return await send({ body: text, textEffect: name }, event.threadID); }
    catch (e) { return send(text, event.threadID); }
  }
};
