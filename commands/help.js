"use strict";
// Ry Chat Bot - Author: Ry Samir
module.exports = {
  name: "help", category: "system", description: "Show all commands",
  run({ event, config, commands, send }) {
    const byCat = {};
    for (const c of commands.values()) (byCat[c.category] ||= []).push(c);
    let msg = `🤖 ${config.botName}\nPrefix: ${config.prefix}\n`;
    for (const [cat, list] of Object.entries(byCat)) {
      msg += `\n📂 ${cat.toUpperCase()}\n`;
      for (const c of list) msg += `${config.prefix}${c.name} - ${c.description}\n`;
    }
    msg += `\nTotal commands: ${commands.size}`;
    return send(msg, event.threadID);
  }
};
