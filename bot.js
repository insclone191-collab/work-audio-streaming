const ytSearch = require("yt-search");

class MusicBot {
  constructor() {
    this.queue = [];
    this.current = null;
  }

  async search(query) {
    const r = await ytSearch(query);
    return r.videos.slice(0, 5).map(v => ({
      id: v.videoId,
      title: v.title,
      url: v.url,
      duration: v.timestamp
    }));
  }

  play(videoId) {
    if(videoId) this.queue.unshift(videoId);
    this.next(); // auto play next if idle
  }

  next() {
    this.current = this.queue.shift() || null;
    return this.current;
  }

  stop() {
    this.current = null;
  }

  getQueue() {
    return this.queue;
  }

  getCurrent() {
    return this.current;
  }
}

module.exports = { MusicBot };