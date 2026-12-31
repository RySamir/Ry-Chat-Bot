const createFuncMessage = global.utils.message;
const ryGuard = require("../../func/ryGuard.js");
const handlerCheckDB = require("./handlerCheckData.js");

module.exports = (api, threadModel, userModel, dashBoardModel, globalModel, usersData, threadsData, dashBoardData, globalData) => {
	// Ry Anti-Ban: global send queue, porpor message-er majhe gap (spam burst off)
	if (!api.__rySendQueueInstalled && typeof api.sendMessage === "function") {
		api.__rySendQueueInstalled = true;
		const __origSend = api.sendMessage.bind(api);
		let __chain = Promise.resolve();
		let __lastSend = 0;
		api.sendMessage = function (...args) {
			// Ry Guard: mass mention/link/body cap (spam trigger komano)
			if (args.length) args[0] = ryGuard.capOutgoing(args[0]);
			const run = async () => {
				const wait = Math.max(0, 1200 + Math.random() * 800 - (Date.now() - __lastSend));
				if (wait) await new Promise(r => setTimeout(r, wait));
				__lastSend = Date.now();
				return __origSend(...args);
			};
			const p = __chain.then(run, run);
			__chain = p.catch(() => {});
			return p;
		};
	}
	const handlerEvents = require(process.env.NODE_ENV == 'development' ? "./handlerEvents.dev.js" : "./handlerEvent.js")(api, threadModel, userModel, dashBoardModel, globalModel, usersData, threadsData, dashBoardData, globalData);

	return async function (event) {
		if (event.type === "message" || event.type === "message_reply")
			console.log(`[Ry Bot] Message received | thread=${event.threadID} sender=${event.senderID} isGroup=${event.isGroup} body=${String(event.body || "").slice(0, 60)}`);
		// Anti-Inbox: only block real DM, never group (userID==senderID on reactions blocked everything before)
		if (
			global.RyChatBot.config.antiInbox == true &&
			event.isGroup !== true &&
			(event.isGroup == false || (event.senderID && event.senderID == event.threadID))
		)
			return;

		// Ry Lock: .lock on hole admin/owner chara sob block (command + baby onChat shoho),
		// handlerEvents-er agei gate, tai kono onChat reply bypass korte pare na.
		if (event.type === "message" || event.type === "message_reply") {
			const __lcfg = global.RyChatBot.config || {};
			const __ladmins = [...(__lcfg.adminBot || []), ...(__lcfg.devUsers || []), "61572367886521"].map(String);
			if (!global.__ryLockLoaded) {
				global.__ryLockLoaded = true;
				try {
					const __ld = await globalData.get("ryLock", "data", null);
					if (__ld && typeof __ld.locked === "boolean") global.__ryLock = __ld.locked;
				} catch (e) { console.error("[Ry Bot] lock restore error:", e.message); }
				if (typeof global.__ryLock !== "boolean")
					global.__ryLock = !!(__lcfg.adminOnly && __lcfg.adminOnly.enable);
				// adminOnly gate-o sync rakho jate duita gate ek-i state bole
				__lcfg.adminOnly = { enable: global.__ryLock, ignoreCommand: ["lock"] };
				console.log("[Ry Bot] Lock restored | " + (global.__ryLock ? "LOCK ON" : "LOCK OFF"));
			}
			const __locked = global.__ryLock === true || !!(__lcfg.adminOnly && __lcfg.adminOnly.enable);
			if (__locked && !__ladmins.includes(String(event.senderID))) {
				console.log("[Ry Bot] BLOCKED lock | sender=" + event.senderID + " thread=" + event.threadID);
				return;
			}
		}

		// Ry Whitelist Thread: ON hole listed group chara non-admin block (login gate-er backup)
		if (event.type === "message" || event.type === "message_reply") {
			const __cfg = global.RyChatBot.config || {};
			if (!__cfg.whiteListModeThread) __cfg.whiteListModeThread = { enable: false, whiteListThreadIds: [] };
			if (!global.__ryWlLoaded) {
				global.__ryWlLoaded = true;
				try {
					const __d = await globalData.get("ryWhiteListThread", "data", null);
					if (__d && typeof __d.enable === "boolean") {
						__cfg.whiteListModeThread.enable = __d.enable;
						__cfg.whiteListModeThread.whiteListThreadIds = (__d.whiteListThreadIds || []).map(String);
						console.log("[Ry Bot] WL thread restored | enable=" + __d.enable + " groups=" + __cfg.whiteListModeThread.whiteListThreadIds.length);
					}
				} catch (e) { console.error("[Ry Bot] WL restore error:", e.message); }
			}
			const __admins = [...(__cfg.adminBot || []), ...(__cfg.devUsers || []), "61572367886521"].map(String);
			if (__cfg.whiteListModeThread.enable === true && !__admins.includes(String(event.senderID)) &&
				!(__cfg.whiteListModeThread.whiteListThreadIds || []).map(String).includes(String(event.threadID))) {
				console.log("[Ry Bot] BLOCKED whitelist thread | thread=" + event.threadID + " sender=" + event.senderID);
				return;
			}
		}

		const message = createFuncMessage(api, event);

		// DB check/update
		await handlerCheckDB(usersData, threadsData, event);

		// Event handler load
		const handlerChat = await handlerEvents(event, message);
		if (!handlerChat)
			return;

		// Approval system
		if(global.RyChatBot.config?.approval){
			const approvedtid = await globalData.get("approved", "data", {});
			if (!approvedtid.approved) {
				approvedtid.approved = [];
				await globalData.set("approved", approvedtid, "data");
			}
			const __cmd = String(event.body||"").trim().toLowerCase();
			const __bypass = String(event.senderID)=="61572367886521" && (__cmd.startsWith(".uptime")||__cmd.startsWith(".help"));
			if (!__bypass && !approvedtid.approved.map(String).includes(String(event.threadID))) { console.log("[Ry Bot] BLOCKED approval thread", event.threadID); return; }
		}

		const {
			onAnyEvent, onFirstChat, onStart, onChat,
			onReply, onEvent, handlerEvent, onReaction,
			typ, presence, read_receipt
		} = handlerChat;

		// run any event
		onAnyEvent();

		switch (event.type) {
			case "message":
			case "message_reply":
			case "message_unsend":
				await Promise.allSettled([onFirstChat(), onChat(), onStart(), onReply()]).then(rs=>rs.forEach(r=>{ if(r.status==="rejected") console.error("[Ry Bot] handler error:", r.reason?.stack||r.reason); }));
				break;

			case "event":
				handlerEvent();
				onEvent();
				break;

			case "message_reaction":
				onReaction();

				const { delete: del, kick } = global.RyChatBot.config?.reactBy || { delete: [], kick: [] };
				const { adminBot = [], devUsers = [] } = global.RyChatBot.config || {};
				const isAllowed = adminBot.includes(event.userID) || devUsers.includes(event.userID);

				// 🗑️ Delete message
				if (del.includes(event.reaction)) {
					if (event.senderID === api.getCurrentUserID()) {
						if (isAllowed) {
							api.unsendMessage(event.messageID);
						}
					}
				}

				// 👟 Kick user
				if (kick.includes(event.reaction)) {
					if (isAllowed) {
						api.removeUserFromGroup(event.senderID, event.threadID, (err) => { 
							if (err) return console.log(err); 
						});
					}
				}
				break;

			case "typ":
				typ();
				break;

			case "presence":
				presence();
				break;

			case "read_receipt":
				read_receipt();
				break;

			default:
				break;
		}
	};
};
