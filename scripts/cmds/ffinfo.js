// ffinfo.js v4.3.0 — Free Fire A-Z clean HD animated info card | Author: Ry Samir
const fs = require("fs");
const os = require("os");
const path = require("path");

const APIS = [
  (uid) => `https://auraffxserverinfocheckerapi.onrender.com/api/player?uid=${uid}`,
  (uid) => `https://ff-player-info-api-ob56.vercel.app/info?uid=${uid}`
];

async function fetchTimeout(url, ms) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), ms || 25000);
  try {
    const headers = { "User-Agent": "Mozilla/5.0", Accept: "application/json" };
    if (process.env.FFINFO_API_KEY) headers["x-api-key"] = process.env.FFINFO_API_KEY;
    return await fetch(url, { signal: ctrl.signal, headers });
  } finally { clearTimeout(timer); }
}

function pick(d, keys) {
  for (const k of keys) {
    const v = k.split(".").reduce((o, p) => (o == null ? o : o[p]), d);
    if (v !== undefined && v !== null && v !== "" && v !== "None" && v !== "null" && typeof v !== "object") return v;
  }
  return null;
}
const S = (v) => (v === null || v === undefined || v === "" ? "—" : String(v));
const N = (v) => { const n = Number(v); return Number.isFinite(n) ? n.toLocaleString() : S(v); };
const YN = (v) => (v === null || v === undefined ? "—" : (v === true || v === 1 || v === "1" ? "Yes" : "No"));
function listStr(v) {
  if (Array.isArray(v)) return v.join(", ") || "—";
  if (typeof v === "string" && v.trim().startsWith("[")) {
    try { const a = JSON.parse(v); if (Array.isArray(a)) return a.join(", ") || "—"; } catch (e) {}
  }
  return S(v);
}
function bar(pct) {
  const n = Math.max(0, Math.min(10, Math.round(pct / 10)));
  return "█".repeat(n) + "░".repeat(10 - n);
}

function buildInfo(data, uid) {
  const p = (keys) => pick(data, keys);
  const level = Number(p(["level"])) || 0;
  const exp = Number(p(["exp"])) || 0;
  const expPct = level ? Math.min(100, Math.round((exp % 10000) / 100)) : 0;
  const outfits = data.equipment && data.equipment.outfits;
  const weapons = data.equipment && data.equipment.weapons;
  const skills = data.equipment && data.equipment.skills;
  const otherSlots = [
    ["Gun", p(["equipped_gun_id", "equipment.gun_id"])],
    ["Mask", p(["mask_id", "equipment.mask_id"])],
    ["Top", p(["top_id", "equipment.top_id"])],
    ["Bottom", p(["bottom_id", "equipment.bottom_id"])],
    ["Shoe", p(["shoe_id", "equipment.shoe_id"])],
    ["Face", p(["face_paint_id", "equipment.face_paint_id"])],
    ["Pin", p(["pin_id", "equipment.pin_id"])],
    ["Anim", p(["equipped_animation_id", "equipment.animation_id"])]
  ].map(([k, v]) => `${k}: ${S(v)}`).join("  ");

  const sections = [
    ["👤 PROFILE", [
      ["UID", S(p(["uid"]) || uid)],
      ["Level / EXP", `${level || "—"}  •  ${exp.toLocaleString()} EXP`],
      ["Likes", N(p(["likes"]))],
      ["Region", `${S(p(["region_flag"]))} ${S(p(["region_name", "region"]))} (${S(p(["region"]))})`],
      ["Gender / Language", `${S(p(["gender"]))}  •  ${S(p(["language"]))}`],
      ["Mode / Active", `${S(p(["mode_prefer"]))}  •  ${S(p(["time_active"]))}`],
      ["Bio", S(p(["signature", "bio"]))],
      ["Title ID / Prime", `${S(p(["title"]))}  •  Prime ${S(p(["prime_level"]))}`],
      ["Account Type", `Type ${S(p(["account_type"]))}  •  ${S(p(["celebrity_status"]))}`]
    ]],
    ["🏆 RANK", [
      ["BR Rank", `${S(p(["battle_royale.tier"]))}  •  ${N(p(["battle_royale.points", "br_rank_point"]))} pts`],
      ["BR Code / Max", `${S(p(["battle_royale.current_rank", "br_rank"]))}  •  Max ${S(p(["battle_royale.max_rank", "br_max_rank"]))}`],
      ["CS Rank", `${S(p(["clash_squad.tier"]))}  •  ${N(p(["clash_squad.points", "cs_rank_point", "cs_points"]))} pts`],
      ["CS Code / Peak", `${S(p(["clash_squad.current_rank", "cs_rank"]))}  •  Max ${S(p(["clash_squad.max_rank", "cs_max_rank"]))}  •  Peak ${S(p(["clash_squad.peak_points", "cs_peak_points"]))}`],
      ["Rank Show", `BR ${YN(p(["show_br_rank", "battle_royale.show_rank"]))}  •  CS ${YN(p(["show_cs_rank", "clash_squad.show_rank"]))}`]
    ]],
    ["🛡️ GUILD", [
      ["Guild Name", S(p(["guild_name", "guild.name"]))],
      ["Guild ID", S(p(["guild_id", "guild.id"]))],
      ["Guild Level", S(p(["guild_level", "guild.level"]))],
      ["Members", `${S(p(["guild_members", "guild_member", "guild.member_count"]))} / ${S(p(["guild_capacity", "guild.capacity"]))}`],
      ["Owner UID", S(p(["guild_owner_id", "guild.owner_id"]))],
      ["Leader", `${S(p(["guild_leader_name", "guild.leader_name"]))}  •  UID ${S(p(["guild_leader_uid", "guild.leader_uid"]))}`],
      ["Leader Info", `Lv ${S(p(["guild_leader_level", "guild.leader_level"]))}  •  ❤️ ${N(p(["guild_leader_likes", "guild.leader_likes"]))}  •  ${S(p(["guild_leader_region", "guild.leader_region"]))}`]
    ]],
    ["🐾 PET", [
      ["Pet Name / Level", `${S(p(["pet_name", "pet.name"]))}  •  Lv ${S(p(["pet_level", "pet.level"]))}`],
      ["Pet ID / EXP", `${S(p(["pet_id", "pet.id"]))}  •  ${N(p(["pet_exp", "pet.exp"]))} EXP`],
      ["Skin ID", S(p(["pet_skin_id", "pet.skin_id"]))],
      ["Skill ID", S(p(["pet_selected_skill_id", "pet.skill_id"]))],
      ["Selected / Type", `${YN(p(["pet_is_selected", "pet.is_selected", "pet_equipped"]))}  •  ${S(p(["pet_type", "pet.type"]))}`]
    ]],
    ["📅 ACCOUNT", [
      ["Created", S(p(["created_at"]))],
      ["Last Login", S(p(["last_login"]))],
      ["Account Age", `${S(p(["days_old"]))} days  •  ${S(p(["years_old"]))} years`],
      ["Season / Version", `Season ${S(p(["season_id"]))}  •  ${S(p(["release_version", "most_recent_ob"]))}`],
      ["Credit / Honor", `${S(p(["credit_score"]))}  •  ${S(p(["honor_score"]))}`],
      ["BP Badges / Elite", `${S(p(["bp_badges", "equipped_bp_badges"]))}  •  Elite ${YN(p(["has_elite_pass"]))}`],
      ["Booyah / Fire Pass", `${S(p(["booyah_pass"]))}  •  ${S(p(["fire_pass"]))}`],
      ["Value", `${S(p(["valuation.bdt"]))}  •  ${S(p(["valuation.usd"]))}`],
      ["Rarity / Diamond", `${S(p(["valuation.rarity_tier"]))}  •  ${S(p(["diamond_cost"]))} 💎`]
    ]],
    ["🎒 EQUIPMENT", [
      ["Avatar ID", S(p(["equipped_avatar_id", "equipment.avatar_id", "avatar_id"]))],
      ["Banner ID", S(p(["equipped_banner_id", "equipment.banner_id", "banner_id"]))],
      ["Badge / BP ID", `${S(p(["badge_id", "equipment.badge_id"]))}  •  ${S(p(["equipped_bp_id", "equipment.bp_id"]))}`],
      ["Head ID", S(p(["head_id", "equipment.head_id"]))],
      ["Outfits", `${S(p(["equipment.outfit_count"]))} items: ${listStr(outfits || p(["equipped_outfit"]))}`],
      ["Weapons", `${S(p(["equipment.weapon_count"]))} items: ${listStr(weapons || p(["equipped_weapon"]))}`],
      ["Skills", listStr(skills || p(["equipped_skills"]))],
      ["Other Slots", otherSlots]
    ]]
  ];

  return {
    name: p(["name", "nickname"]) || "Unknown",
    uid: p(["uid"]) || uid,
    level, exp, expPct,
    region: `${S(p(["region_flag"]))} ${S(p(["region_name", "region"]))}`.trim(),
    sections
  };
}


// ===== Font fix (lite, from user's font system) =====
// Bangla font download/register + Twemoji PNG emoji + fancy/box text clean,
// so Bangla name/bio and emoji never show as boxes on the card.
const FONT_DIR = path.join(__dirname, "cache", "ffinfo-fonts");
const EMOJI_DIR = path.join(FONT_DIR, "emoji");
const FONT_FILE = path.join(FONT_DIR, "BanglaFont.ttf");
// Beautiful Google Fonts, auto-downloaded + cached on first run:
// Orbitron (headings) / Rajdhani (labels) / Poppins (body) / HindSiliguri (Bangla)
const FONT_DEFS = [
  { family: "Orbitron", weight: "bold", file: "Orbitron-Bold.ttf", css: "Orbitron:wght@800",
    urls: ["https://raw.githubusercontent.com/google/fonts/main/ofl/orbitron/Orbitron%5Bwght%5D.ttf"] },
  { family: "Rajdhani", weight: "bold", file: "Rajdhani-SemiBold.ttf", css: "Rajdhani:wght@600",
    urls: ["https://raw.githubusercontent.com/google/fonts/main/ofl/rajdhani/Rajdhani-SemiBold.ttf"] },
  { family: "Rajdhani", weight: "normal", file: "Rajdhani-Medium.ttf", css: "Rajdhani:wght@500",
    urls: ["https://raw.githubusercontent.com/google/fonts/main/ofl/rajdhani/Rajdhani-Medium.ttf"] },
  { family: "Poppins", weight: "bold", file: "Poppins-SemiBold.ttf", css: "Poppins:wght@600",
    urls: ["https://raw.githubusercontent.com/google/fonts/main/ofl/poppins/Poppins-SemiBold.ttf"] },
  { family: "Poppins", weight: "normal", file: "Poppins-Medium.ttf", css: "Poppins:wght@500",
    urls: ["https://raw.githubusercontent.com/google/fonts/main/ofl/poppins/Poppins-Medium.ttf"] },
  { family: "BanglaFont", weight: "bold", file: "BanglaFont.ttf", css: "Hind+Siliguri:wght@700",
    urls: [
      "https://github.com/google/fonts/raw/main/ofl/hindsiliguri/HindSiliguri-Bold.ttf",
      "https://raw.githubusercontent.com/google/fonts/main/ofl/hindsiliguri/HindSiliguri-Bold.ttf",
      "https://raw.githubusercontent.com/notofonts/notofonts.github.io/main/fonts/NotoSansBengali/hinted/ttf/NotoSansBengali-Bold.ttf"
    ] },
  { family: "BanglaFont", weight: "normal", file: "BanglaFont.ttf", css: "Hind+Siliguri:wght@700", urls: [] }
];
// Typography hierarchy (each stack falls back to BanglaFont for Bangla glyphs)
const F = {
  title: (px) => `bold ${px}px Orbitron, BanglaFont, sans-serif`,
  name: (px) => `bold ${px}px Poppins, BanglaFont, sans-serif`,
  section: (px) => `bold ${px}px Orbitron, BanglaFont, sans-serif`,
  label: (px) => `bold ${px}px Rajdhani, BanglaFont, sans-serif`,
  body: (px) => `${px}px Poppins, BanglaFont, sans-serif`,
  bodyBold: (px) => `bold ${px}px Poppins, BanglaFont, sans-serif`,
  meta: (px) => `${px}px Rajdhani, BanglaFont, sans-serif`,
  metaBold: (px) => `bold ${px}px Rajdhani, BanglaFont, sans-serif`
};
const TWEMOJI_URLS = [
  "https://cdn.jsdelivr.net/gh/jdecked/twemoji@15.1.0/assets/72x72/{code}.png",
  "https://raw.githubusercontent.com/jdecked/twemoji/main/assets/72x72/{code}.png"
];
const fontsReady = new Set();
const emojiImgs = new Map();

const SC = {"ᴀ":"A","ʙ":"B","ᴄ":"C","ᴅ":"D","ᴇ":"E","ꜰ":"F","ɢ":"G","ʜ":"H","ɪ":"I","ᴊ":"J","ᴋ":"K","ʟ":"L","ᴍ":"M","ɴ":"N","ᴏ":"O","ᴘ":"P","ǫ":"Q","ʀ":"R","ꜱ":"S","ᴛ":"T","ᴜ":"U","ᴠ":"V","ᴡ":"W","ʏ":"Y","ᴢ":"Z"};
const SYM = {"➤":">","➔":">","➜":">","❯":">","→":"->","←":"<-","★":"*","☆":"*","✦":"*","✧":"*","✓":"v","✗":"x","✘":"x"};
function cleanPlain(text) {
  let t = String(text);
  if (/^[\x20-\x7E]*$/.test(t)) return t;
  t = t.replace(/[\u{1D400}-\u{1D7FF}\uFF01-\uFF5E\u2460-\u24FF]/gu, ch => ch.normalize("NFKC"));
  t = Array.from(t).map(ch => SC[ch] || SYM[ch] || ch).join("");
  t = t.replace(/[\u2500-\u257F]/g, ch => "─━═┄┅┈┉╌╍".includes(ch) ? "-" : ("│┃║┆┇┊┋╎╏".includes(ch) ? "|" : "+"));
  return t.replace(/[\uFE0E\uFE0F\u200D\u20E3]/g, "");
}
const EMOJI_RE = /[#*0-9]\uFE0F?\u20E3|\p{Regional_Indicator}{2}|\p{Extended_Pictographic}\uFE0F?[\u{1F3FB}-\u{1F3FF}]?(?:\u200D\p{Extended_Pictographic}\uFE0F?[\u{1F3FB}-\u{1F3FF}]?)*/gu;
function splitSegs(text) {
  const out = []; let last = 0; EMOJI_RE.lastIndex = 0; let m;
  const str = String(text);
  while ((m = EMOJI_RE.exec(str)) !== null) {
    const e = m[0];
    const real = e.length > 2 || /[\uFE0F\u200D\u20E3]/.test(e) || e.codePointAt(0) >= 0x1F000 || /\p{Emoji_Presentation}/u.test(e);
    if (!real) continue;
    if (m.index > last) out.push({ emoji: false, text: cleanPlain(str.slice(last, m.index)) });
    out.push({ emoji: true, text: e });
    last = m.index + e.length;
  }
  if (last < str.length) out.push({ emoji: false, text: cleanPlain(str.slice(last)) });
  return out.filter(s => s.emoji || s.text !== "");
}
function emojiCodes(raw) {
  const cps = Array.from(raw).map(c => c.codePointAt(0).toString(16));
  const full = cps.join("-"), stripped = cps.filter(c => c !== "fe0f").join("-");
  return Array.from(new Set(cps.includes("200d") ? [full, stripped] : [stripped, full]));
}
async function downloadTo(urls, file, minSize) {
  for (const u of urls) {
    try {
      const r = await fetchTimeout(u, 20000);
      if (!r.ok) continue;
      const buf = Buffer.from(await r.arrayBuffer());
      if (buf.length > (minSize || 100)) {
        fs.mkdirSync(path.dirname(file), { recursive: true });
        fs.writeFileSync(file, buf);
        return buf;
      }
    } catch (e) {}
  }
  return null;
}
async function googleFontUrl(cssFamily) {
  // Ask Google Fonts for the exact static TTF for this family+weight.
  try {
    const r = await fetchTimeout(`https://fonts.googleapis.com/css2?family=${cssFamily}`, 15000);
    if (!r.ok) return null;
    const css = await r.text();
    const m = css.match(/url\((https:[^)]+\.ttf)\)/);
    return m ? m[1] : null;
  } catch (e) { return null; }
}
async function ensureFont(lib) {
  await Promise.all(FONT_DEFS.map(async (def) => {
    const key = def.family + ":" + def.weight;
    if (fontsReady.has(key)) return;
    try {
      const file = path.join(FONT_DIR, def.file);
      if (!fs.existsSync(file) || fs.statSync(file).size < 20000) {
        const g = def.css ? await googleFontUrl(def.css) : null;
        await downloadTo([...(g ? [g] : []), ...def.urls], file, 20000);
      }
      if (fs.existsSync(file) && fs.statSync(file).size >= 20000) {
        if (lib.kind === "napi") { try { require("@napi-rs/canvas").GlobalFonts.registerFromPath(file, def.family); } catch (e) {} }
        else { try { require("canvas").registerFont(file, { family: def.family, weight: def.weight }); } catch (e) {} }
        fontsReady.add(key);
      }
    } catch (e) {}
  }));
}
async function loadImg(lib, buf) {
  try {
    if (lib.kind === "napi") return await require("@napi-rs/canvas").loadImage(buf);
    const { Image } = require("canvas"); const img = new Image(); img.src = buf; return img;
  } catch (e) { return null; }
}
async function ensureEmojis(lib, texts) {
  const set = new Set();
  texts.forEach(t => splitSegs(t).forEach(s => { if (s.emoji) set.add(s.text); }));
  await Promise.all(Array.from(set).map(async (e) => {
    if (emojiImgs.has(e)) return;
    const codes = emojiCodes(e);
    for (const c of codes) {
      const f = path.join(EMOJI_DIR, c + ".png");
      let buf = null;
      try { if (fs.existsSync(f)) buf = fs.readFileSync(f); } catch (err) {}
      if (!buf) buf = await downloadTo(TWEMOJI_URLS.map(u => u.replace("{code}", c)), f, 100);
      if (buf && buf[0] === 0x89 && buf[1] === 0x50) {
        const img = await loadImg(lib, buf);
        if (img) { emojiImgs.set(e, img); return; }
      }
    }
    emojiImgs.set(e, null);
  }));
}
function fontPx(ctx) { const m = /(\d+(?:\.\d+)?)px/.exec(ctx.font || ""); return m ? parseFloat(m[1]) : 16; }
function textW(ctx, text, spacing) {
  const size = fontPx(ctx); let w = 0;
  for (const s of splitSegs(text))
    w += s.emoji ? size * 1.15 + (spacing || 0)
                 : ctx.measureText(s.text).width + (spacing || 0) * Array.from(s.text).length;
  return w;
}
function drawText(ctx, text, x, y, spacing) {
  const size = fontPx(ctx); let cx = x;
  for (const s of splitSegs(text)) {
    if (!s.emoji) {
      if (spacing) { // manual letter-spacing, works on canvas + napi
        for (const ch of Array.from(s.text)) { ctx.fillText(ch, cx, y); cx += ctx.measureText(ch).width + spacing; }
      } else { ctx.fillText(s.text, cx, y); cx += ctx.measureText(s.text).width; }
    } else {
      const img = emojiImgs.get(s.text);
      if (img) { try { ctx.drawImage(img, cx, y - size * 0.85, size, size); } catch (e) {} }
      cx += size * 1.15 + (spacing || 0);
    }
  }
}

function loadCanvas() {
  try { const c = require("@napi-rs/canvas"); return { createCanvas: c.createCanvas, kind: "napi" }; } catch (e) {}
  try { const c = require("canvas"); return { createCanvas: c.createCanvas, kind: "canvas" }; } catch (e) {}
  return null;
}
function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
function fit(ctx, text, maxW, spacing) {
  let t = String(text == null ? "—" : text);
  if (textW(ctx, t, spacing) <= maxW) return t;
  while (t.length > 3 && textW(ctx, t + "…", spacing) > maxW) t = t.slice(0, -1);
  return t + "…";
}

// Layout metrics (shared by height calc + draw)
const W = 900, ROW_H = 34, SEC_TITLE_H = 40, HEADER_H = 196, FOOTER_H = 74;
function cardHeight(info) {
  let h = HEADER_H + FOOTER_H;
  for (const [, rows] of info.sections) h += SEC_TITLE_H + Math.ceil(rows.length / 2) * ROW_H + 10;
  return h;
}
const PARTICLES = Array.from({ length: 8 }, (_, i) => ({
  x: (i * 173) % W, y: (i * 211) % 1200, r: 1 + (i % 2), s: 0.4 + (i % 3) * 0.2
}));

function drawFrame(ctx, H, f, total, info) {
  const t = f / total;
  const hue = 265 + Math.sin(t * Math.PI * 2) * 55;
  const neon = `hsl(${hue},100%,65%)`;
  const neon2 = `hsl(${(hue + 70) % 360},100%,62%)`;

  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, "#0b0620"); bg.addColorStop(0.55, "#12082e"); bg.addColorStop(1, "#050914");
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

  for (const p of PARTICLES) {
    const y = ((p.y - t * 110 * p.s) % H + H) % H;
    ctx.globalAlpha = 0.08 + 0.18 * Math.abs(Math.sin(t * Math.PI * 2 + p.x));
    ctx.fillStyle = neon2;
    ctx.beginPath(); ctx.arc(p.x, y, p.r, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;

  const pulse = 6 + Math.sin(t * Math.PI * 2) * 3;
  ctx.save();
  ctx.shadowColor = neon; ctx.shadowBlur = pulse;
  ctx.strokeStyle = neon; ctx.lineWidth = 4;
  rr(ctx, 14, 14, W - 28, H - 28, 26); ctx.stroke();
  ctx.shadowBlur = 0; ctx.strokeStyle = neon2; ctx.lineWidth = 1.5; ctx.globalAlpha = 0.8;
  rr(ctx, 24, 24, W - 48, H - 48, 20); ctx.stroke();
  ctx.restore();

  const sx = 30 + ((t * 1.4) % 1.4) / 1.4 * (W - 60);
  const scan = ctx.createLinearGradient(sx - 70, 0, sx + 70, 0);
  scan.addColorStop(0, "rgba(255,255,255,0)");
  scan.addColorStop(0.5, "rgba(255,255,255,0.025)");
  scan.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = scan; ctx.fillRect(sx - 70, 28, 140, H - 56);

  // Header
  ctx.fillStyle = neon; ctx.font = F.title(27);
  drawText(ctx, "🎮 FREE FIRE — FULL INFO (A-Z)", 48, 68, 1.6);
  ctx.fillStyle = "#ffd23c"; ctx.font = F.title(22);
  const lv = `Lv ${info.level || "—"}`;
  drawText(ctx, lv, W - 48 - textW(ctx, lv, 1.2), 68, 1.2);

  ctx.fillStyle = "#ffffff"; ctx.font = F.name(42);
  drawText(ctx, fit(ctx, info.name, W - 96, 0.4), 48, 122, 0.4);
  ctx.fillStyle = "#b9c4ff"; ctx.font = F.metaBold(22);
  drawText(ctx, `UID: ${info.uid}   •   ${info.region}`, 48, 152, 0.8);

  const grow = Math.min(1, 0.25 + t * 1.6);
  ctx.fillStyle = "rgba(255,255,255,0.14)";
  rr(ctx, 48, 166, W - 96, 18, 9); ctx.fill();
  const pg = ctx.createLinearGradient(48, 0, W - 48, 0);
  pg.addColorStop(0, neon); pg.addColorStop(1, neon2);
  ctx.fillStyle = pg;
  rr(ctx, 48, 166, Math.max(18, (W - 96) * (info.expPct / 100) * grow), 18, 9); ctx.fill();
  ctx.fillStyle = "#ffffff"; ctx.font = F.metaBold(15);
  drawText(ctx, `EXP ${info.exp.toLocaleString()}  •  ${info.expPct}%`, 58, 180, 0.6);

  // Sections, 2 columns
  let y = HEADER_H;
  const colW = (W - 96 - 16) / 2;
  for (const [title, rows] of info.sections) {
    ctx.fillStyle = "rgba(255,255,255,0.08)";
    rr(ctx, 48, y, W - 96, SEC_TITLE_H - 8, 10); ctx.fill();
    ctx.fillStyle = neon; ctx.font = F.section(19);
    drawText(ctx, title, 64, y + 23, 2);
    y += SEC_TITLE_H;
    rows.forEach(([label, val], i) => {
      const x = 48 + (i % 2) * (colW + 16);
      const ry = y + Math.floor(i / 2) * ROW_H;
      if (Math.floor(i / 2) % 2 === 0) {
        ctx.fillStyle = "rgba(255,255,255,0.035)";
        rr(ctx, x, ry + 2, colW, ROW_H - 4, 8); ctx.fill();
      }
      ctx.fillStyle = neon2; ctx.font = F.label(16.5);
      drawText(ctx, fit(ctx, label.toUpperCase(), 148, 0.3), x + 4, ry + 22, 0.3);
      ctx.fillStyle = "#ffffff"; ctx.font = F.body(String(val).length > 30 ? 13.5 : 16);
      const lx = x + 156;
      drawText(ctx, fit(ctx, val, x + colW - lx - 4), lx, ry + 22);
    });
    y += Math.ceil(rows.length / 2) * ROW_H + 10;
  }

  ctx.fillStyle = "#8f97c9"; ctx.font = F.meta(17);
  drawText(ctx, "Real data from Free Fire API", 48, H - 36, 0.8);
  ctx.fillStyle = neon; ctx.font = F.section(16);
  const author = "👑 Ry Samir";
  drawText(ctx, author, W - 48 - textW(ctx, author, 1.4), H - 36, 1.4);
}

async function buildCardGif(info) {
  const lib = loadCanvas();
  if (!lib) return null;
  await ensureFont(lib);
  const allTexts = [info.name, info.region, "🎮 FREE FIRE — FULL INFO (A-Z)", "👑 Ry Samir"];
  for (const [title, rows] of info.sections) { allTexts.push(title); for (const [l, v] of rows) { allTexts.push(l); allTexts.push(String(v)); } }
  await ensureEmojis(lib, allTexts);
  const H = cardHeight(info), FRAMES = 6, DELAY = 120;
  // Clean HD: design 900 wide -> render 2x supersample (2160) -> downscale
  // to crisp 1080 wide output. Sharp fonts, no upscale blur.
  const OW = 1080, OH = Math.round(H * (OW / W)), SS = 2;
  const ssCanvas = lib.createCanvas(OW * SS, OH * SS);
  const sctx = ssCanvas.getContext("2d");
  sctx.imageSmoothingEnabled = true;
  try { sctx.imageSmoothingQuality = "high"; } catch (e) {}
  const canvas = lib.createCanvas(OW, OH);
  const ctx = canvas.getContext("2d");
  ctx.imageSmoothingEnabled = true;
  try { ctx.imageSmoothingQuality = "high"; } catch (e) {}
  const renderFrame = (f) => {
    sctx.save();
    sctx.scale((OW * SS) / W, (OW * SS) / W);
    drawFrame(sctx, H, f, FRAMES, info);
    sctx.restore();
    ctx.clearRect(0, 0, OW, OH);
    ctx.drawImage(ssCanvas, 0, 0, OW, OH);
  };

  try {
    const GIFEncoder = require("gif-encoder-2");
    const enc = new GIFEncoder(OW, OH, "neuquant", true);
    enc.setDelay(DELAY); enc.setRepeat(0); enc.setQuality(8);
    enc.start();
    for (let f = 0; f < FRAMES; f++) { renderFrame(f); enc.addFrame(ctx); }
    enc.finish();
    const buf = enc.out.getData();
    if (buf && buf.length > 1000) return buf;
  } catch (e) {}

  try {
    const { BitmapImage, GifFrame, GifCodec, GifUtil } = require("gifwrap");
    const frames = [];
    for (let f = 0; f < FRAMES; f++) {
      renderFrame(f);
      const img = ctx.getImageData(0, 0, OW, OH);
      const bmp = new BitmapImage({ width: OW, height: OH, data: Buffer.from(img.data) });
      GifUtil.quantizeWu(bmp, 192);
      frames.push(new GifFrame(bmp, { delayCentisecs: Math.round(DELAY / 10) }));
    }
    const codec = new GifCodec();
    const gif = await codec.encodeGif(frames, { loops: 0 });
    if (gif && gif.buffer && gif.buffer.length > 1000) return gif.buffer;
  } catch (e) {}

  return null;
}

module.exports = {
  config: {
    name: "ffinfo",
    aliases: ["ffinfo"],
    version: "4.3.0",
    author: "Ry Samir",
    countDown: 5,
    role: 0,
    category: "game",
    guide: { en: "{pn} <uid>\nExample: {pn} 1704140050" }
  },

  onStart: async function ({ api, event, args, message }) {
    const uid = String(args[0] || "").replace(/\D/g, "");
    if (!uid || uid.length < 5)
      return message.reply("🎮 Use: .ffinfo <uid>\nExample: .ffinfo 1704140050");

    let loading = null;
    try { loading = await message.reply("⏳ Free Fire full info card banano hocche..."); } catch (e) {}

    let data = null;
    for (const make of APIS) {
      try {
        const res = await fetchTimeout(make(uid), 30000);
        if (!res.ok) continue;
        const d = await res.json();
        const root = d && (d.name || d.nickname ? d : (d.player || d.data || d.basicInfo || d));
        if (root && (root.name || root.nickname) && d.status !== "error") { data = root; break; }
      } catch (e) {}
    }
    if (loading && loading.messageID) { try { await api.unsendMessage(loading.messageID); } catch (e) {} }
    if (!data)
      return message.reply("❌ Info pawa jay nai. UID thik ache kina check koro, ba ektu pore abar try koro.");

    const info = buildInfo(data, uid);

    // Text fallback: every section/field, same A-Z data
    const lines = [`🎮 𝗙𝗥𝗘𝗘 𝗙𝗜𝗥𝗘 𝗙𝗨𝗟𝗟 𝗜𝗡𝗙𝗢 (A-Z)`, `👤 ${info.name}  🆔 ${info.uid}`, `⭐ Level ${info.level || "—"}  📊 ${bar(info.expPct)} ${info.expPct}%`];
    for (const [title, rows] of info.sections) {
      lines.push(`\n${title}`);
      for (const [label, val] of rows) lines.push(`• ${label}: ${val}`);
    }
    lines.push("\n👑 Ry Samir");
    const textBody = lines.join("\n");

    try {
      const gif = await buildCardGif(info);
      if (gif) {
        const tmp = path.join(os.tmpdir(), `ffinfo_${uid}_${Date.now()}.gif`);
        fs.writeFileSync(tmp, gif);
        try {
          return await message.reply({
            body: `🎮 ${info.name} — Free Fire Full Info (A-Z)`,
            attachment: fs.createReadStream(tmp)
          });
        } finally {
          setTimeout(() => { try { fs.unlinkSync(tmp); } catch (e) {} }, 30000);
        }
      }
    } catch (e) { console.error("[ffinfo] card failed:", e && e.message || e); }

    return message.reply(textBody);
  }
};
