<p align="center">
  <img src="public/faultline-logo.png" alt="Faultline logo" width="440" />
</p>

<h3 align="center">Find the exact sentence where an AI answer stops being trustworthy.</h3>

<p align="center">
  <strong>OpenAI Build Week · Education Track</strong><br />
  A colorful daily reasoning game for learning how to inspect, diagnose, and verify AI answers.
</p>

---

## What is Faultline?

Faultline gives players two polished answers to the same question. Both sound convincing, but one contains a precise reasoning or factual failure.

The player must:

1. choose the unreliable answer,
2. tap the exact sentence where it breaks,
3. diagnose the type of fault, and
4. choose the strongest way to verify it.

Faultline rewards **how a learner evaluates an answer**, not merely whether they guessed the correct card.

> **No API key is required.** The complete game, Creator Lab, progress system, and challenge pack run locally with zero runtime model calls, accounts, databases, paid credits, or external services.

## Why it matters

“Always verify AI answers” is common advice, but verification is a skill that improves through practice. Faultline turns that skill into a short, repeatable game loop built around precise sentence selection, reasoning diagnosis, evidence, and source inspection.

Instead of teaching learners to distrust every AI answer, Faultline trains **calibrated trust**: know what holds up, what does not, and what to check next.

## Core experience

- **Daily Faultline** — one short challenge designed for a two-minute habit
- **Practice Arena** — 12 curated challenges across Science, History, Code, and Media
- **Sentence-level fault selection** — guessing the unreliable answer is not enough
- **Diagnosis round** — identify the reasoning failure behind the answer
- **Verification round** — select the best evidence-checking strategy
- **Fault Deck** — collect and master recurring AI failure patterns
- **Progression** — XP, levels, streaks, speed bonuses, hints, and mastery tracking
- **Creator Lab** — build, validate, preview, play, and export custom challenges locally
- **Evidence reveals** — every curated challenge includes a visible source and supporting evidence

## Screenshots

### Home

![Faultline home screen with the new logo](docs/home.png)

### Find the crack

![Faultline sentence-selection round](docs/game.png)

### Evidence reveal

![Faultline result and evidence screen](docs/reveal.png)

### Creator Lab

![Faultline local Creator Lab](docs/creator.png)

## Game loop

| Round | Player action | Points |
|---|---|---:|
| Inspect | Locate the unreliable answer | 20 |
| Crack | Select the exact faulty sentence | 40 |
| Diagnose | Name the fault type | 20 |
| Verify | Choose the strongest verification move | 20 |
| Bonus | Complete a perfect round within 45 seconds | +10 |

Using a clue costs 10 points. Incorrect crack attempts cost 5 points each, capped at 20 points.

## Fault types

The current Fault Deck includes:

- Wrong Cause
- Invented Fact
- Missing Context
- Outdated Truth
- Number Trick
- Citation Mirage
- Overgeneralisation
- Edge-Case Failure
- False Comparison

Each category represents a recurring way an answer can sound fluent while its reasoning fails.

## Creator Lab

Creator Lab lets teachers, curriculum designers, and learners build a challenge entirely in the browser.

A valid challenge contains:

1. a title, category, difficulty, and question,
2. exactly three sentences in Answer A,
3. exactly three sentences in Answer B,
4. one labelled flawed answer,
5. one labelled faulty sentence,
6. one fault type,
7. one correct verification strategy,
8. an explanation and player clue, and
9. a source label and evidence excerpt.

Creator Lab then:

- validates the draft locally,
- previews the intended fault,
- stores the latest draft in browser storage,
- runs it through the real game loop, and
- exports it as JSON for review or inclusion in a future challenge pack.

Nothing is uploaded or sent to a model.

## Quick start

### Requirements

- Node.js 20 or newer
- No API key
- No database
- No package installation

```bash
git clone https://github.com/Fatumayattani/faultline.git
cd faultline
npm start
```

Open:

```text
http://localhost:3000
```

For automatic reload while editing:

```bash
npm run dev
```

## Tests

Run the complete test suite:

```bash
npm test
```

Run syntax checks and all automated tests:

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
- method rejection, and
- missing assets.

## Challenge integrity

Every included challenge contains:

- exactly three sentences per answer,
- one labelled flawed answer,
- one addressable faulty sentence,
- one fault category,
- four verification choices including the correct strategy,
- an explanation,
- a clue,
- a source label,
- a source URL, and
- an evidence excerpt.

The automated test suite validates these invariants.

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

The production server applies a Content Security Policy with `connect-src 'none'`, preventing the application scripts from making runtime network requests.

## Project structure

```text
faultline/
├── public/
│   ├── index.html          # application entry point
│   ├── app.js              # routing, game state, UI, and local persistence
│   ├── challenges.js       # curated, source-grounded challenge pack
│   ├── creator-core.js     # Creator Lab builder and validation helpers
│   ├── game-core.js        # scoring, progress, and challenge validation
│   ├── styles.css          # responsive visual system and animations
│   ├── faultline-logo.png  # primary brand logo
│   ├── favicon.png         # browser icon
│   └── manifest.webmanifest
├── tests/
│   ├── content.test.mjs
│   ├── creator.test.mjs
│   ├── game.test.mjs
│   └── server.test.mjs
├── docs/
│   ├── home.png
│   ├── game.png
│   ├── reveal.png
│   └── creator.png
├── server.mjs              # dependency-free static Node.js server
├── Dockerfile
├── render.yaml
├── DEVPOST.md
├── DEMO_SCRIPT.md
├── PRODUCT_DECISIONS.md
├── CODEX_FINAL_REVIEW.md
├── LICENSE
└── package.json
```

## Design system

Faultline uses a playful visual language inspired by editorial illustration and colorful puzzle games:

- warm off-white paper background,
- teal, bright yellow, periwinkle, pink, and coral blocks,
- heavy black outlines,
- offset comic-style shadows,
- flat doodle characters,
- expressive crack animations, and
- rounded layouts instead of a conventional education dashboard.

### Primary palette

```text
Ink        #080808
Paper      #f4f4f0
Teal       #23a094
Yellow     #ffc900
Periwinkle #90a8ed
Pink       #ef7dd7
Coral      #ff6f52
```

## Codex and GPT-5.6

Faultline separates **AI-assisted development** from the shipped runtime experience.

Codex with GPT-5.6 is used in the development workflow for repository review, implementation, test generation, edge-case analysis, accessibility checks, responsive UI refinement, and final validation. The exact completed work and the submission session should be recorded truthfully using [`CODEX_FINAL_REVIEW.md`](CODEX_FINAL_REVIEW.md), together with the required `/feedback` Session ID.

The deployed application deliberately makes **zero runtime model calls**. This keeps the judging path instant, reproducible, private, and free to test.

## Key product decisions

- Build an educational **game**, not a fact-checking chatbot.
- Require sentence-level selection instead of a binary answer choice.
- Score diagnosis and verification separately.
- Optimize for a two-minute daily habit.
- Keep evidence and sources visible in every reveal.
- Use deterministic challenge validation.
- Keep learner progress and custom drafts local.
- Ship a focused, complete experience instead of unfinished accounts, multiplayer, and leaderboards.

## Deployment

### Render

The repository includes `render.yaml`.

1. Create a new Render Blueprint from the repository.
2. Deploy it.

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

## Privacy and educational integrity

- Curated challenges expose their source and evidence.
- Creator Lab requires one clearly labelled intended fault.
- Drafts must pass structural validation before preview.
- Custom content remains local and should be human-reviewed.
- Learner progress remains in browser storage.
- The application does not transmit learner data.

## License

MIT