const axios = require('axios');

const { getApiBaseUrl } = require("../../func/ryApiBase.js");

module.exports = {
    config: {
        name: "waifu",
        version: "4.1",
        author: "Ry Samir",
        countDown: 5,
        role: 0,
        shortDescription: "Get random anime waifu images",
        category: "ANIME",
        guide: "{pn}"
    },

    onStart: async function ({ api, event }) {
        const { threadID, messageID } = event;
        api.setMessageReaction("🌸", messageID, () => {}, true);

        try {
            const res = await axios.get(`${await getApiBaseUrl()}/api/waifu`);
            const imgUrl = res.data.url;

            const stream = (await axios.get(imgUrl, { responseType: 'stream' })).data;

            api.setMessageReaction("✅", messageID, () => {}, true);
            return api.sendMessage({
                body: "❖ 𝗪𝗔𝗜𝗙𝗨 𝗜𝗠𝗔𝗚𝗘 ❖\n━━━━━━━━━━━━━━━━━━\n",
                attachment: stream
            }, threadID, messageID);

        } catch (error) {
            api.setMessageReaction("❌", messageID, () => {}, true);
            return api.sendMessage("✕ Failed to fetch anime image!", threadID, messageID);
        }
    }
};
