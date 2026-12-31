"use strict";
// Mock test, no Facebook login. Run: npm test
const assert = require("assert");
const path = require("path");
const config = require("./config.json");
const { loadCommands, createHandler } = require("./handler");

(async () => {
  const commands = loadCommands(path.join(__dirname, "commands"));
  assert.strictEqual(commands.size, 5, "5 commands");
  assert.strictEqual(commands.get("effect").effects.length, 13, "13 effects");

  const sent = [];
  const send = async (msg, threadID) => { sent.push({ msg, threadID }); };
  const handle = createHandler({ config, commands, send, startedAt: Date.now() });
  const ev = (body, senderID) => ({ type: "message", body, senderID, threadID: "t1" });

  await handle(ev(".ping", "999"));            // prefix, anyone
  assert.strictEqual(sent.length, 1);
  await handle(ev("ping", "888"));             // no prefix, non-admin: refused
  assert.strictEqual(sent.length, 1, "no-prefix non-admin refused");
  await handle(ev("ping", config.ownerID));    // no prefix, owner: allowed
  assert.strictEqual(sent.length, 2, "no-prefix owner allowed");

  await handle(ev("baby", "777"));             // baby answers everyone
  assert.strictEqual(sent.length, 3);
  const babyMsg = sent[2].msg;
  assert.strictEqual(babyMsg.textEffect, "love");
  assert.ok(!/Ry Samir|@/.test(babyMsg.body), "baby reply plain, no footer/tag");

  await handle(ev(".effect avatar_love hi", "666"));
  assert.deepStrictEqual(sent[3].msg, { body: "hi", textEffect: "avatar_love" });
  await handle(ev(".effect wrong hi", "555"));
  assert.ok(String(sent[4].msg).includes("Unknown effect"));

  await handle(ev(".help", "444"));
  assert.ok(String(sent[5].msg).includes("Total commands: 5"));

  console.log("All mock tests passed: prefix gate, baby plain reply, 13 effects, help count.");
})().catch(e => { console.error(e); process.exit(1); });
