const axios = require("axios");

const { getApiBaseUrl } = require("../../func/ryApiBase.js");

module.exports = {
  config: {
    name: "tinyurl",
    aliases: ["tiny"],
    version: "2.1",
    author: "Ry Samir",
    countDown: 5,
    role: 0,
    shortDescription: "Shorten a long URL",
    category: "tools",
    guide: "{pn} [url]"
  },

  onStart: async function ({ api, event, args }) {
    const { threadID, messageID } = event;
    const url = args[0];

    if (!url) {
      return api.sendMessage("Please provide a long URL to shorten!", threadID, messageID);
    }

    const waitMsg = await api.sendMessage("Shortening...", threadID, messageID);

    try {
      const res = await axios.get(`${await getApiBaseUrl()}/api/shorten?url=${encodeURIComponent(url)}`);

      if (res.data.status === true && res.data.shortened) {
        return api.editMessage(res.data.shortened, waitMsg.messageID);
      } else {
        throw new Error();
      }
    } catch (error) {
      return api.editMessage("✕ Failed to shorten URL!", waitMsg.messageID);
    }
  }
};
