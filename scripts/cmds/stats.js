// stats.js v5.2 | Author: Ry Samir
// Bot stats, final message-e random avatar effect (avatar_love/avatar_anger/avatar_laugh/avatar_cry).
// Loading animation nai, tai fast. Effect fail hole plain text jabe.

const os = require("os");

const EFFECTS = ["avatar_love", "avatar_anger", "avatar_laugh", "avatar_cry"];

function sendOnce(api, msg, threadID) {
	return new Promise(resolve => {
		let done = false;
		const finish = ok => {
			if (done) return;
			done = true;
			clearTimeout(timer);
			resolve(ok);
		};
		const timer = setTimeout(() => finish(false), 15000);
		try {
			const r = api.sendMessage(msg, threadID, err => finish(!err));
			if (r && typeof r.then === "function") r.then(() => finish(true), () => finish(false));
		} catch (e) {
			finish(false);
		}
	});
}

module.exports = {
	config: {
		name: "stats",
		aliases: ["botstats"],
		version: "5.2",
		author: "Ry Samir",
		role: 0,
		shortDescription: "Bot stats with Messenger effect",
		category: "SYSTEM",
		guide: { en: "{pn}" }
	},

	onStart: async function ({ api, event, usersData, threadsData }) {
		const { threadID } = event;
		try {
			let usersCount = 0, usersSizeMB = "0.00";
			if (usersData && typeof usersData.getAll === "function") {
				const allUsers = await usersData.getAll();
				usersCount = Array.isArray(allUsers) ? allUsers.length : Object.keys(allUsers || {}).length;
				usersSizeMB = (Buffer.byteLength(JSON.stringify(allUsers || {})) / 1024 / 1024).toFixed(2);
			}

			let groupsCount = 0, groupsSizeMB = "0.00";
			if (threadsData && typeof threadsData.getAll === "function") {
				const allThreads = await threadsData.getAll();
				groupsCount = Array.isArray(allThreads) ? allThreads.length : Object.keys(allThreads || {}).length;
				groupsSizeMB = (Buffer.byteLength(JSON.stringify(allThreads || {})) / 1024 / 1024).toFixed(2);
			}

			const uptime = process.uptime();
			const uptimeString =
				`${Math.floor(uptime / 86400)}d ${Math.floor((uptime % 86400) / 3600)}h ` +
				`${Math.floor((uptime % 3600) / 60)}m ${Math.floor(uptime % 60)}s`;

			const totalMemory = os.totalmem();
			const usedMemory = totalMemory - os.freemem();
			const memPercentage = ((usedMemory / totalMemory) * 100).toFixed(1);
			const memBar = "█".repeat(Math.round((usedMemory / totalMemory) * 10)) +
				"░".repeat(10 - Math.round((usedMemory / totalMemory) * 10));

			const cpus = os.cpus();
			const cpuModel = (cpus[0] && cpus[0].model ? cpus[0].model.split("@")[0].trim() : "Unknown");
			const memoryUsage = process.memoryUsage();
			const ping = Math.max(0, Date.now() - (event.timestamp || Date.now()));

			const msg =
`╭───〔 📊 𝗕𝗢𝗧 𝗦𝗧𝗔𝗧𝗦 〕───╮
│
│ 👤 𝗨𝘀𝗲𝗿𝘀      : ${usersCount}
│ 👥 𝗚𝗿𝗼𝘂𝗽𝘀     : ${groupsCount}
│ 💾 𝗨𝘀𝗲𝗿 𝗗𝗕    : ${usersSizeMB} MB
│ 💾 𝗚𝗿𝗼𝘂𝗽 𝗗𝗕   : ${groupsSizeMB} MB
│
├──〔 ⏱️ 𝗨𝗣𝗧𝗜𝗠𝗘 〕──
│ ⏳ 𝗕𝗼𝘁 𝗨𝗽𝘁𝗶𝗺𝗲  : ${uptimeString}
│ 📅 𝗗𝗮𝘁𝗲       : ${new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Dhaka",day:"2-digit",month:"short",year:"numeric"}).format(new Date())}
│ 🕒 𝗧𝗶𝗺𝗲       : ${new Intl.DateTimeFormat("en-US",{timeZone:"Asia/Dhaka",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:true}).format(new Date())}
│ 🏓 𝗣𝗶𝗻𝗴       : ${ping}ms
│
├──〔 💻 𝗦𝗬𝗦𝗧𝗘𝗠 〕──
│ 🖥️ 𝗢𝗦        : ${os.platform()} (${os.arch()})
│ ⚙️ 𝗖𝗣𝗨       : ${cpuModel} (${cpus.length} cores)
│ ⚡ 𝗟𝗼𝗮𝗱      : ${os.loadavg()[0].toFixed(2)}%
│ 📦 𝗡𝗼𝗱𝗲      : ${process.version}
│
├──〔 🧠 𝗠𝗘𝗠𝗢𝗥𝗬 〕──
│ 💾 𝗥𝗔𝗠       : [${memBar}] ${memPercentage}%
│ 📊 𝗨𝘀𝗲𝗱      : ${(usedMemory / 1073741824).toFixed(2)}GB / ${(totalMemory / 1073741824).toFixed(2)}GB
│ 🔋 𝗛𝗲𝗮𝗽      : ${(memoryUsage.heapUsed / 1048576).toFixed(2)} MB
│ 📈 𝗥𝗦𝗦       : ${(memoryUsage.rss / 1048576).toFixed(2)} MB
│
╰─────────────────────`;

			const effect = EFFECTS[Math.floor(Math.random() * EFFECTS.length)];
			const ok = await sendOnce(api, { body: msg, effect }, threadID);
			if (!ok) await sendOnce(api, msg, threadID);
		} catch (error) {
			console.error("Stats command error:", error);
			return api.sendMessage("❌ Error: Unable to fetch bot stats.\n" + error.message, threadID, event.messageID);
		}
	}
};
