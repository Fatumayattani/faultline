import test from "node:test";
import assert from "node:assert/strict";
import { challenges } from "../public/challenges.js";
import { buildCreatorChallenge, challengeToFormValues, splitLines, verificationOptionsFor } from "../public/creator-core.js";

test("creator accepts a valid challenge without any API", () => {
  const source = challenges[0];
  const { challenge, errors } = buildCreatorChallenge(challengeToFormValues(source), "local-test");
  assert.deepEqual(errors, []);
  assert.equal(challenge.id, "local-test");
  assert.equal(challenge.answerA.length, 3);
  assert.equal(challenge.answerB.length, 3);
  assert.ok(challenge.verificationOptions.includes(challenge.verificationStrategy));
});

test("creator rejects answer blocks that do not contain exactly three lines", () => {
  const values = challengeToFormValues(challenges[0]);
  values.answerA = "Only one sentence.";
  const { errors } = buildCreatorChallenge(values, "bad-test");
  assert.ok(errors.some((error) => error.includes("answerA")));
});

test("line parsing removes blank lines and whitespace", () => {
  assert.deepEqual(splitLines(" First. \n\n Second.\n Third. "), ["First.", "Second.", "Third."]);
});

test("verification options are deterministic and contain four unique choices", () => {
  const first = verificationOptionsFor("Run the code");
  const second = verificationOptionsFor("Run the code");
  assert.deepEqual(first, second);
  assert.equal(first.length, 4);
  assert.equal(new Set(first).size, 4);
  assert.ok(first.includes("Run the code"));
});

test("creator normalises unsafe source URLs to a local source note", () => {
  const values = challengeToFormValues(challenges[0]);
  values.sourceUrl = "javascript:alert(1)";
  const { challenge, errors } = buildCreatorChallenge(values, "safe-url-test");
  assert.deepEqual(errors, []);
  assert.equal(challenge.sourceUrl, "#local-source");
});
