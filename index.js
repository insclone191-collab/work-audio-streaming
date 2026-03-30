const express = require("express");
const { MusicBot } = require("./bot");

const app = express();
app.use(express.json());

const bot = new MusicBot();

// Search nhạc
app.post("/search", async (req, res) => {
  if(!req.body.query) return res.status(400).json({ error: "query required" });
  const results = await bot.search(req.body.query);
  res.json(results);
});

// Play nhạc
app.post("/play", (req, res) => {
  const { videoId } = req.body;
  if(!videoId) return res.status(400).json({ error: "videoId required" });
  bot.play(videoId);
  res.json({ playing: bot.getCurrent(), queue: bot.getQueue() });
});

// Skip/Next
app.post("/next", (req, res) => {
  const next = bot.next();
  res.json({ playing: next, queue: bot.getQueue() });
});

// Stop
app.post("/stop", (req, res) => {
  bot.stop();
  res.json({ stopped: true });
});

// Get queue
app.get("/queue", (req, res) => {
  res.json({ queue: bot.getQueue(), current: bot.getCurrent() });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`MusicBot API running on port ${PORT}`));