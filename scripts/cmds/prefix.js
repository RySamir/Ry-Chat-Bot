const fs = require("fs-extra");
const moment = require("moment-timezone");

// Ry Samir: prefix ekhn reaction-confirm charai direct apply hoy.
// Ager version-e react na korle / confirm message fail hole prefix
// change-i hoto na, ar .prefix dile shudhu usage error asto.
async function saveThreadPrefix(threadsData, threadID, newPrefix) {
	// Puro data object-er notun copy pathao: sqlite JSON column-e
	// eki object reference mutate korle Sequelize change nao dhorte
	// pare, restart-e prefix hariye jeto.
	const oldData = (await threadsData.get(threadID, "data", {})) || {};
	const data = { ...oldData };
	if (newPrefix == null)
		delete data.prefix;
	else
		data.prefix = newPrefix;
	await threadsData.set(threadID, data, "data");
	// In-memory copy-o sync rakho jate getPrefix sathe sathe notun-ta pay
	try {
		const entry = (global.db?.allThreadData || []).find(t => t.threadID == threadID);
		if (entry) {
			entry.data = entry.data || {};
			if (newPrefix == null)
				delete entry.data.prefix;
			else
				entry.data.prefix = newPrefix;
		}
	} catch (e) { /* in-memory sync best effort */ }
	// Read-back verify
	const back = await threadsData.get(threadID, "data.prefix", null);
	return (back || null) === (newPrefix || null);
}

// Ek-i message-e onStart ar onChat duitai trigger hole jeno matro
// EKTA reply jay: prothom handler messageID claim kore, ditiyo-ta chup.
function claimPrefixReply(event) {
	const id = event && event.messageID;
	if (!id) return true;
	const seen = global.__ryPrefixSeen || (global.__ryPrefixSeen = new Set());
	if (seen.has(id)) return false;
	seen.add(id);
	if (seen.size > 500) seen.clear();
	setTimeout(() => seen.delete(id), 60000).unref?.();
	return true;
}

async function sendPrefixCard({ event, message, threadsData }) {
	const systemPrefix = global.RyChatBot.config.prefix;
	let groupPrefix = systemPrefix;
	try { groupPrefix = global.utils.getPrefix(event.threadID); } catch (e) { /* fallback */ }
	let groupName = "Unknown Group";
	try {
		const threadInfo = await threadsData.get(event.threadID);
		groupName = threadInfo?.threadName || groupName;
	} catch (e) { /* fallback */ }
	const time = moment().tz("Asia/Dhaka").format("hh:mm A");
	const date = moment().tz("Asia/Dhaka").format("DD MMM YYYY");
	const body =
`╭─〔 🤖 𝐁𝐎𝐓 𝐏𝐑𝐄𝐅𝐈𝐗 〕─╮
│ 🌐 𝐆𝐑𝐎𝐔𝐏 𝐍𝐀𝐌𝐄  —> ${groupName}
│ ⚡ 𝐏𝐑𝐄𝐅𝐈𝐗 ─>「 ${systemPrefix} 」
│ 💬 𝐆𝐑𝐎𝐔𝐏  ─>『 ${groupPrefix} 』
│ 🕐 𝐓𝐈𝐌𝐄  ─>  ${time} • ${date}
│ ⚙️ 𝐒𝐘𝐒𝐓𝐄𝐌  •   𝐎𝐍𝐋𝐈𝐍𝐄
╰─〔 ✦𝐏𝐎𝐖𝐄𝐑𝐄𝐃 𝐁𝐘 Ry Samir✦ 〕─╯`;
	try {
		return await message.reply({ body, textEffect: "avatar_love" });
	} catch (e) {
		return message.reply(body);
	}
}

module.exports = {
	config: {
		name: "prefix",
		version: "4.4",
		author: "Ry Samir",
		countDown: 5,
		role: 0,
		description: "Change & show bot prefix",
		category: "system"
	},

	langs: {
		en: {
			usage: "❌ Usage: prefix <newPrefix> | prefix reset | prefix <newPrefix> -g",
			reset: "✅ Prefix reset successful!\n🔰 System prefix: %1",
			onlyAdmin: "⛔ Only bot admin can change global prefix.",
			successGlobal: "✅ Global prefix changed!\n🆕 New prefix: %1",
			successThisThread: "✅ Group prefix changed!\n🆕 New prefix: %1\n👉 Ekhon ei group-e %1help diye test koro",
			invalid: "❌ Prefix 1-3 character hote hobe, space/letter/number hobe na.\nExample: prefix !",
			saveFailed: "❌ Prefix save hoy nai, abar try koro."
		}
	},

	onStart: async function ({ message, role, args, event, threadsData, getLang }) {
		const systemPrefix = global.RyChatBot.config.prefix;
		if (!args[0]) {
			if (!claimPrefixReply(event)) return;
			return sendPrefixCard({ event, message, threadsData });
		}

		if (args[0] == "reset") {
			const ok = await saveThreadPrefix(threadsData, event.threadID, null);
			return message.reply(ok ? getLang("reset", systemPrefix) : getLang("saveFailed"));
		}

		const newPrefix = args[0];
		const setGlobal = args[1] === "-g";

		if (!/^[^\s\w]{1,3}$/.test(newPrefix))
			return message.reply(getLang("invalid"));

		if (setGlobal) {
			if (role < 2)
				return message.reply(getLang("onlyAdmin"));
			global.RyChatBot.config.prefix = newPrefix;
			fs.writeFileSync(
				global.client.dirConfig,
				JSON.stringify(global.RyChatBot.config, null, 2)
			);
			return message.reply(getLang("successGlobal", newPrefix));
		}

		const ok = await saveThreadPrefix(threadsData, event.threadID, newPrefix);
		return message.reply(ok ? getLang("successThisThread", newPrefix) : getLang("saveFailed"));
	},

	onReaction: async function ({ event, message, threadsData, Reaction, getLang }) {
		// Purono confirm message-er reaction ashle-o kaj korbe
		if (String(event.userID) !== String(Reaction.author)) return;
		global.RyChatBot.onReaction.delete(event.messageID);
		if (Reaction.setGlobal) {
			global.RyChatBot.config.prefix = Reaction.newPrefix;
			fs.writeFileSync(
				global.client.dirConfig,
				JSON.stringify(global.RyChatBot.config, null, 2)
			);
			return message.reply(getLang("successGlobal", Reaction.newPrefix));
		}
		const ok = await saveThreadPrefix(threadsData, event.threadID, Reaction.newPrefix);
		return message.reply(ok ? getLang("successThisThread", Reaction.newPrefix) : getLang("saveFailed"));
	},

	onChat: async function ({ event, message, threadsData }) {
		if (!event.body) return;
		const body = String(event.body).trim();
		const systemPrefix = global.RyChatBot.config.prefix;
		let groupPrefix = systemPrefix;
		try { groupPrefix = global.utils.getPrefix(event.threadID); } catch (e) { /* fallback */ }
		// Bare "." (system), bare group prefix (e.g. "!"), or "prefix"
		if (body !== systemPrefix && body !== groupPrefix && body.toLowerCase() !== "prefix") return;
		// Spam guard: ek thread-e 5s-e ekbar, baki silent
		const now = Date.now();
		const cool = global.__ryPrefixThreadCool || (global.__ryPrefixThreadCool = new Map());
		if (now - (cool.get(event.threadID) || 0) < 5000) return;
		cool.set(event.threadID, now);
		if (cool.size > 500) cool.clear();
		if (!claimPrefixReply(event)) return;
		return sendPrefixCard({ event, message, threadsData });
	}
};
