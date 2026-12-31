"use strict";
// Ry Chat Bot - Author: Ry Samir
module.exports = {
  name: "ping", category: "system", description: "Check bot response",
  run({ event, send }) { return send("pong 🏓", event.threadID); }
};
