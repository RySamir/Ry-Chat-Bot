"use strict";
// Ry Chat Bot - Author: Ry Samir
module.exports = {
  name: "uptime", category: "system", description: "Show bot uptime",
  run({ event, startedAt, send }) {
    const s = Math.floor((Date.now() - startedAt) / 1000);
    const t = `${Math.floor(s / 3600)}h ${Math.floor(s % 3600 / 60)}m ${s % 60}s`;
    return send(`⏱️ Uptime: ${t}`, event.threadID);
  }
};
