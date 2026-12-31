// Ry Samir API base resolver.
// Reads local apis.json first (repo is private, raw GitHub fetch 404s).
// "local" means the hub bundled in this bot (func/ryApiHub.js).
const fs = require("fs");
const path = require("path");

let cached = null;

async function getApiBaseUrl() {
  if (cached) return cached;
  const env = (process.env.RY_API_BASE || "").trim();
  if (env) {
    cached = env.replace(/\/+$/, "");
    return cached;
  }
  let cfg = {};
  try {
    cfg = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "apis.json"), "utf8"));
  } catch (_) {}
  const value = cfg["Ry Samir-hub"] || cfg["Ry Samir-canvas"] || cfg.math || "local";
  if (value === "local") {
    cached = `http://127.0.0.1:${process.env.PORT || 3000}`;
  } else if (typeof value === "string" && /^https?:\/\//.test(value)) {
    cached = value.replace(/\/+$/, "");
  } else {
    throw new Error("Ry API not set: set RY_API_BASE in hosting Variables");
  }
  return cached;
}

module.exports = { getApiBaseUrl };
