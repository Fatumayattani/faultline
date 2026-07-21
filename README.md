<p align="center">
  <img src="public/faultline-logo.png" alt="Faultline logo" width="440" />
</p>

<h1 align="center">Faultline</h1>

<p align="center">
  <strong>Find the exact point where an AI answer stops being trustworthy.</strong>
</p>

<p align="center">
  A colorful daily reasoning game that helps learners identify misleading claims, broken logic, weak evidence, missing context, and other subtle faults hidden inside confident answers.
</p>

<p align="center">
  <a href="#getting-started">Getting Started</a> •
  <a href="#how-the-game-works">Gameplay</a> •
  <a href="#creator-lab">Creator Lab</a> •
  <a href="#testing">Testing</a> •
  <a href="#codex-and-gpt-56">Codex and GPT-5.6</a>
</p>

---

## Overview

AI-generated answers can be polished, confident, and still wrong.

Students are often told to “verify AI output,” but they are rarely given a practical way to develop that skill. Faultline turns AI literacy into a short, interactive game.

In every challenge, players compare two convincing answers. One contains a subtle but meaningful flaw. The goal is not simply to guess which answer is incorrect. Players must locate the exact sentence where the reasoning breaks, diagnose the type of fault, and choose the best way to verify the claim.

Faultline is designed for the **Education** track of OpenAI Build Week.

---

## Screenshots

### Home

![Faultline home screen](docs/home.png)

### Challenge

![Faultline gameplay screen](docs/game.png)

### Result

![Faultline result screen](docs/reveal.png)

---

## The Problem

Students increasingly use AI for:

- Homework explanations
- Research
- Coding assistance
- Essay preparation
- Revision
- Fact-checking
- Understanding unfamiliar subjects

The difficult part is no longer simply obtaining an answer. It is deciding whether the answer deserves to be trusted.

Traditional quizzes usually test whether a learner remembers the correct fact. Faultline tests whether the learner can:

- Detect a subtle error
- Identify the precise faulty claim
- Classify the reasoning failure
- Choose an appropriate verification method
- Explain why the answer is unreliable

This makes the learning process active rather than passive.

---

## How the Game Works

Each round follows four stages.

### 1. Compare

The player receives one question and two well-written answers.

Both answers are intentionally plausible. One is reliable, while the other contains a specific fault.

### 2. Locate

The player selects the unreliable answer and identifies the exact sentence where the answer breaks.

Choosing the correct answer card is not enough. The player must locate the actual fault.

### 3. Diagnose

The player identifies the type of reasoning problem, such as:

- Wrong cause
- Missing context
- Invented fact
- Misleading statistic
- Citation mismatch
- Overgeneralization
- Outdated information
- Hidden assumption
- Edge-case failure
- Unsupported conclusion

### 4. Verify

The player chooses the most useful next verification action.

Examples include:

- Check the original source
- Compare the claim with a primary reference
- Inspect the sample size
- Search for counterexamples
- Run the code
- Verify the date
- Check whether the cited material supports the conclusion

After submission, Faultline reveals the correct reasoning, supporting evidence, score breakdown, XP, and mastery progress.

---

## Core Features

### Daily Challenge

A featured challenge gives learners a quick daily reasoning exercise.

Each round is designed to take only a few minutes.

### Practice Arena

Players can continue practising across several categories:

- Science
- History
- Programming
- Media literacy

### Exact Fault Selection

Players must identify the precise faulty sentence rather than merely selecting the weaker answer.

This distinguishes genuine understanding from a lucky guess.

### Fault Diagnosis

Every challenge is connected to a specific reasoning-fault category.

Players gradually build skill in recognising different forms of unreliable reasoning.

### Verification Strategy

Faultline does not stop at identifying that something is wrong.

Players must decide how the claim should be checked.

### Scoring

A round can award points for:

| Action | Points |
|---|---:|
| Selecting the unreliable answer | 20 |
| Locating the exact faulty sentence | 40 |
| Identifying the fault category | 20 |
| Choosing the verification method | 20 |
| Clean speed bonus | 10 |

A clean speed bonus is only awarded when the player:

- Completes the round within the qualifying time
- Uses no clue
- Makes no incorrect fault selections
- Chooses the correct diagnosis
- Chooses the correct verification method

Penalties and bonuses are displayed clearly on the result screen.

### XP and Progress

Faultline tracks:

- Total XP
- Player level
- Daily streak
- Challenge completion
- Fault-category mastery
- Recent results
- Daily rewards

XP is awarded once per challenge per UTC day. Replays still contribute to practice and mastery without allowing repeated same-day XP farming.

### Fault Deck

Each fault category appears as a collectible mastery card.

The deck helps players see:

- Categories they have encountered
- Categories they have mastered
- Categories that still need practice
- Progress across different reasoning skills

### Clues

Players can request a clue when stuck.

Using a clue reduces the final score and prevents a perfect clean-round bonus.

### Persistent Progress

Progress is stored in the browser so that XP, mastery, streaks, and results remain available after refresh.

Malformed or legacy stored data is normalized safely. If browser storage is unavailable, gameplay continues in memory rather than blocking the round.

### Responsive Design

Faultline is designed for:

- Desktop
- Tablet
- Mobile
- Keyboard navigation
- Reduced-motion preferences
- Screen-reader support

---

## Creator Lab

Creator Lab allows teachers, students, and challenge designers to build their own Faultline rounds.

A creator can define:

- A question
- Two three-sentence answers
- Which answer is flawed
- The exact faulty sentence
- The fault category
- Four verification choices
- The correct verification strategy
- An explanation
- A clue
- Supporting evidence
- A source reference
- Difficulty and category

Creator Lab validates the challenge locally before it can be played.

Validation includes:

- Exactly two answers
- Exactly three sentences per answer
- Exactly one flawed answer
- A faulty sentence that appears verbatim in the flawed answer
- Unique verification choices
- Exactly one correct verification strategy
- Valid categories and identifiers
- Complete explanation and reveal information
- Safe source formatting

Creators can:

- Preview the challenge
- Play it through the normal game flow
- Save the latest valid draft locally
- Export the challenge as JSON

Creator Lab content should still be reviewed by its creator before being shared with learners.

---

## Curated Challenge Pack

Faultline includes a curated challenge collection covering several reasoning patterns and subjects.

Each curated challenge includes:

- A clear learning objective
- Two plausible answers
- One intended fault
- One addressable faulty sentence
- A fault category
- Verification options
- A correct verification method
- An explanation
- Supporting evidence
- A source reference

The included challenges are structurally validated through automated tests and reviewed for educational clarity.

---

## Challenge Integrity

Faultline validates challenge data before use.

The validation layer checks:

- Unique challenge IDs
- Supported categories
- Supported difficulty levels
- Valid XP values
- Exactly two answers
- Unique answer identifiers
- Exactly one flawed answer
- Non-empty sentence content
- An exact faulty-sentence match
- Valid fault-type identifiers
- Complete explanations
- Complete clue content
- Four unique verification options
- Exactly one correct verification strategy
- Valid source information
- Complete reveal data

This helps prevent malformed challenge content from breaking the game or producing ambiguous scoring.

---

## Accessibility

Faultline includes accessibility improvements for both keyboard and assistive-technology users.

### Keyboard Support

Interactive elements can be reached and activated using:

- `Tab`
- `Shift + Tab`
- `Enter`
- `Space`

Focus is deliberately restored or moved after major interface rerenders.

### Screen-Reader Support

The application announces important changes, including:

- Gameplay phase transitions
- Incorrect selections
- Creator Lab validation errors
- Storage limitations
- Result scores
- Progress updates

### Semantic States

Faultline uses appropriate semantics for:

- Selected answers
- Pressed controls
- Current navigation items
- Progress indicators
- Sound-control state

### Visual Accessibility

The interface includes:

- Visible focus states
- Improved text contrast
- Reduced-motion support
- Responsive typography
- Safe-area spacing on mobile devices

---

## Technical Architecture

Faultline is a lightweight web application built with:

- HTML
- CSS
- Modern JavaScript
- ES modules
- Node.js
- Node’s built-in test runner
- Browser local storage

The application uses a small static Node.js server for local and hosted deployment.

### Main Modules

| File | Purpose |
|---|---|
| `public/app.js` | Main application interface, routing, gameplay, storage, and rendering |
| `public/game-core.js` | Pure scoring, progress, XP, replay, and normalization logic |
| `public/creator-core.js` | Creator Lab parsing and validation |
| `public/challenges.js` | Curated challenge data |
| `public/styles.css` | Visual system, responsive layout, animation, and accessibility styles |
| `server.mjs` | Static application server and security headers |
| `tests/` | Content, gameplay, Creator Lab, progress, and server tests |

---

## Security and Privacy

Faultline’s server includes:

- Content Security Policy headers
- MIME-type handling
- Path traversal protection
- Safe static-file resolution
- Security response headers
- Controlled extensionless fallback behaviour

Player progress remains within the browser.

Faultline does not require users to create an account or submit personal information.

---

## Project Structure

```text
faultline/
├── public/
│   ├── app.js
│   ├── challenges.js
│   ├── creator-core.js
│   ├── game-core.js
│   ├── styles.css
│   ├── index.html
│   ├── manifest.webmanifest
│   ├── faultline-logo.png
│   ├── favicon.png
│   └── favicon.svg
├── docs/
│   ├── home.png
│   ├── game.png
│   └── reveal.png
├── tests/
│   ├── content.test.mjs
│   ├── creator.test.mjs
│   ├── game.test.mjs
│   └── server.test.mjs
├── CODEX_FINAL_REVIEW.md
├── DEMO_SCRIPT.md
├── DEVPOST.md
├── LICENSE
├── package.json
├── README.md
└── server.mjs