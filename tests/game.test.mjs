import test from "node:test";
import assert from "node:assert/strict";
import {
  applyRoundResult,
  calculateScore,
  completedChallengeOn,
  emptyProgress,
  getLevel,
  normaliseProgress,
} from "../public/game-core.js";

test("perfect fast round earns 110", () => {
  assert.equal(calculateScore({
    faultCorrect: true,
    verificationCorrect: true,
    elapsedSeconds: 30,
    usedHint: false,
    mistakes: 0,
  }), 110);
});

test("hint and mistakes reduce score but never below zero", () => {
  assert.equal(calculateScore({
    faultCorrect: false,
    verificationCorrect: false,
    elapsedSeconds: 100,
    usedHint: true,
    mistakes: 20,
  }), 30);
});

test("speed bonus requires a clean round", () => {
  assert.equal(calculateScore({ faultCorrect: true, verificationCorrect: true, elapsedSeconds: 30, usedHint: true, mistakes: 0 }), 90);
  assert.equal(calculateScore({ faultCorrect: true, verificationCorrect: true, elapsedSeconds: 30, usedHint: false, mistakes: 1 }), 95);
  assert.equal(calculateScore({ faultCorrect: true, verificationCorrect: true, elapsedSeconds: 45, usedHint: false, mistakes: 0 }), 110);
  assert.equal(calculateScore({ faultCorrect: true, verificationCorrect: true, elapsedSeconds: 46, usedHint: false, mistakes: 0 }), 100);
});

test("new progress contains every mastery card", () => {
  const progress = emptyProgress();
  assert.equal(Object.keys(progress.mastery).length, 9);
  assert.equal(progress.totalXp, 0);
});

test("levels advance every 350 XP", () => {
  assert.deepEqual(getLevel(0), { level: 1, current: 0, needed: 350, percent: 0 });
  assert.equal(getLevel(700).level, 3);
  assert.equal(getLevel(875).current, 175);
});

test("progress awards capped XP once per challenge per UTC day", () => {
  const challenge = { id: "test", faultType: "Wrong Cause", xp: 80 };
  const firstResult = { challengeId: "test", selectedFaultType: "Wrong Cause", score: 110, completedAt: "2026-07-21T10:00:00.000Z" };
  const first = applyRoundResult(emptyProgress(), challenge, firstResult, "2026-07-21");
  assert.equal(first.totalXp, 80);
  assert.equal(first.streak, 1);
  assert.equal(completedChallengeOn(first, "test", "2026-07-21"), true);

  const replay = applyRoundResult(first, challenge, { ...firstResult, completedAt: "2026-07-21T11:00:00.000Z" }, "2026-07-21");
  assert.equal(replay.totalXp, 80);
  assert.equal(replay.mastery["Wrong Cause"].attempts, 2);

  const nextDay = applyRoundResult(replay, challenge, { ...firstResult, completedAt: "2026-07-22T11:00:00.000Z" }, "2026-07-22");
  assert.equal(nextDay.totalXp, 160);
  assert.equal(nextDay.streak, 2);
});

test("daily reward ledger survives eviction from bounded result history", () => {
  const dateKey = "2026-07-21";
  const target = { id: "target", faultType: "Wrong Cause", xp: 80 };
  const resultFor = (challengeId, completedAt) => ({
    challengeId,
    selectedFaultType: "Wrong Cause",
    score: 100,
    completedAt,
  });
  let progress = applyRoundResult(
    emptyProgress(),
    target,
    resultFor(target.id, `${dateKey}T00:00:00.000Z`),
    dateKey,
  );

  for (let index = 0; index < 105; index += 1) {
    const challenge = { id: `custom-${index}`, faultType: "Wrong Cause", xp: 80 };
    progress = applyRoundResult(
      progress,
      challenge,
      resultFor(challenge.id, `${dateKey}T01:00:00.000Z`),
      dateKey,
    );
  }

  assert.equal(progress.results.length, 100);
  assert.equal(progress.results.some((result) => result.challengeId === target.id), false);
  const xpBeforeReplay = progress.totalXp;

  progress = applyRoundResult(
    progress,
    target,
    resultFor(target.id, `${dateKey}T23:00:00.000Z`),
    dateKey,
  );
  assert.equal(progress.totalXp, xpBeforeReplay);

  progress = applyRoundResult(
    progress,
    target,
    resultFor(target.id, "2026-07-22T01:00:00.000Z"),
    "2026-07-22",
  );
  assert.equal(progress.totalXp, xpBeforeReplay + target.xp);
});

test("malformed stored progress is normalised safely", () => {
  const progress = normaliseProgress({
    totalXp: "<img>",
    streak: -4,
    completedIds: ["safe", 42, "safe"],
    results: [{ nope: true }],
    mastery: { "Wrong Cause": { attempts: 2, correct: 99 }, Unknown: { attempts: 5, correct: 5 } },
  });
  assert.equal(progress.totalXp, 0);
  assert.equal(progress.streak, 0);
  assert.deepEqual(progress.completedIds, ["safe"]);
  assert.deepEqual(progress.results, []);
  assert.deepEqual(progress.mastery["Wrong Cause"], { attempts: 2, correct: 2 });
  assert.equal(progress.mastery.Unknown, undefined);
  assert.deepEqual(progress.rewardedChallengeIdsByDate, {});
});

test("legacy and malformed progress safely rebuilds the daily reward ledger", () => {
  const legacyResult = {
    challengeId: "legacy-challenge",
    completedAt: "2026-07-21T08:00:00.000Z",
  };
  const legacy = normaliseProgress({ results: [legacyResult] });
  assert.deepEqual(legacy.rewardedChallengeIdsByDate, { "2026-07-21": ["legacy-challenge"] });

  const malformed = normaliseProgress({
    results: [legacyResult],
    rewardedChallengeIdsByDate: {
      nope: "not-an-array",
      "2026-07-21": ["kept", 42, "kept"],
    },
  });
  assert.deepEqual(malformed.rewardedChallengeIdsByDate, {
    "2026-07-21": ["kept", "legacy-challenge"],
  });
});
