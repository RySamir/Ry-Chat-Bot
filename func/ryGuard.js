// Ry Samir — anti-report / anti-restriction hardening.
// Honest limit: code cannot stop Facebook reports, checkpoint or
// restriction. This only reduces spam-like triggers: rate limits,
// duplicate suppression, error-reply cooldown, mention/link caps.
"use strict";

const WINDOW_MS = 60 * 1000;
const USER_MAX = 8;        // commands per user per minute
const THREAD_MAX = 15;     // commands per group per minute
const DUP_MS = 10 * 1000;  // same user+thread+text duplicate window
const SLOW_REPLY_MS = 60 * 1000;
const ERROR_MS = 60 * 1000;
const MAX_MENTIONS = 20;
const MAX_LINKS = 3;
const MAX_BODY = 4000;

const userHits = new Map();
const threadHits = new Map();
const dupSeen = new Map();
const slowAt = new Map();
const errorAt = new Map();

function prune(map, key, now) {
  const arr = (map.get(key) || []).filter(t => now - t < WINDOW_MS);
  map.set(key, arr);
  return arr;
}

// Returns { ok, reason, slowReply } — slowReply true only once per
// user+thread per minute so the warning itself never spams.
function checkCommand({ senderID, threadID, body, isOwner }, now = Date.now()) {
  if (isOwner) return { ok: true };
  const text = String(body || "").trim().toLowerCase().replace(/\s+/g, " ");
  const dupKey = `${threadID}:${senderID}:${text}`;
  if (text && now - (dupSeen.get(dupKey) || 0) < DUP_MS)
    return { ok: false, reason: "duplicate" };
  const u = prune(userHits, String(senderID), now);
  const t = prune(threadHits, String(threadID), now);
  if (u.length >= USER_MAX || t.length >= THREAD_MAX) {
    const k = `${threadID}:${senderID}`;
    const slowReply = now - (slowAt.get(k) || 0) >= SLOW_REPLY_MS;
    if (slowReply) slowAt.set(k, now);
    return { ok: false, reason: u.length >= USER_MAX ? "user-rate" : "thread-rate", slowReply };
  }
  u.push(now); t.push(now);
  if (text) dupSeen.set(dupKey, now);
  if (dupSeen.size > 5000) dupSeen.clear();
  return { ok: true };
}

// True if an error reply may be sent in this thread now (1/min/thread).
function errorReplyAllowed(threadID, now = Date.now()) {
  const k = String(threadID);
  if (now - (errorAt.get(k) || 0) < ERROR_MS) return false;
  errorAt.set(k, now);
  return true;
}

// Cap outgoing mass mentions, links and body size. Mutates a shallow
// copy of object messages; plain strings are link/body capped only.
function capOutgoing(msg) {
  if (typeof msg === "string") return capText(msg);
  if (msg && typeof msg === "object") {
    const out = { ...msg };
    if (typeof out.body === "string") out.body = capText(out.body);
    if (Array.isArray(out.mentions) && out.mentions.length > MAX_MENTIONS)
      out.mentions = out.mentions.slice(0, MAX_MENTIONS);
    return out;
  }
  return msg;
}

function capText(text) {
  let links = 0;
  let out = text.replace(/https?:\/\/\S+/gi, m => (++links <= MAX_LINKS ? m : ""));
  if (out.length > MAX_BODY) out = out.slice(0, MAX_BODY);
  return out;
}

module.exports = { checkCommand, errorReplyAllowed, capOutgoing,
  _limits: { USER_MAX, THREAD_MAX, DUP_MS, MAX_MENTIONS, MAX_LINKS, MAX_BODY } };
