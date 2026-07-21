import test from "node:test";
import assert from "node:assert/strict";
import { challenges } from "../public/challenges.js";
import { validateChallengeData } from "../public/game-core.js";

test("the curated pack contains at least twelve challenges", () => {
  assert.ok(challenges.length >= 12);
});

test("every challenge has one addressable fault and source grounding", () => {
  for (const challenge of challenges) {
    const errors = validateChallengeData(challenge);
    assert.deepEqual(errors, [], `${challenge.id}: ${errors.join(", ")}`);
    const flawed = challenge.flawedAnswer === "A" ? challenge.answerA : challenge.answerB;
    assert.ok(flawed[challenge.faultySentenceIndex]);
  }
});

test("challenge ids are unique", () => {
  assert.equal(new Set(challenges.map((challenge) => challenge.id)).size, challenges.length);
});
