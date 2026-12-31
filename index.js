"use strict";
// Ry Chat Bot - Author: Ry Samir
// Lite Messenger bot using ry-fca0.1 from npm.
const fs = require("fs");
const path = require("path");
const login = require("ry-fca0.1");
const config = require("./config.json");
const { loadCommands, createHandler } = require("./handler");

const startedAt = Date.now();
const accountFile = path.join(__dirname, "account.txt");

let appState = null;
try {
  const raw = fs.readFileSync(accountFile, "utf8").trim();
  if (raw) appState = JSON.parse(raw);
} catch (e) { /* missing file handled below */ }

if (!Array.isArray(appState) || appState.length === 0) {
  console.log("No appState found in account.txt");
  console.log("Put your bot account appState JSON in account.txt on your HOSTING only.");
  console.log("Never commit account.txt to GitHub and never share it in chat.");
  process.exit(1);
}

login({ appState }, (err, api) => {
  if (err) {
    console.error("Login failed:", err && err.message ? err.message : err);
    console.error("The cookie may be expired. Put a fresh appState in hosting only.");
    process.exit(1);
  }

  if (api.setOptions) {
    api.setOptions({
      selfListen: false,
      listenEvents: true,
      online: false,
      updatePresence: false,
      autoMarkRead: false,
      autoMarkDelivery: false,
      listenTyping: false,
      autoReconnect: true
    });
  }
  if (api.sessionGuard) api.sessionGuard(accountFile);

  // Send queue with a small gap between messages (anti-ban basics).
  let queue = Promise.resolve();
  const send = (msg, threadID) => {
    queue = queue.then(async () => {
      await api.sendMessage(msg, threadID);
      await new Promise(r => setTimeout(r, 1200 + Math.random() * 800));
    }).catch(e => console.error("sendMessage error:", e && e.message ? e.message : e));
    return queue;
  };

  const commands = loadCommands(path.join(__dirname, "commands"));
  const handle = createHandler({ config, commands, send, startedAt });

  console.log(`${config.botName} logged in. Prefix: ${config.prefix} | Commands: ${commands.size}`);
  api.listenMqtt((listenErr, event) => {
    if (listenErr) return console.error("listen error:", listenErr && listenErr.message ? listenErr.message : listenErr);
    handle(event).catch(e => console.error("handler error:", e && e.message ? e.message : e));
  });
});
