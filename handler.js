"use strict";
// Ry Chat Bot - Author: Ry Samir
const fs = require("fs");
const path = require("path");

function loadCommands(dir) {
  const commands = new Map();
  for (const file of fs.readdirSync(dir).filter(f => f.endsWith(".js")).sort()) {
    const cmd = require(path.join(dir, file));
    if (cmd && cmd.name) commands.set(cmd.name, cmd);
  }
  return commands;
}

function createHandler({ config, commands, send, startedAt }) {
  const lastCmd = new Map();   // senderID -> time
  const lastBaby = new Map();  // senderID -> time
  const isAdmin = id => config.adminIDs.includes(String(id));

  return async function handle(event) {
    if (!event || event.type !== "message" || !event.body) return;
    const body = String(event.body).trim();
    const lower = body.toLowerCase();
    const senderID = String(event.senderID || "");
    const now = Date.now();

    // baby / bot chat: answers everyone, plain reply, 6s cooldown
    if (["baby", "bby", "bot", "janu", "sona"].includes(lower)) {
      if (now - (lastBaby.get(senderID) || 0) < 6000) return;
      lastBaby.set(senderID, now);
      return commands.get("baby").run({ event, args: [], config, commands, startedAt, send });
    }

    const hasPrefix = body.startsWith(config.prefix);
    const text = hasPrefix ? body.slice(config.prefix.length).trim() : body;
    const [rawName, ...args] = text.split(/\s+/);
    const name = (rawName || "").toLowerCase();
    const cmd = commands.get(name);
    if (!cmd || name === "baby") return;

    // Without prefix: admin/owner only. Others must use the prefix.
    if (!hasPrefix && !isAdmin(senderID)) return;

    const cooldown = isAdmin(senderID) ? 1000 : 5000;
    if (now - (lastCmd.get(senderID) || 0) < cooldown) return;
    lastCmd.set(senderID, now);
    return cmd.run({ event, args, config, commands, startedAt, send });
  };
}

module.exports = { loadCommands, createHandler };
