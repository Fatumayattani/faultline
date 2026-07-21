import { faultTypes, validateChallengeData } from "./game-core.js";

export const verificationStrategies = [
  "Check the original source",
  "Look for a counterexample",
  "Inspect the denominator",
  "Run the code",
  "Check the date",
  "Compare independent sources",
];

export function splitLines(value) {
  return String(value || "")
    .split(/\r?\n/)
    .map((item) => item.trim())
    .filter(Boolean);
}

export function verificationOptionsFor(correctStrategy) {
  const fallbacks = verificationStrategies.filter((item) => item !== correctStrategy);
  const options = [correctStrategy, ...fallbacks.slice(0, 3)];
  const seed = [...String(correctStrategy)].reduce((sum, character) => sum + character.charCodeAt(0), 0);
  return options
    .map((item, index) => ({ item, weight: (seed + item.length * 17 + index * 11) % 97 }))
    .sort((a, b) => a.weight - b.weight)
    .map(({ item }) => item);
}

export function buildCreatorChallenge(values, id = `local-${Date.now()}`) {
  const answerA = splitLines(values.answerA);
  const answerB = splitLines(values.answerB);
  const verificationStrategy = String(values.verificationStrategy || "").trim();
  const sourceUrl = normaliseSourceUrl(values.sourceUrl);

  const challenge = {
    id,
    title: String(values.title || "").trim(),
    category: String(values.category || "science").trim(),
    difficulty: Number(values.difficulty || 1),
    question: String(values.question || "").trim(),
    answerA,
    answerB,
    flawedAnswer: String(values.flawedAnswer || "B").trim(),
    faultySentenceIndex: Number(values.faultySentenceIndex || 1) - 1,
    faultType: String(values.faultType || "").trim(),
    verificationStrategy,
    verificationOptions: verificationOptionsFor(verificationStrategy),
    explanation: String(values.explanation || "").trim(),
    clue: String(values.clue || "").trim(),
    sourceLabel: String(values.sourceLabel || "Teacher-provided source").trim(),
    sourceUrl,
    sourceExcerpt: String(values.sourceExcerpt || "").trim(),
    xp: 100,
  };

  const errors = validateChallengeData(challenge);

  if (!challenge.title) errors.push("Add a short challenge title");
  if (!challenge.question) errors.push("Add the question learners will inspect");
  if (!Number.isInteger(challenge.difficulty) || challenge.difficulty < 1 || challenge.difficulty > 5) errors.push("Difficulty must be between 1 and 5");
  if (!faultTypes.includes(challenge.faultType)) errors.push("Choose a supported fault type");
  if (!verificationStrategies.includes(challenge.verificationStrategy)) errors.push("Choose a supported verification move");
  if (answerA.some((sentence) => sentence.length < 8) || answerB.some((sentence) => sentence.length < 8)) errors.push("Each answer sentence should be meaningful, not a fragment");
  if (answerA.join(" ") === answerB.join(" ")) errors.push("Answer A and Answer B must differ");
  if (challenge.explanation.length < 20) errors.push("Add a clear explanation of why the selected sentence fails");
  if (challenge.clue.length < 8) errors.push("Add a useful clue that does not reveal the answer");
  if (challenge.sourceExcerpt.length < 20) errors.push("Add a short evidence excerpt or paraphrase");

  return { challenge, errors: [...new Set(errors)] };
}

export function challengeToFormValues(challenge) {
  return {
    title: challenge.title,
    category: challenge.category,
    difficulty: challenge.difficulty,
    question: challenge.question,
    answerA: challenge.answerA.join("\n"),
    answerB: challenge.answerB.join("\n"),
    flawedAnswer: challenge.flawedAnswer,
    faultySentenceIndex: challenge.faultySentenceIndex + 1,
    faultType: challenge.faultType,
    verificationStrategy: challenge.verificationStrategy,
    explanation: challenge.explanation,
    clue: challenge.clue,
    sourceLabel: challenge.sourceLabel,
    sourceUrl: challenge.sourceUrl === "#local-source" ? "" : challenge.sourceUrl,
    sourceExcerpt: challenge.sourceExcerpt,
  };
}

function normaliseSourceUrl(value) {
  const raw = String(value || "").trim();
  if (!raw) return "#local-source";
  try {
    const parsed = new URL(raw);
    return ["http:", "https:"].includes(parsed.protocol) ? parsed.toString() : "#local-source";
  } catch {
    return "#local-source";
  }
}
