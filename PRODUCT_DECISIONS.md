# Faultline — Product decisions

## Core promise

Faultline trains learners to locate the exact point where a fluent AI answer becomes unreliable.

## Why this is a game

“Verify AI output” is advice, not a skill. A skill requires repeated practice, fast feedback, increasing difficulty, and visible improvement. Faultline packages that repetition as a short daily puzzle.

## Why sentence-level selection

A binary “which answer is wrong?” interaction can reward guessing. Requiring the exact sentence shows whether the learner can isolate the claim that fails.

## Why diagnosis is separate

Knowing that a sentence is wrong is not the same as recognising *how* it failed. Fault categories create transferable mental patterns: wrong cause, missing context, number trick, citation mirage, and others.

## Why verification is separate

The goal is calibrated trust, not blanket distrust. The final move asks how the uncertainty should be resolved: inspect the denominator, run the code, check the date, trace the original source, compare independent sources, or find a counterexample.

## Why sources are visible

The reveal must be auditable. Faultline shows the evidence and links to the underlying source rather than asking the learner to trust the game’s explanation.

## Why the Creator Lab is local

A runtime model dependency would introduce cost, account setup, latency, variable output, and a possible judging failure point. The Creator Lab instead gives teachers explicit authorship and local validation:

- exactly three sentences per answer,
- one labelled flawed answer,
- one labelled faulty sentence,
- one fault category,
- one verification strategy,
- an explanation, clue, and evidence excerpt.

The result is immediately playable and exportable without uploading content.

## Why the runtime makes no network requests

Faultline’s core value is repeated reasoning practice, not generation. A deterministic challenge pack provides consistent scoring, source visibility, and reproducible judging. The production Content Security Policy uses `connect-src 'none'` to enforce that choice.

## Why the MVP has no accounts

Authentication does not improve the core learning loop. Browser-local progress makes the project instantly testable and allowed more time for game feel, source grounding, and feedback quality.

## Success metric

The meaningful metric is not time spent. It is improved accuracy in identifying specific fault types and choosing effective verification strategies.
