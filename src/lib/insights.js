// Aggregation helpers shared by Job Intelligence, Skill Gap Analyzer,
// and the Weekly Coach.

import { profileStems, tagMatches, textToStems } from "./matching.js";

// Keeps only postings whose track matches the user's target job
// (e.g. "ai product manager" vs "clinical application specialist"),
// so each career path gets its own analysis. Falls back to all
// postings when nothing matches, rather than showing an empty page.
export function relevantPostings(profile, postings) {
  if (!profile || !profile.targetJob) return postings;
  const targetStems = textToStems(profile.targetJob);
  const matched = postings.filter((posting) =>
    tagMatches(posting.track, targetStems)
  );
  return matched.length > 0 ? matched : postings;
}

// Given many lists (e.g. each job posting's skills), count how often
// each item appears, most frequent first.
export function countItems(lists) {
  const counts = new Map();
  for (const list of lists) {
    for (const item of list) {
      counts.set(item, (counts.get(item) || 0) + 1);
    }
  }
  return [...counts.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count);
}

// Splits employer-demanded skills into ones the user already shows
// evidence of (profile + resume) and ones they're missing.
export function analyzeSkillGap(profile, postings) {
  const stems = profileStems(profile, { includeResume: true });
  const demanded = countItems(postings.map((posting) => posting.skills));

  const have = [];
  const missing = [];
  for (const skill of demanded) {
    (tagMatches(skill.name, stems) ? have : missing).push(skill);
  }
  return { have, missing, totalPostings: postings.length };
}
