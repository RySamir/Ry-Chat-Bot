// Ry Samir API hub — bundled in the bot so apis.json commands work
// without any external author's server. Local data + public API proxies.
const express = require("express");
const router = express.Router();

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const shuffle = (arr) => arr.map(v => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map(v => v[1]);

async function jget(url, ms = 15000) {
  const r = await fetch(url, { signal: AbortSignal.timeout(ms), headers: { "User-Agent": "RyChatBot/1.0" } });
  if (!r.ok) throw new Error("upstream " + r.status);
  return r.json();
}
async function streamUrl(res, url, type) {
  const r = await fetch(url, { signal: AbortSignal.timeout(60000), headers: { "User-Agent": "Mozilla/5.0" } });
  if (!r.ok) throw new Error("upstream " + r.status);
  res.setHeader("Content-Type", type || r.headers.get("content-type") || "application/octet-stream");
  res.send(Buffer.from(await r.arrayBuffer()));
}
const fail = (res, msg) => res.json({ status: false, message: msg || "API error, try again" });

const CAPTIONS = {
  love: ["Love is not about possession, it is about appreciation.", "You are my today and all of my tomorrows.", "In your smile I see something more beautiful than stars."],
  sad: ["Some days are heavy, but they pass.", "Silence is the loudest cry.", "Broken hearts still beat, just slower."],
  funny: ["I am not lazy, I am on energy saving mode.", "My bed is a magical place where I suddenly remember everything.", "Common sense is not so common."],
  attitude: ["I do not follow trends, I set them.", "Silent moves, loud results.", "Born to express, not to impress."],
  islamic: ["Indeed, with hardship comes ease. (94:6)", "Allah does not burden a soul beyond what it can bear. (2:286)", "So remember Me, I will remember you. (2:152)"]
};
router.get("/api/caption", (req, res) => {
  const cat = String(req.query.category || "love").toLowerCase();
  const list = CAPTIONS[cat] || CAPTIONS.love;
  res.json({ status: true, caption: pick(list), category: cat });
});

router.get("/api/cat", async (req, res) => {
  try {
    if (req.query.list) return res.json({ status: true, total_images: "1000+" });
    const d = await jget("https://api.thecatapi.com/v1/images/search");
    res.json({ status: true, url: d[0].url });
  } catch (e) { fail(res, "Cat API busy"); }
});

const EMOJI = { "😀": "Grinning Face", "😂": "Face with Tears of Joy", "😍": "Smiling Face with Heart-Eyes", "😢": "Crying Face", "😡": "Enraged Face", "🥺": "Pleading Face", "😎": "Smiling Face with Sunglasses", "🤔": "Thinking Face", "👍": "Thumbs Up", "❤️": "Red Heart", "🔥": "Fire", "🎉": "Party Popper", "🙏": "Folded Hands", "😴": "Sleepy Face", "🤣": "Rolling on the Floor Laughing", "😘": "Face Blowing a Kiss" };
router.get("/api/mean", (req, res) => {
  const emoji = String(req.query.emoji || "");
  const name = EMOJI[emoji] || "Emoji";
  res.json({ status: true, data: { emoji, meaning: { name, mean: name } } });
});

function quizReply(res, q) {
  const options = shuffle([q.answer, ...q.wrong]);
  const letter = "ABCD"[options.indexOf(q.answer)];
  res.json({ status: true, question: q.question, options, answer: letter, correct_text: q.answer, author: "Ry Samir" });
}
const FF = [
  { question: "Which character has the 'Drop the Bass' skill in Free Fire?", answer: "Alok", wrong: ["Kelly", "Hayato", "Moco"] },
  { question: "How many players are in a Free Fire Battle Royale match?", answer: "50", wrong: ["100", "40", "60"] },
  { question: "Which weapon is a sniper rifle in Free Fire?", answer: "AWM", wrong: ["MP40", "M1887", "AK"] },
  { question: "What is the name of the Free Fire map with a clock tower?", answer: "Bermuda", wrong: ["Purgatory", "Kalahari", "Alpine"] }
];
router.get("/api/ffquiz", (req, res) => quizReply(res, pick(FF)));

const IQ = [
  { question: "How many Surahs are in the Holy Quran?", answer: "114", wrong: ["110", "120", "99"] },
  { question: "In which month do Muslims fast?", answer: "Ramadan", wrong: ["Shawwal", "Muharram", "Rajab"] },
  { question: "How many times a day is Salah obligatory?", answer: "5", wrong: ["3", "4", "6"] },
  { question: "What is the first Surah of the Quran?", answer: "Al-Fatiha", wrong: ["Al-Baqarah", "Ya-Sin", "Al-Ikhlas"] }
];
router.get("/api/iquiz", (req, res) => {
  if (req.query.list) return res.json({ status: true, total_questions: IQ.length, author: "Ry Samir" });
  const q = pick(IQ);
  const options = shuffle([q.answer, ...q.wrong]);
  res.json({ status: true, question: q.question, options, answer: "ABCD"[options.indexOf(q.answer)], correct_text: q.answer, total_questions: IQ.length, author: "Ry Samir" });
});

const BNQ = [
  { question: "বাংলাদেশের রাজধানী কোনটি?", answer: "ঢাকা", wrong: ["চট্টগ্রাম", "খুলনা", "রাজশাহী"] },
  { question: "বাংলাদেশের জাতীয় ফুল কোনটি?", answer: "শাপলা", wrong: ["গোলাপ", "জবা", "সূর্য"] },
  { question: "বাংলাদেশ স্বাধীন হয় কোন সালে?", answer: "1971", wrong: ["1952", "1947", "1990"] }
];
router.get("/api/quiz", async (req, res) => {
  const category = String(req.query.category || "bn").toLowerCase();
  if (req.query.list) return res.json({ status: true, total_questions: BNQ.length + 100, author: "Ry Samir", by_category: { bn: BNQ.length, en: 100, math: 100 }, category });
  try {
    if (category === "en") {
      const d = await jget("https://opentdb.com/api.php?amount=1&type=multiple");
      const r = d.results[0];
      const dec = (s) => s.replace(/&quot;/g, '"').replace(/&#039;/g, "'").replace(/&amp;/g, "&");
      return quizReply(res, { question: dec(r.question), answer: dec(r.correct_answer), wrong: r.incorrect_answers.map(dec) });
    }
    if (category === "math") {
      const a = 2 + Math.floor(Math.random() * 50), b = 2 + Math.floor(Math.random() * 50);
      return quizReply(res, { question: `${a} + ${b} = ?`, answer: String(a + b), wrong: [String(a + b + 1), String(a + b - 2), String(a + b + 10)] });
    }
    quizReply(res, pick(BNQ));
  } catch (e) { quizReply(res, pick(BNQ)); }
});

router.get("/api/game", (req, res) => {
  const level = String(req.query.level || "easy").toLowerCase();
  const max = level === "hard" ? 200 : level === "medium" ? 100 : 30;
  const ops = ["+", "-", "*"];
  const op = pick(ops);
  let a = 2 + Math.floor(Math.random() * max), b = 2 + Math.floor(Math.random() * (op === "*" ? 12 : max));
  if (op === "-" && b > a) [a, b] = [b, a];
  const answer = op === "+" ? a + b : op === "-" ? a - b : a * b;
  const options = shuffle([answer, answer + 1, answer - 2, answer + 10].map(String));
  res.json({ status: true, question: `${a} ${op} ${b}`, answer: String(answer), options });
});

router.get("/api/flaggame", async (req, res) => {
  try {
    const all = await jget("https://restcountries.com/v3.1/all?fields=name,flags");
    const four = shuffle(all.filter(c => c.flags && c.flags.png)).slice(0, 4);
    const correct = pick(four);
    res.json({ status: true, options: four.map(c => c.name.common), flag_image: correct.flags.png, correct_answer: correct.name.common });
  } catch (e) { fail(res, "Flag game busy"); }
});

const FONT_MAPS = [
  ["Bold", "𝗔𝗕𝗖𝗗𝗘𝗙𝗚𝗛𝗜𝗝𝗞𝗟𝗠𝗡𝗢𝗣𝗤𝗥𝗦𝗧𝗨𝗩𝗪𝗫𝗬𝗭𝗮𝗯𝗰𝗱𝗲𝗳𝗴𝗵𝗶𝗷𝗸𝗹𝗺𝗻𝗼𝗽𝗾𝗿𝘀𝘁𝘂𝘃𝘄𝘅𝘆𝘇"],
  ["Italic", "𝘈𝘉𝘊𝘋𝘌𝘍𝘎𝘏𝘐𝘑𝘒𝘓𝘔𝘕𝘖𝘗𝘘𝘙𝘚𝘛𝘜𝘝𝘞𝘟𝘠𝘡𝘢𝘣𝘤𝘥𝘦𝘧𝘨𝘩𝘪𝘫𝘬𝘭𝘮𝘯𝘰𝘱𝘲𝘳𝘴𝘵𝘶𝘷𝘸𝘹𝘺𝘻"],
  ["Mono", "𝙰𝙱𝙲𝙳𝙴𝙵𝙶𝙷𝙸𝙹𝙺𝙻𝙼𝙽𝙾𝙿𝚀𝚁𝚂𝚃𝚄𝚅𝚆𝚇𝚈𝚉𝚊𝚋𝚌𝚍𝚎𝚏𝚐𝚑𝚒𝚓𝚔𝚕𝚖𝚗𝚘𝚙𝚚𝚛𝚜𝚝𝚞𝚟𝚠𝚡𝚢𝚣"]
];
const ABC = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
function styled(text, map) {
  const chars = [...map];
  return [...String(text)].map(c => { const i = ABC.indexOf(c); return i >= 0 ? chars[i] : c; }).join("");
}
router.get("/api/font", (req, res) => {
  const text = String(req.query.text || "Ry Samir");
  const style = String(req.query.style || "List");
  if (style.toLowerCase() === "list") {
    const previews = {};
    FONT_MAPS.forEach(([name, map], i) => { previews[i + 1] = styled(text, map); });
    return res.json({ status: true, previews });
  }
  const idx = parseInt(style, 10) - 1;
  if (!FONT_MAPS[idx]) return res.json({ status: false, message: "Invalid style" });
  res.json({ status: true, result: styled(text, FONT_MAPS[idx][1]) });
});

const GIF_CATS = ["hug", "kiss", "slap", "pat", "cuddle", "dance", "happy", "wink", "smile", "wave"];
router.get("/api/gif", async (req, res) => {
  const reaction = String(req.query.reaction || "").toLowerCase();
  if (!GIF_CATS.includes(reaction)) return res.json({ status: false, available_categories: GIF_CATS });
  try {
    const d = await jget(`https://api.waifu.pics/sfw/${reaction === "dance" ? "dance" : reaction}`);
    res.json({ status: true, data: { url: d.url } });
  } catch (e) { res.json({ status: false, available_categories: GIF_CATS }); }
});

router.get("/api/github", async (req, res) => {
  try {
    const user = encodeURIComponent(String(req.query.user || ""));
    const p = await jget(`https://api.github.com/users/${user}`);
    let repos = [];
    try { repos = await jget(`https://api.github.com/users/${user}/repos?sort=updated&per_page=5`); } catch (_) {}
    res.json({ status: true, profile: { name: p.name || p.login, username: p.login, bio: p.bio || "", followers: p.followers, public_repos: p.public_repos, link: p.html_url, avatar: p.avatar_url },
      top_repositories: repos.map(r => ({ repo_name: r.name, stars: r.stargazers_count, forks: r.forks_count, language: r.language || "", url: r.html_url })) });
  } catch (e) { fail(res, "GitHub user not found"); }
});

router.get("/api/ibb", async (req, res) => {
  try {
    const image = String(req.query.image || "");
    const body = new URLSearchParams({ reqtype: "urlupload", userhash: "", file: image });
    const r = await fetch("https://catbox.moe/user/api.php", { method: "POST", body, signal: AbortSignal.timeout(30000) });
    const url = (await r.text()).trim();
    if (!/^https?:\/\//.test(url)) throw new Error("upload failed");
    res.json({ status: true, data: { display_url: url, url } });
  } catch (e) { fail(res, "Upload failed"); }
});

router.get("/api/lyrics", async (req, res) => {
  try {
    const song = encodeURIComponent(String(req.query.song || ""));
    const d = await jget(`https://lrclib.net/api/search?q=${song}`);
    const hit = (d || []).find(x => x.plainLyrics);
    if (!hit) return fail(res, "Lyrics not found");
    res.json({ status: true, data: { title: hit.trackName, artist: hit.artistName, lyrics: hit.plainLyrics.slice(0, 3500) } });
  } catch (e) { fail(res, "Lyrics not found"); }
});

router.get("/api/meme/list", (req, res) => res.json({ status: true, total: "1000+" }));
router.get("/api/meme", async (req, res) => {
  try {
    const d = await jget("https://meme-api.com/gimme");
    await streamUrl(res, d.url);
  } catch (e) { fail(res, "Meme busy"); }
});

router.get("/api/scdlv2", async (req, res) => {
  try {
    const q = encodeURIComponent(String(req.query.query || ""));
    const d = await jget(`https://ry-cmd-store.vercel.app/api/proxy/song?q=${q}`, 45000);
    if (!d || !d.mediaUrl) throw new Error("no song");
    await streamUrl(res, d.mediaUrl, "audio/mpeg");
  } catch (e) { res.status(404).json({ status: false, message: "Song not found" }); }
});

router.get("/api/translate", async (req, res) => {
  try {
    const text = String(req.query.text || ""), to = String(req.query.to || "bn");
    const d = await jget(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=auto|${encodeURIComponent(to)}`);
    const tr = d.responseData.translatedText;
    if (!tr || /MYMEMORY WARNING/.test(tr)) return fail(res, "Translate busy, try later");
    res.json({ status: true, translated: tr, from_lang: "auto", to_lang: to });
  } catch (e) { fail(res, "Translate busy"); }
});

const TRUTH = ["What is your biggest fear?", "What is the most embarrassing thing you have done?", "Who is your crush?", "What secret have you never told anyone?"];
const DARE = ["Send a voice message singing a song.", "Change your profile picture for 1 hour.", "Text your best friend 'I love you'.", "Do 20 push-ups now."];
router.get("/api/truthordare", (req, res) => {
  const type = String(req.query.type || "truth").toLowerCase();
  const list = type === "dare" ? DARE : TRUTH;
  res.json({ status: true, result: pick(list), total_available: list.length });
});

router.get("/api/together", (req, res) => res.status(501).json({ status: false, message: "Together image is not available yet" }));
router.get("/api/edit", (req, res) => res.status(501).json({ status: false, message: "Image edit is not available yet" }));

module.exports = router;
