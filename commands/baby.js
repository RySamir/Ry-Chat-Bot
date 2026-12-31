"use strict";
// Ry Chat Bot - Author: Ry Samir
// Plain reply text only: no name/tag, no frame, no footer.
const REPLIES = [
  "bolo, shunchi",
  "ha bolo",
  "ki hoise bolo",
  "ami achi, bolo",
  "bolo janu",
  "hmm bolo, ki lagbe"
];
module.exports = {
  name: "baby", category: "chat", description: "Chat with the bot (baby / bot)",
  replies: REPLIES,
  run({ event, send }) {
    const text = REPLIES[Math.floor(Math.random() * REPLIES.length)];
    return send({ body: text, textEffect: "love" }, event.threadID);
  }
};
