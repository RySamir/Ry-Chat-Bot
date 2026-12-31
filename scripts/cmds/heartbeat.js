"use strict";
/* Heartbeat — Ry FCA Health server link. Author: Ry Samir.
   Key only from hosting env RY_FCA_BOT_KEY. Never hardcode/log key. */
const https = require("https");
const HOST = "ry-fca-health.vercel.app";
let lastOk = 0, lastErr = "", features = null, started = false;

function req(method, path, body) {
  return new Promise((resolve) => {
    const data = body ? JSON.stringify(body) : null;
    const r = https.request({ host: HOST, path, method, timeout: 8000,
      headers: data ? { "Content-Type": "application/json", "Content-Length": Buffer.byteLength(data) } : {} },
      (res) => { let s = ""; res.on("data", c => s += c); res.on("end", () => {
        let j = null; try { j = JSON.parse(s); } catch (e) {}
        resolve({ status: res.statusCode, json: j });
      }); });
    r.on("timeout", () => { r.destroy(); resolve({ status: 0, json: null }); });
    r.on("error", () => resolve({ status: 0, json: null }));
    if (data) r.write(data);
    r.end();
  });
}

async function beat() {
  const key = process.env.RY_FCA_BOT_KEY || "";
  const f = await req("GET", "/api/features");
  if (f.json && f.json.features) features = f.json.features;
  global.ryFcaFeatures = features;
  if (!key) { lastErr = "RY_FCA_BOT_KEY not set in hosting"; return; }
  const r = await req("POST", "/api/heartbeat",
    { key, uptime: Math.floor(process.uptime()), version: "ry-fca0.1 v0.5.5" });
  if (r.status === 200 && r.json && r.json.ok) {
    lastOk = Date.now(); lastErr = "";
    if (r.json.features) { features = r.json.features; global.ryFcaFeatures = features; }
  } else {
    lastErr = (r.json && r.json.error) || ("server status " + r.status);
  }
}

function start() {
  if (started) return; started = true;
  beat().catch(() => {});
  setInterval(() => beat().catch(() => {}), 60000).unref?.();
}

module.exports = {
  config: {
    name: "heartbeat",
    aliases: ["hb", "fcaheart"],
    version: "1.0.0",
    author: "Ry Samir",
    countDown: 5,
    role: 2,
    category: "system",
    guide: "{pn}"
  },
  onLoad: function () { start(); },
  onStart: async function ({ message }) {
    start();
    await beat().catch(() => {});
    const keySet = !!(process.env.RY_FCA_BOT_KEY || "");
    const f = features || {};
    const on = v => v === undefined ? "?" : v ? "ON" : "OFF";
    const when = lastOk ? new Date(lastOk).toLocaleString("en-GB", { timeZone: "Asia/Dhaka" }) : "never";
    return message.reply(
      "💓 Ry FCA Heartbeat\n" +
      "Server: " + (features ? "reachable ✅" : "not reachable ❌") + "\n" +
      "Bot key set: " + (keySet ? "yes ✅" : "no ❌ (set RY_FCA_BOT_KEY in hosting)") + "\n" +
      "Last heartbeat: " + when + "\n" +
      (lastErr ? "Note: " + lastErr + "\n" : "") +
      "Avatar: " + on(f.avatarEffect) + " | Message Effects: " + on(f.messageEffects) +
      "\nCore Config: " + on(f.coreConfig) + " | Session Guard: " + on(f.sessionGuard) +
      "\nBaby: " + on(f.babyChat) + " | Anti-Ban: " + on(f.antiBanGuard)
    );
  }
};
