// Rewards: rank titles earned with XP, stars for episode scores, lesson badges, and the text
// people share. Pure, so it's tested in Node.

import { allLessons } from "../../content/curriculum.js";

export const SITE = "https://mekhor-academy.vercel.app/";

// A complete lesson is worth 140 XP (4 steps × 10, plus 100 for passing the episode). The ranks are
// spread across the course, and the top title needs every written lesson, so it moves when a lesson
// is added. Tests check that the top rank is reachable.
export const XP_PER_LESSON = 140;
const READY_LESSONS = allLessons().filter((l) => l.ready).length;
export const RANKS = [
  { xp: 0, title: "Curious Visitor", icon: "🌱" },
  { xp: 1 * XP_PER_LESSON, title: "AI Apprentice", icon: "🔍" },
  { xp: 4 * XP_PER_LESSON, title: "Prompt Explorer", icon: "🧭" },
  { xp: 8 * XP_PER_LESSON, title: "Context Keeper", icon: "📚" },
  { xp: 13 * XP_PER_LESSON, title: "Agent Wrangler", icon: "🤠" },
  { xp: 19 * XP_PER_LESSON, title: "Workflow Architect", icon: "🏗️" },
  { xp: READY_LESSONS * XP_PER_LESSON, title: "Claude Code Master", icon: "🏆" },
];

export function rankFor(xp) {
  let i = 0;
  while (i + 1 < RANKS.length && xp >= RANKS[i + 1].xp) i++;
  const current = RANKS[i];
  const next = RANKS[i + 1] || null;
  const progress = next ? (xp - current.xp) / (next.xp - current.xp) : 1;
  return { ...current, level: i + 1, next, progress };
}

// 3 stars for a perfect test, 2 for a pass, 1 for anything less.
export function starsFor(score, passMark) {
  if (score >= 1) return 3;
  if (score >= passMark) return 2;
  return 1;
}

export function stars(n) {
  return "★".repeat(n) + "☆".repeat(3 - n);
}

// Every lesson has its own badge, named after what was mastered (in its episode file). The score
// sets its level: Gold for a perfect episode, Silver for a pass.
export function badgeFor(badge, score) {
  const gold = score >= 1;
  return { icon: badge.icon, name: badge.name, level: gold ? "Gold" : "Silver", medal: gold ? "🥇" : "🥈", label: `${badge.icon} ${badge.name} (${gold ? "Gold" : "Silver"})` };
}

// What a learner shares. `kind` is "lesson" or "rank". `site` is where the academy is hosted, so
// people who see the post can click and start; it falls back to the repository.
export function shareText({ kind, title, correct, total, rank, badge, site = SITE }) {
  const tail = `\n\nI'm learning AI and Claude Code with mekhor Academy, a free, hands-on course: ${site}`;
  if (kind === "lesson") {
    const earned = badge ? `, earning the badge ${badge.label}` : "";
    return `✅ I just completed "${title}" on mekhor Academy: ${correct}/${total} ${stars(starsFor(correct / total, 0.8))}${earned}\nCurrent rank: ${rank.icon} ${rank.title}${tail}`;
  }
  return `${rank.icon} I've reached the rank "${rank.title}" on mekhor Academy (level ${rank.level} of ${RANKS.length}).${tail}`;
}

// LinkedIn opens its post box with the text filled in; Slack has no share link, so people copy.
export function linkedInUrl(text) {
  return `https://www.linkedin.com/feed/?shareActive=true&text=${encodeURIComponent(text)}`;
}
