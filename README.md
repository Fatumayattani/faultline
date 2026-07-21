# Faultline

**Find the exact sentence where an AI answer stops being trustworthy.**

Faultline is a colorful daily education game. Players compare two polished answers, locate the precise faulty sentence, diagnose the reasoning failure, and choose the strongest verification move. The game rewards *how* a learner evaluates an answer—not merely whether they guessed the unreliable card.

Built for the **Education** track of OpenAI Build Week.

> **No API key is required.** The complete game, Creator Lab, progress system, and challenge pack run locally with zero runtime AI calls, accounts, databases, or paid credits.

## What is included

- Complete responsive daily game loop
- 12 curated, source-grounded challenges across Science, History, Code, and Media
- Sentence-level fault selection
- Separate fault-diagnosis and verification rounds
- Scoring, speed bonus, hints, XP, streaks, levels, and browser-local progress
- Collectible **Fault Deck** with mastery by reasoning-error category
- A no-key **Creator Lab** for building, validating, previewing, playing, and exporting custom challenges
- Source links and evidence reveals
- Sound feedback and playful CSS animations
- Dependency-free Node.js server
- Unit, content-integrity, creator, and server integration tests
- Docker, Render, and GitHub Actions configuration

## Design direction

The visual system is derived from the supplied reference image:

- warm off-white paper background
- teal, bright yellow, periwinkle, pink, and coral blocks
- heavy black outlines
- offset comic-style shadows
- flat doodle characters and irregular movement
- rounded, playful layouts instead of a conventional learning dashboard

Primary palette:

```text
Ink        #080808
Paper      #f4f4f0
Teal       #23a094
Yellow     #ffc900
Periwinkle #90a8ed
Pink       #ef7dd7
Coral      #ff6f52
```

## Screenshots

### Home

![Faultline home screen](docs/home.png)

### Creator Lab

![Faultline no-API Creator Lab](docs/creator.png)

### Challenge

![Faultline sentence-selection round](docs/game.png)

### Evidence reveal

![Faultline result and evidence screen](docs/reveal.png)

## Quick start

Requirements: **Node.js 20 or newer**. There are no npm dependencies to install.

```bash
git clone <your-repository-url>
cd Faultline
npm start
```

Open `http://localhost:3000`.

For automatic reload while editing:

```bash
npm run dev
```

That is the entire setup. There is no `.env` file and no API configuration.

## Creator Lab

The Creator Lab lets teachers or curriculum designers create a challenge entirely in the browser.

A valid draft contains:

1. a title, category, difficulty, and question,
2. exactly three sentences in Answer A,
3. exactly three sentences in Answer B,
4. one labelled flawed answer,
5. one labelled faulty sentence,
6. one fault type,
7. one correct verification strategy,
8. an explanation and player clue,
9. a source label and evidence excerpt.

The lab then:

- validates the draft locally,
- previews the exact intended fault,
- stores the latest draft in browser storage,
- lets the creator play it through the real game loop,
- exports it as JSON for review or inclusion in a future challenge pack.

Nothing is uploaded or sent to a model.

## Game scoring

| Action | Points |
|---|---:|
| Locate the unreliable answer | 20 |
| Select the exact faulty sentence | 40 |
| Diagnose the fault type | 20 |
| Choose the verification strategy | 20 |
| Perfect round within 45 seconds | +10 |
| Use a clue | -10 |
| Incorrect crack attempts | -5 each, capped at -20 |

The first stage requires the player to identify the precise sentence before advancing. Diagnosis and verification then measure whether the learner understands *why* it failed and how to check it.

## Curated challenge integrity

Every included challenge contains:

- exactly three sentences per answer,
- one labelled flawed answer,
- one addressable faulty sentence,
- one fault category,
- four verification choices including the correct strategy,
- an explanation,
- a clue,
- a source label, URL, and evidence excerpt.

The automated test suite validates these invariants.

## Tests

```bash
npm test
```

Or run syntax checks and the complete test suite:

```bash
npm run check
```

The suite covers:

- scoring rules,
- level progression,
- progress initialization,
- challenge-pack structure,
- unique challenge IDs,
- source grounding,
- Creator Lab parsing and validation,
- deterministic verification choices,
- server startup and static delivery,
- method rejection and missing assets.

## Project structure

```text
Faultline/
├── public/
│   ├── index.html          # app entry point
│   ├── app.js              # routing, game state, UI, and local persistence
│   ├── challenges.js       # curated source-grounded challenge pack
│   ├── creator-core.js     # no-key Creator Lab builder and validation helpers
│   ├── game-core.js        # scoring, progress, and challenge validation
│   ├── styles.css          # responsive visual system and animations
│   ├── favicon.svg
│   └── manifest.webmanifest
├── tests/
│   ├── content.test.mjs
│   ├── creator.test.mjs
│   ├── game.test.mjs
│   └── server.test.mjs
├── docs/
│   ├── home.png
│   ├── creator.png
│   ├── game.png
│   └── reveal.png
├── server.mjs              # static Node.js server
├── Dockerfile
├── render.yaml
├── DEVPOST.md
├── DEMO_SCRIPT.md
├── PRODUCT_DECISIONS.md
├── CODEX_FINAL_REVIEW.md
└── package.json
```

## Architecture

```text
Browser
  ├── Daily and practice game
  ├── localStorage progress
  ├── Fault Deck mastery
  └── Creator Lab
        ├── local structural validation
        ├── local draft persistence
        ├── playable preview
        └── JSON export

Node server
  └── serves static files only
```

The production server sends a Content Security Policy with `connect-src 'none'`, so the deployed application cannot make runtime network requests from its own scripts.

## Deployment

### Render

This repository includes `render.yaml`.

1. Create a new Render Blueprint from the repository.
2. Deploy.

No environment variables or secrets are required.

### Railway

```text
Start command: node server.mjs
Health endpoint: /
```

### Docker

```bash
docker build -t faultline .
docker run --rm -p 3000:3000 faultline
```

## Educational integrity

- Curated challenges expose their evidence and source.
- The Creator Lab labels exactly one intended fault.
- Drafts must pass structural validation before preview.
- Custom content remains local and requires human authorship and review.
- User progress remains in browser storage.
- The app does not transmit learner data.

## Codex and GPT-5.6

Faultline is designed for the OpenAI Build Week requirement that Codex with GPT-5.6 be used meaningfully in the development workflow while the shipped product remains free to run.

Before submission, open this repository in an official Codex interface and complete the workflow in [`CODEX_FINAL_REVIEW.md`](CODEX_FINAL_REVIEW.md). Record only the changes actually completed in that session, retrieve the `/feedback` Session ID, and describe those exact contributions in Devpost and the demo voiceover.

The runtime application deliberately makes **zero model calls**. This keeps the judging path instant, reproducible, private, and free.

## Key product decisions

- Build an educational **game**, not a fact-checking chatbot.
- Require sentence-level selection rather than binary answer choice.
- Score diagnosis and verification separately.
- Optimize for a two-minute daily habit.
- Use a colorful, animated, comic-style visual system.
- Keep sources visible in every reveal.
- Replace runtime generation with a local, validated Creator Lab.
- Ship a complete focused experience instead of accounts, multiplayer, and leaderboards.

## Current MVP boundaries

Intentionally excluded from the Build Week version:

- authentication,
- online leaderboards,
- multiplayer,
- classroom rosters,
- runtime model calls,
- automatic content publishing,
- live breaking-news challenges,
- a production moderation pipeline.

These are expansion paths, not unfinished dependencies.

## License

MIT
