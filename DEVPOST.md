# Devpost submission draft

> Before submitting, replace the Codex paragraph with the exact work completed in your official Codex session and enter the matching `/feedback` Session ID in Devpost.

## Project name

Faultline

## Tagline

Find the exact sentence where an AI answer stops being trustworthy.

## Track

Education

## Inspiration

Students are repeatedly told to “verify AI output,” but warning people is not the same as training them. AI mistakes are difficult because the surrounding answer can be fluent, specific, and mostly correct. We wanted to turn evaluation into a short daily game rather than another lecture or chatbot.

## What it does

Faultline presents two polished answers to the same question. One contains a subtle, controlled fault. Players must:

1. identify the unreliable answer,
2. select the exact faulty sentence,
3. diagnose the reasoning-error category,
4. choose the strongest verification move.

The reveal shows the evidence, source, explanation, score, and mastery progress. Players collect reasoning-error cards in a Fault Deck and build skill across wrong causes, misleading numbers, missing context, citation mirages, overgeneralisation, edge cases, and other patterns.

Faultline also includes a no-API Creator Lab. Teachers can author both answers, label one intended fault, attach evidence, validate the challenge locally, play it through the real game loop, and export the finished draft as JSON. No API key, account, paid credit, or upload is required.

## How we built it

Faultline is a dependency-free responsive web application served by Node.js. The browser handles the complete game state, animations, scoring, streaks, XP, mastery, Creator Lab, JSON export, and local persistence.

The visual identity follows a flat editorial illustration style: off-white paper, teal, yellow, periwinkle, pink, coral, thick black outlines, offset shadows, doodle characters, and playful motion.

The runtime is intentionally deterministic. All 12 included challenges are curated and source-grounded, while the Creator Lab uses local structural validation. The production Content Security Policy blocks application scripts from making network requests.

## How we used Codex and GPT-5.6

Use your actual session details here. A strong truthful version after the final pass may include work such as:

- reviewing the complete game-state architecture,
- strengthening Creator Lab validation and local persistence,
- improving responsive and accessible interactions,
- adding or repairing automated tests,
- reviewing the source-grounded challenge schema,
- running final production and deployment checks,
- documenting the exact product decisions and trade-offs.

Key human decisions included sentence-level selection, separate diagnosis and verification stages, source-visible reveals, a no-key runtime, and prioritising a complete daily game over accounts or multiplayer.

## Challenges we ran into

The largest product challenge was preventing the experience from becoming an ordinary multiple-choice quiz. We solved this by requiring the player to locate the exact sentence, then separately demonstrate diagnosis and verification.

The second challenge was making the entire submission instantly testable without external services. We replaced the runtime generation dependency with a local Creator Lab that validates one precise intended fault and lets teachers immediately play and export the result.

## Accomplishments

- complete responsive game experience,
- 12 source-grounded curated challenges,
- four subject zones,
- sentence-level fault interaction,
- persistent XP, streaks, levels, and mastery,
- local Creator Lab with playable preview and JSON export,
- zero API keys, paid credits, accounts, or databases,
- dependency-free setup for judges,
- automated tests for scoring, content integrity, creator validation, and server behaviour.

## What we learned

AI literacy is not just fact recall. A learner may know an answer is wrong but still be unable to isolate the broken claim or decide how to verify it. Treating those as separate skills produces a richer learning signal.

We also learned that meaningful use of GPT-5.6 during development does not require forcing every learner interaction through a model call. A deterministic, source-visible runtime can be safer, faster, cheaper, and easier to judge.

## What is next

- teacher-approved challenge collections,
- classroom assignments and aggregate skill maps,
- Code Faultline challenges verified through execution,
- timed Rush and Boss Battle modes,
- adaptive daily challenge selection,
- accessibility settings and localisation,
- moderated community challenge packs.

## Built with

JavaScript, HTML, CSS, Node.js, Codex, GPT-5.6
