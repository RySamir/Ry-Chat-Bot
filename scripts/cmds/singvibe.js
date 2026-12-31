const axios = require("axios");
const fs = require("fs-extra");
const path = require("path");

const { getApiBaseUrl } = require("../../func/ryApiBase.js");

module.exports = {
  config: {
    name: "singvibe",
    aliases: ["sing-vibe", "gan"],
    version: "1.0",
    author: "Ry Samir",
    countDown: 5,
    role: 0,
    shortDescription: "Random Singing Vibe Audio",
    longDescription: "Fetch a random singing vibe audio clip from the API",
    category: "media",
    guide: { en: "{pn}" }
  },

  onStart: async function ({ api, event }) {
    const { threadID, messageID } = event;
    let outPath = null;

    try {
      api.setMessageReaction("🎵", messageID, () => {}, true);

      const base = await getApiBaseUrl();
      let audioData = null;
      let success = false;
      let attempts = 0;
      const maxAttempts = 5;

      while (!success && attempts < maxAttempts) {
        attempts++;
        try {
          const apiUrl = `${base}/api/category?name=voice_sing_vibe`;
          const res = await axios.get(apiUrl, {
            timeout: 20000,
            headers: { "User-Agent": "Mozilla/5.0" }
          });

          if (!res.data || !res.data.status || !res.data.data) {
            throw new Error("Invalid API response");
          }

          const audioUrl = res.data.data;

          const audioRes = await axios.get(audioUrl, {
            responseType: "arraybuffer",
            timeout: 30000,
            headers: { "User-Agent": "Mozilla/5.0" }
          });

          if (audioRes.data.byteLength > 0) {
            audioData = audioRes.data;
            success = true;
          } else {
            throw new Error("Empty audio file");
          }
        } catch (e) {
          console.log(`Attempt ${attempts} failed: ${e.message}`);
          if (attempts >= maxAttempts) {
            throw new Error("Failed to fetch audio after multiple attempts.");
          }
          await new Promise(r => setTimeout(r, 1500));
        }
      }

      const cacheDir = path.join(__dirname, "cache");
      await fs.ensureDir(cacheDir);
      outPath = path.join(cacheDir, `singvibe_${Date.now()}.mp3`);
      await fs.writeFile(outPath, Buffer.from(audioData));

      api.setMessageReaction("💋", messageID, () => {}, true);

      const msg = `🎶 𝓗𝓮𝓻𝓮 𝓲𝓼 𝔂𝓸𝓾𝓻 𝓬𝓾𝓽𝓮 𝓼𝓸𝓷𝓰 💋`;

      return api.sendMessage({
        body: msg,
        attachment: fs.createReadStream(outPath)
      }, threadID, async () => {
        if (outPath && fs.existsSync(outPath)) await fs.unlink(outPath);
      }, messageID);

    } catch (err) {
      console.error(err);
      if (outPath && fs.existsSync(outPath)) await fs.unlink(outPath);
      api.setMessageReaction("❌", messageID, () => {}, true);
      return api.sendMessage("❌ Failed to fetch audio. Please try again later.", threadID, messageID);
    }
  }
};
