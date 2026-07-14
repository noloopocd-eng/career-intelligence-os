// Shared text-matching logic used by every feature that compares
// the user's profile against opportunities, courses, or job skills.

// Crude "stemmer": chops common word endings so related words match
// (manager / management / managing all become "manag").
// Real search engines use smarter versions (e.g. the Porter stemmer);
// this tiny one is good enough for our MVP.
const SUFFIXES = ["ments", "ment", "ings", "ing", "ions", "ion", "ers", "er", "s"];

export function stemWord(word) {
  let w = word;
  for (const suffix of SUFFIXES) {
    if (w.length - suffix.length >= 3 && w.endsWith(suffix)) {
      w = w.slice(0, -suffix.length);
      break;
    }
  }
  if (w.length > 3 && w.endsWith("e")) w = w.slice(0, -1);
  // Stems shorter than 4 letters collide too easily ("career" and "care"
  // would both become "car"), so keep the original word instead.
  return w.length >= 4 ? w : word;
}

// Turns any text into a Set of stemmed words for fast lookups.
export function textToStems(text) {
  return new Set(
    (text || "")
      .toLowerCase()
      .split(/[^a-z]+/)
      .filter((word) => word.length > 1)
      .map(stemWord)
  );
}

// A tag like "product management" matches when EVERY one of its words
// (stemmed) appears somewhere in the user's text.
export function tagMatches(tag, stems) {
  const words = tag
    .toLowerCase()
    .split(/[^a-z]+/)
    .filter((word) => word.length > 1);
  return words.length > 0 && words.every((word) => stems.has(stemWord(word)));
}

// Relevance score = how many of the item's tags the profile matches.
export function matchScore(tags, stems) {
  let score = 0;
  for (const tag of tags) {
    if (tagMatches(tag, stems)) score += 1;
  }
  return score;
}

export function profileStems(profile, { includeResume = false } = {}) {
  if (!profile) return new Set();
  let text = `${profile.targetJob} ${profile.currentJob} ${profile.skills}`;
  if (includeResume) text += ` ${profile.resumeText || ""}`;
  return textToStems(text);
}
