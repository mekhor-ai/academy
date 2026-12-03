// Episode for "Tokens, caching and cost": The Clock That Cost a Fortune. Everyone here is made up.
import { cast } from "./cast.js";

export default {
  lesson: "caching-and-cost",
  title: "The Clock That Cost a Fortune",
  intro: "Lina from finance is back, holding another bill: the team's AI costs jumped overnight, and nobody changed how they work. Or did they? Watch closely: afterwards, you'll help find the culprit.",
  pass: 0.8,
  badge: { icon: "🗃️", name: "Cache Saver" },
  set: [{ type: "desk", id: "ben-desk", x: 340 }, { type: "door" }],
  cast: cast("ben", "lina", "priya"),
  beats: [
    { time: "09:40", do: [{ actor: "ben", at: 200, face: "right", pose: "type", mood: "happy" }], narrate: "Thursday, 9:40. Last week, Ben added a little script that keeps the team's CLAUDE.md fresh. Very helpful. Supposedly." },
    { do: [{ actor: "lina", enter: "door", walk: 600, face: "left", pose: "hips", mood: "angry" }] },
    { say: "lina", mood: "angry", pose: "hips", bubble: "shout", fx: "anger", shake: true, text: "Ben! The AI bill tripled since last Tuesday. Same people, same work. What changed?" },
    { say: "ben", mood: "thinking", pose: "think", text: "Nothing big... I just added a script that writes the time to the top of CLAUDE.md, so everyone knows it's up to date." },
    { do: [{ actor: "priya", enter: "door", walk: 770, face: "left", pose: "idle", mood: "thinking" }], others: { lina: { face: "right" } } },
    { say: "priya", mood: "thinking", pose: "explain", text: "That's it. Every message sends the whole context again, and most of it is identical to last time.", mark: "repeat" },
    { say: "priya", mood: "neutral", pose: "point", text: "So the provider caches the unchanged start, and serves it much cheaper and faster. Your clock changes the very first line every time.", mark: "cache" },
    { say: "ben", mood: "shocked", pose: "panic", fx: "shout", text: "So the cache never matches, and we pay full price for everything, on every message?!", mark: "stable" },
    { say: "priya", mood: "neutral", pose: "explain", text: "Exactly. Keep the start stable. If Claude needs the date, put it in your message, at the end." },
    { say: "ben", mood: "happy", pose: "type", text: "Script deleted. Let's look at the usage numbers.", screen: { kind: "terminal", title: "/cost", lines: [{ text: "Input: 1.2M tokens · from cache: 1.1M · output: 38k", kind: "ok" }] }, mark: "numbers" },
    { say: "lina", screen: null, mood: "happy", pose: "cheer", text: "Most of it from the cache. That's the bill I like!" },
    { time: "14:10", narrate: "14:10. After a long lunch.", do: [{ actor: "ben", pose: "type", mood: "worried" }] },
    { say: "ben", mood: "worried", pose: "shrug", text: "Strange: my first message after lunch was slower and cost more than the rest.", mark: "expire" },
    { say: "priya", mood: "happy", pose: "explain", text: "The cache only lives for a few minutes after it was last used. After a long break, the first message rebuilds it. That's normal." },
    { say: "lina", mood: "laugh", pose: "cheer", fx: "sparkle", text: "Stable start, changes at the end, and I'll keep an eye on the cached tokens.", others: { ben: { mood: "happy" }, priya: { mood: "happy", pose: "wave" } } },
    { narrate: "The end. The repeated part of the context is cached. Keep its start stable, and watch your numbers." },
  ],
  questions: [
    { mark: "repeat", covers: ["The repeated part"], q: "What does each new message send to the model, according to Priya?", options: ["Only the new message", "The whole context again, most of it the same as last time", "Just the CLAUDE.md file", "A summary of yesterday"], answer: 1, why: "The context is re-sent every time, which is exactly why caching the repeated part pays off.", concept: "Repeated context" },
    { mark: "cache", covers: ["Prompt caching"], q: "What does prompt caching do?", options: ["Saves your files to the cloud", "Speeds up your internet", "Serves the unchanged start of the context from a cache, much cheaper and faster", "Deletes old messages"], answer: 2, why: "The provider caches the stable prefix; Claude Code uses it automatically.", concept: "Prompt caching" },
    { mark: "stable", covers: ["Keep the start stable"], q: "Why did Ben's clock make every message expensive?", options: ["It changed the very start of the context every time, so the cache never matched", "Clocks use a lot of tokens", "The script was slow", "Times are secret"], answer: 0, why: "Change something near the top and everything after it must be processed fresh.", concept: "Stable start" },
    { mark: "expire", covers: ["Caches expire"], q: "Why was Ben's first message after lunch slower and costlier?", options: ["Lunch makes AI slower", "The cache had expired during the long break, so it was rebuilt", "Someone changed CLAUDE.md", "It was a bigger question"], answer: 1, why: "Caches live for a few minutes after their last use; then the first message pays to rebuild.", concept: "Cache lifetime" },
    { mark: "numbers", covers: ["Watch the numbers"], q: "What told them the fix worked?", options: ["Lina's feeling", "The office got quieter", "Claude said thank you", "The usage numbers: most input tokens came from the cache"], answer: 3, why: "Check your usage (for example `/cost`): input, cached and output tokens.", concept: "Usage numbers" },
  ],
};
