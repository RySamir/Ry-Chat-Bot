const ry = require("axios");
const ryForm = require("form-data");
const ryFs = require("fs-extra");
const ryPath = require("path");

module.exports = {
  config: {
    name: "catbox",
    aliases: ["cb"],
    version: "4.6",
    author: "Ry Samir",
    countDown: 5,
    role: 0,
    shortDescription: "Upload media to Catbox (supports multiple)",
    longDescription: "Upload image/video/audio to Catbox.moe and get direct link",
    category: "UTILITY",
    guide: { en: "Reply to a message containing media with {pn}" }
  },

  onStart: async function ({ api, event }) {
    const ry210 = event.threadID;
    const ryId = event.messageID;
    const ryReply = event.messageReply;

    if (!ryReply || !ryReply.attachments || ryReply.attachments.length === 0) {
      return api.sendMessage("❌ Please reply to an image, video, or audio file.", ry210, ryId);
    }

    const ryFiles = ryReply.attachments.filter(att =>
      ["photo", "animated_image", "video", "audio"].includes(att.type)
    );

    if (ryFiles.length === 0) {
      return api.sendMessage("❌ No valid media found in the replied message.", ry210, ryId);
    }

    api.setMessageReaction("⏳", ryId, () => {}, true);

    const ryCache = ryPath.join(__dirname, "cache");
    if (!ryFs.existsSync(ryCache)) ryFs.mkdirSync(ryCache, { recursive: true });

    try {
      const ryResults = await Promise.all(
        ryFiles.map(async (att, i) => {
          const ryExt = att.type === "photo" ? "jpg" : att.type === "video" ? "mp4" : "mp3";
          const ryFile = ryPath.join(ryCache, `nx_catbox_${Date.now()}_${i}.${ryExt}`);

          try {
            const ryGet = await ry({
              method: "GET",
              url: att.url,
              responseType: "stream",
              headers: { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36" }
            });

            const ryWriter = ryFs.createWriteStream(ryFile);
            ryGet.data.pipe(ryWriter);

            await new Promise((resolve, reject) => {
              ryWriter.on("finish", resolve);
              ryWriter.on("error", reject);
            });

            const ryData = new ryForm();
            ryData.append("reqtype", "fileupload");
            ryData.append("fileToUpload", ryFs.createReadStream(ryFile));

            const ryRes = await ry.post("https://catbox.moe/user/api.php", ryData, {
              headers: {
                ...ryData.getHeaders(),
                "User-Agent": "Ry-Uploader/1.0 (Mozilla/5.0)"
              },
              timeout: 60000
            });

            if (ryFs.existsSync(ryFile)) ryFs.unlinkSync(ryFile);

            if (ryRes.data && ryRes.data.startsWith("https://")) {
              return { success: true, url: ryRes.data.trim() };
            }
            return { success: false };

          } catch (err) {
            if (ryFs.existsSync(ryFile)) {
              try { ryFs.unlinkSync(ryFile); } catch {}
            }
            return { success: false };
          }
        })
      );

      const ryOk = ryResults.filter(r => r.success);

      if (ryOk.length === 0) {
        api.setMessageReaction("❌", ryId, () => {}, true);
        return api.sendMessage("❌ All uploads failed. Please try again.", ry210, ryId);
      }

      api.setMessageReaction("✅", ryId, () => {}, true);

      const ryLinks = ryOk.map(r => r.url).join("\n\n");
      return api.sendMessage(ryLinks, ry210, ryId);

    } catch (err) {
      console.error("Ry Catbox Error:", err);
      api.setMessageReaction("❌", ryId, () => {}, true);
      return api.sendMessage("❌ Failed to upload media to Catbox.", ry210, ryId);
    }
  }
};
