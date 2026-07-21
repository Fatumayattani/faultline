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

const challengeCategories = ["science", "history", "code", "media"];

export function calculateScore({ faultCorrect, verificationCorrect, elapsedSeconds, usedHint, mistakes }) {
  const base = 60 + (faultCorrect ? 20 : 0) + (verificationCorrect ? 20 : 0);
  const speedBonus = base === 100 && !usedHint && !mistakes && elapsedSeconds <= 45 ? 10 : 0;
  const hintPenalty = usedHint ? 10 : 0;
  const mistakePenalty = Math.min(20, Math.max(0, mistakes || 0) * 5);
  return Math.max(0, Math.min(110, base + speedBonus - hintPenalty - mistakePenalty));
}

export function normaliseProgress(value) {
  const base = emptyProgress();
  if (!value || typeof value !== "object" || Array.isArray(value)) return base;

  const results = Array.isArray(value.results)
    ? value.results.filter(isStoredResult).slice(-100)
    : [];
  const completedIds = Array.isArray(value.completedIds)
    ? [...new Set(value.completedIds.filter((id) => typeof id === "string" && id.length <= 120))]
    : [];
  const mastery = Object.fromEntries(faultTypes.map((type) => {
    const record = value.mastery?.[type];
    const attempts = toNonNegativeInteger(record?.attempts);
    const correct = Math.min(attempts, toNonNegativeInteger(record?.correct));
    return [type, { correct, attempts }];
  }));
  const rewardedChallengeIdsByDate = normaliseRewardLedger(value.rewardedChallengeIdsByDate, results);

  return {
    totalXp: toNonNegativeInteger(value.totalXp),
    streak: toNonNegativeInteger(value.streak),
    lastPlayedDate: isDateKey(value.lastPlayedDate) ? value.lastPlayedDate : null,
    completedIds,
    results,
    mastery,
    rewardedChallengeIdsByDate,
  };
}

export function completedChallengeOn(progress, challengeId, dateKey) {
  return normaliseProgress(progress).rewardedChallengeIdsByDate[dateKey]?.includes(challengeId) || false;
}

export function applyRoundResult(progressValue, challenge, result, dateKey) {
  const progress = normaliseProgress(progressValue);
  const alreadyEarnedToday = completedChallengeOn(progress, challenge.id, dateKey);
  const yesterday = new Date(`${dateKey}T00:00:00Z`);
  yesterday.setUTCDate(yesterday.getUTCDate() - 1);
  const yesterdayKey = yesterday.toISOString().slice(0, 10);
  const streak = progress.lastPlayedDate === dateKey
    ? progress.streak
    : progress.lastPlayedDate === yesterdayKey ? progress.streak + 1 : 1;
  const record = progress.mastery[challenge.faultType] || { correct: 0, attempts: 0 };
  const score = Math.max(0, Math.min(100, Number(result.score) || 0));
  const earnedXp = alreadyEarnedToday ? 0 : Math.round((challenge.xp * score) / 100);
  const rewardedToday = progress.rewardedChallengeIdsByDate[dateKey] || [];
  const rewardedChallengeIdsByDate = pruneRewardLedger({
    ...progress.rewardedChallengeIdsByDate,
    [dateKey]: alreadyEarnedToday ? rewardedToday : [...rewardedToday, challenge.id],
  });

  return {
    ...progress,
    totalXp: progress.totalXp + earnedXp,
    streak,
    lastPlayedDate: dateKey,
    completedIds: progress.completedIds.includes(challenge.id)
      ? progress.completedIds
      : [...progress.completedIds, challenge.id],
    results: [...progress.results, result].slice(-100),
    rewardedChallengeIdsByDate,
    mastery: {
      ...progress.mastery,
      [challenge.faultType]: {
        attempts: record.attempts + 1,
        correct: record.correct + (result.selectedFaultType === challenge.faultType ? 1 : 0),
      },
    },
  };
}

export function emptyProgress() {
  return {
    totalXp: 0,
    streak: 0,
    lastPlayedDate: null,
    completedIds: [],
    results: [],
    rewardedChallengeIdsByDate: {},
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
  if (!challenge.title) errors.push("Missing title");
  if (!challengeCategories.includes(challenge.category)) errors.push("Unknown category");
  if (!Number.isInteger(challenge.difficulty) || challenge.difficulty < 1 || challenge.difficulty > 5) errors.push("difficulty must be 1-5");
  if (!Number.isFinite(challenge.xp) || challenge.xp <= 0) errors.push("xp must be a positive number");
  if (!challenge.question) errors.push("Missing question");
  if (!Array.isArray(challenge.answerA) || challenge.answerA.length !== 3) errors.push("answerA must contain exactly 3 sentences");
  if (!Array.isArray(challenge.answerB) || challenge.answerB.length !== 3) errors.push("answerB must contain exactly 3 sentences");
  if (challenge.answerA?.some((sentence) => typeof sentence !== "string" || !sentence.trim())) errors.push("answerA sentences must be non-empty strings");
  if (challenge.answerB?.some((sentence) => typeof sentence !== "string" || !sentence.trim())) errors.push("answerB sentences must be non-empty strings");
  if (!["A", "B"].includes(challenge.flawedAnswer)) errors.push("flawedAnswer must be A or B");
  if (!Number.isInteger(challenge.faultySentenceIndex) || challenge.faultySentenceIndex < 0 || challenge.faultySentenceIndex > 2) errors.push("faultySentenceIndex must be 0-2");
  if (!faultTypes.includes(challenge.faultType)) errors.push("Unknown faultType");
  if (!Array.isArray(challenge.verificationOptions) || challenge.verificationOptions.length !== 4) errors.push("verificationOptions must contain 4 choices");
  if (challenge.verificationOptions && new Set(challenge.verificationOptions).size !== challenge.verificationOptions.length) errors.push("verificationOptions must be unique");
  if (!challenge.verificationOptions?.includes(challenge.verificationStrategy)) errors.push("verificationOptions must include the correct strategy");
  if (!challenge.explanation) errors.push("Missing explanation");
  if (!challenge.clue) errors.push("Missing clue");
  if (!challenge.sourceLabel || !challenge.sourceUrl || !challenge.sourceExcerpt) errors.push("Source grounding is incomplete");
  if (challenge.sourceUrl && challenge.sourceUrl !== "#local-source" && !isHttpUrl(challenge.sourceUrl)) errors.push("sourceUrl must use http or https");
  return errors;
}

function toNonNegativeInteger(value) {
  const number = Number(value);
  return Number.isFinite(number) ? Math.max(0, Math.floor(number)) : 0;
}

function isDateKey(value) {
  return typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value);
}

function isStoredResult(value) {
  return Boolean(value && typeof value === "object"
    && typeof value.challengeId === "string"
    && typeof value.completedAt === "string"
    && !Number.isNaN(Date.parse(value.completedAt)));
}

function normaliseRewardLedger(value, legacyResults) {
  const ledger = {};
  if (value && typeof value === "object" && !Array.isArray(value)) {
    for (const [dateKey, ids] of Object.entries(value)) {
      if (!isDateKey(dateKey) || !Array.isArray(ids)) continue;
      ledger[dateKey] = [...new Set(ids.filter((id) => typeof id === "string" && id.length <= 120))];
    }
  }

  for (const result of legacyResults) {
    const dateKey = result.completedAt.slice(0, 10);
    if (!isDateKey(dateKey)) continue;
    const ids = ledger[dateKey] || [];
    if (!ids.includes(result.challengeId)) ledger[dateKey] = [...ids, result.challengeId];
  }
  return pruneRewardLedger(ledger);
}

function pruneRewardLedger(ledger) {
  return Object.fromEntries(Object.entries(ledger).sort(([a], [b]) => b.localeCompare(a)).slice(0, 32));
}

function isHttpUrl(value) {
  try {
    return ["http:", "https:"].includes(new URL(value).protocol);
  } catch {
    return false;
  }
}
