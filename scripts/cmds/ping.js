const os = require("os");
const fs = require("fs");

const BOT_NAME = "Ry Messenger Bot";
const OWNER = "Ry Samir";

const b = s => String(s).replace(/[A-Za-z0-9]/g, c => {
  const n = c.charCodeAt(0);
  return String.fromCodePoint(n + (n > 96 ? 0x1D58D : n > 64 ? 0x1D593 : 0x1D7BC));
});
const bar = p => {
  const n = Math.max(0, Math.min(10, Math.round(p / 10)));
  return "▰".repeat(n) + "▱".repeat(10 - n);
};
const dur = s => {
  const d = Math.floor(s / 86400);
  return `${d ? d + "d " : ""}${Math.floor(s % 86400 / 3600)}h ${Math.floor(s % 3600 / 60)}m ${Math.floor(s % 60)}s`;
};
const MB = n => (n / 1048576).toFixed(2);
const GB = n => (n / 1073741824).toFixed(2);
const pings = [];

module.exports = {
  config: {
    name: "ping",
    version: "1.0",
    author: OWNER,
    countDown: 5,
    role: 0,
    category: "system",
    guide: "{pn}"
  },

  onStart: async function ({ message }) {
    const start = Date.now();
    const wait = await message.reply("🔮 Checking system...");
    const ping = Date.now() - start;

    pings.push(ping);
    if (pings.length > 8) pings.shift();
    const avg = Math.round(pings.reduce((a, c) => a + c, 0) / pings.length);
    const top = Math.max(...pings, 1);
    const wave = pings.map(p => "▁▂▃▄▅▆▇█"[Math.round(p / top * 7)]).join("");
    const grade = ping < 400 ? "A+" : ping < 800 ? "A" : ping < 1500 ? "B" : ping < 2500 ? "C" : "D";
    const speed = ping < 800 ? "🚀 FAST" : ping < 2500 ? "🌀 NORMAL" : "🐢 SLOW";

    let total = os.totalmem(), used = total - os.freemem();
    try {
      const limit = Number(fs.readFileSync("/sys/fs/cgroup/memory.max", "utf8"));
      if (limit > 0 && limit < total) {
        used = Number(fs.readFileSync("/sys/fs/cgroup/memory.current", "utf8"));
        total = limit;
      }
    } catch (e) {}
    const ramPct = used / total * 100;
    const ram = `${MB(used)} MB / ${MB(total)} MB (${ramPct.toFixed(1)}%)`;

    let disk = "N/A", free = "N/A", diskPct = 0;
    try {
      const s = fs.statfsSync(process.cwd());
      const size = s.blocks * s.bsize, avail = s.bavail * s.bsize;
      diskPct = (size - avail) / size * 100;
      disk = `${GB(size - avail)} GB / ${GB(size)} GB (${diskPct.toFixed(1)}%)`;
      free = `${GB(avail)} GB`;
    } catch (e) {}

    const cpus = os.cpus();
    const cores = cpus.length || 1;
    const load = Math.min(100, os.loadavg()[0] / cores * 100);

    const health = Math.round(Math.max(5, 100
      - Math.min(60, ping / 60)
      - Math.max(0, ramPct - 60)
      - Math.max(0, diskPct - 80)
      - Math.max(0, load - 70)));
    const footer = health >= 70 ? "All systems nominal" : health >= 40 ? "Running a bit slow" : "System needs attention";

    const users = global.db?.allUserData?.length || 0;
    const threads = global.db?.allThreadData?.length || 0;
    const commands = (global.RyChatBot || global.client)?.commands?.size || 0;
    const now = new Date().toLocaleTimeString("en-US", { timeZone: "Asia/Dhaka" });

    const text = [
      "╭━━━━━✧ 🪐 ✧━━━━━╮",
      `   🦋 ${b(BOT_NAME.toUpperCase())} 🦋`,
      `        ${b("SYSTEM STATUS")}`,
      "╰━━━━━✧ 🪐 ✧━━━━━╯",
      "╭─✧──────────────⊷",
      `┃✧ 🛰️ ${b("Status")} : ${b("ONLINE & ACTIVE")}`,
      `┃✧ ⚡ ${b("Ping")} : ${b(ping)} ms ${speed}`,
      `┃   ${wave} avg ${avg}ms ${ping <= avg ? "▼" : "▲"} · ${b("Grade")} ${b(grade)}`,
      `┃✧ 🧬 ${b("Health")} : ${b(health)}/${b(100)}`,
      `┃   ${bar(health)}`,
      `┣─✧ ⏳ ${b("UPTIME")} ──────⊶`,
      `┃✧ 🔋 ${b("Bot Uptime")} : ${b(dur(process.uptime()))}`,
      `┃✧ 🛸 ${b("Host Uptime")} : ${b(dur(os.uptime()))}`,
      `┣─✧ 🧿 ${b("SYSTEM")} ──────⊶`,
      `┃✧ 🔮 ${b("Memory")} : ${b(MB(process.memoryUsage().rss))} ${b("MB")} bot`,
      `┃   ${ram}`,
      `┃   ${bar(ramPct)}`,
      `┃✧ 💿 ${b("Storage")} : ${disk}`,
      `┃   ${bar(diskPct)} • ${free} free`,
      `┃✧ 🔩 ${b("CPU")} : ${cpus[0]?.model.trim() || "N/A"}`,
      `┃   ${cores} cores · ${load.toFixed(1)}% load`,
      `┃✧ 🧪 ${b("RAM")} : ${ram}`,
      `┃✧ 🫂 ${b("Users & Groups")} : ${b(users)} users • ${b(threads)} threads`,
      `┃✧ 🪄 ${b("Commands")} : ${b(commands)}`,
      `┃✧ 🛠️ ${b("Runtime")} : ${process.version} (${process.platform}/${process.arch})`,
      `┃✧ 🕰️ ${b("Checked")} : ${b(now)} BD`,
      "╰─✧──────────────⊷",
      "        ✧ ── 🦋 ── ✧",
      `   🌌 ${b(footer)} 🌌`,
      `      👑 ${b("Powered by " + OWNER)} 👑`
    ].join("\n");

    if (wait?.messageID) message.unsend(wait.messageID);

    const effects = ["avatar_love", "avatar_anger", "avatar_laugh", "avatar_cry"];
    const effect = effects[Math.floor(Math.random() * effects.length)];

    return message.reply({ body: text, effect });
  }
};
