import test from "node:test";
import assert from "node:assert/strict";
import { calculateScore, emptyProgress, getLevel } from "../public/game-core.js";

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
