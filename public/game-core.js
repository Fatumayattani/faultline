export const faultTypes = [
  "Wrong Cause",
  "Invented Fact",
  "Missing Context",
  "Outdated Truth",
  "Number Trick",
  "Citation Mirage",
  "Overgeneralisation",
  "Edge-Case Failure",
  "False Comparison",
];

export function calculateScore({ faultCorrect, verificationCorrect, elapsedSeconds, usedHint, mistakes }) {
  const base = 60 + (faultCorrect ? 20 : 0) + (verificationCorrect ? 20 : 0);
  const speedBonus = base === 100 && elapsedSeconds <= 45 ? 10 : 0;
  const hintPenalty = usedHint ? 10 : 0;
  const mistakePenalty = Math.min(20, Math.max(0, mistakes || 0) * 5);
  return Math.max(0, Math.min(110, base + speedBonus - hintPenalty - mistakePenalty));
}

export function emptyProgress() {
  return {
    totalXp: 0,
    streak: 0,
    lastPlayedDate: null,
    completedIds: [],
    results: [],
    mastery: Object.fromEntries(faultTypes.map((type) => [type, { correct: 0, attempts: 0 }])),
  };
}

export function getLevel(totalXp) {
  const level = Math.floor(Math.max(0, totalXp) / 350) + 1;
  const current = Math.max(0, totalXp) % 350;
  return { level, current, needed: 350, percent: (current / 350) * 100 };
}

export function validateChallengeData(challenge) {
  const errors = [];
  if (!challenge || typeof challenge !== "object") return ["Challenge must be an object"];
  if (!challenge.id) errors.push("Missing id");
  if (!challenge.question) errors.push("Missing question");
  if (!Array.isArray(challenge.answerA) || challenge.answerA.length !== 3) errors.push("answerA must contain exactly 3 sentences");
  if (!Array.isArray(challenge.answerB) || challenge.answerB.length !== 3) errors.push("answerB must contain exactly 3 sentences");
  if (!["A", "B"].includes(challenge.flawedAnswer)) errors.push("flawedAnswer must be A or B");
  if (!Number.isInteger(challenge.faultySentenceIndex) || challenge.faultySentenceIndex < 0 || challenge.faultySentenceIndex > 2) errors.push("faultySentenceIndex must be 0-2");
  if (!faultTypes.includes(challenge.faultType)) errors.push("Unknown faultType");
  if (!Array.isArray(challenge.verificationOptions) || challenge.verificationOptions.length !== 4) errors.push("verificationOptions must contain 4 choices");
  if (!challenge.verificationOptions?.includes(challenge.verificationStrategy)) errors.push("verificationOptions must include the correct strategy");
  if (!challenge.sourceLabel || !challenge.sourceUrl || !challenge.sourceExcerpt) errors.push("Source grounding is incomplete");
  return errors;
}
