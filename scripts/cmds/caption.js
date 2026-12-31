const axios = require("axios");

const { getApiBaseUrl } = require("../../func/ryApiBase.js");

module.exports = {
  config: {
    name: "caption",
    version: "2.7",
    author: "Ry Samir",
    countDown: 2,
    role: 0,
    shortDescription: "Get random captions",
    longDescription: "Fetch captions from various categories",
    category: "FUN & SOCIAL",
    guide: "{pn} <category>"
  },

  onStart: async function ({ api, event, args }) {
    const { threadID, messageID } = event;
    const category = args[0]?.toLowerCase();
    
    const categories = {
      "love": { icon: "❤️", font: "𝐥𝐨𝐯𝐞" },
      "sad": { icon: "😿", font: "𝐬𝐚𝐝" },
      "funny": { icon: "😹", font: "𝐟𝐮𝐧𝐧𝐲" },
      "attitude": { icon: "🗿", font: "𝐚𝐭𝐭𝐢𝐭𝐮𝐝𝐞" },
      "islamic": { icon: "🕌", font: "𝐢𝐬𝐥𝐚𝐦𝐢𝐜" }
    };

    if (!category || !categories[category]) {
      let msg = "✨ 𝗔𝘃𝗮𝗶𝗹𝗮𝗯𝗹𝗲 𝗖𝗮𝘁𝗲𝗴𝗼𝗿𝗶𝗲𝘀 ✨\n\n";
      for (const key in categories) {
        msg += `${categories[key].icon} ${categories[key].font}\n`;
      }
      msg += "\nUsage: /caption <category>";
      return api.sendMessage(msg, threadID, messageID);
    }

    try {
      api.setMessageReaction("🔍", messageID, () => {}, true);
      
      const base = await getApiBaseUrl();
      const apiUrl = `${base}/api/caption?category=${encodeURIComponent(category)}`;
      
      const res = await axios.get(apiUrl, { 
        timeout: 15000,
        validateStatus: () => true 
      });
      
      let json = res.data;
      if (typeof json === "string") {
        try { json = JSON.parse(json); } catch (e) {}
      }

      if (!json?.status || !json?.caption) {
        throw new Error(json?.message || "Failed to get caption");
      }

      const caption = json.caption;

      const responseMsg = `『 ${category.toUpperCase()} CAPTION 』\n\n${caption}\n\n${categories[category].icon}━━━━━━━✨━━━━━━━${categories[category].icon}`;
      
      api.setMessageReaction("✅", messageID, () => {}, true);
      return api.sendMessage(responseMsg, threadID, messageID);
    } catch (error) {
      api.setMessageReaction("❌", messageID, () => {}, true);
      return api.sendMessage("❌ Error fetching caption. Please try again.", threadID, messageID);
    }
  }
};