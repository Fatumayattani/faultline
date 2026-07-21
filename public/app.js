import { challenges, categories } from "./challenges.js";
import {
  applyRoundResult,
  calculateScore,
  completedChallengeOn,
  emptyProgress,
  faultTypes,
  getLevel,
  normaliseProgress,
} from "./game-core.js";
import { buildCreatorChallenge, challengeToFormValues, verificationStrategies } from "./creator-core.js";

const STORAGE_KEY = "faultline-progress-v1";
const CREATOR_STORAGE_KEY = "faultline-creator-draft-v1";
let storageNotice = "";

const faultMeta = {
  "Wrong Cause": { icon: "↯", color: "coral" },
  "Invented Fact": { icon: "✦", color: "pink" },
  "Missing Context": { icon: "◌", color: "blue" },
  "Outdated Truth": { icon: "⌛", color: "yellow" },
  "Number Trick": { icon: "%", color: "yellow" },
  "Citation Mirage": { icon: "§", color: "blue" },
  "Overgeneralisation": { icon: "∞", color: "pink" },
  "Edge-Case Failure": { icon: "{ }", color: "teal" },
  "False Comparison": { icon: "≠", color: "coral" },
};

const faultDescriptions = {
  "Wrong Cause": "The evidence and the claimed cause do not connect.",
  "Invented Fact": "A confident statement has no factual support.",
  "Missing Context": "A condition that changes the truth was omitted.",
  "Outdated Truth": "The claim may once have been right, but time moved.",
  "Number Trick": "A number is technically present but framed to mislead.",
  "Citation Mirage": "A real-looking source does not support the claim.",
  "Overgeneralisation": "A narrow result is stretched too far.",
  "Edge-Case Failure": "The rule breaks under a valid input or condition.",
  "False Comparison": "Two unlike things are treated as directly equivalent.",
};

const state = {
  view: "home",
  category: "all",
  active: null,
  phase: "inspect",
  selectedAnswer: null,
  selectedSentence: null,
  selectedFault: null,
  selectedVerification: null,
  usedHint: false,
  nudge: "",
  mistakes: 0,
  soundOn: true,
  elapsed: 0,
  score: 0,
  startedAt: 0,
  timer: null,
  focusTarget: null,
  progress: loadProgress(),
  creatorDraft: loadCreatorDraft(),
};

const app = document.querySelector("#app");
render();

function render() {
  stopTimer();
  if (state.active) {
    app.innerHTML = renderGame();
    bindGame();
    startTimer();
    restoreFocus();
    return;
  }

  app.innerHTML = `
    <div class="site-shell">
      ${renderHeader()}
      ${state.view === "home" ? renderHome() : ""}
      ${state.view === "practice" ? renderPractice() : ""}
      ${state.view === "deck" ? renderDeck() : ""}
      ${state.view === "teacher" ? renderTeacher() : ""}
      ${renderFooter()}
      ${renderMobileNav()}
      ${renderStatusRegion()}
    </div>`;
  bindShell();
  restoreFocus();
}

function renderHeader() {
  return `
    <header class="topbar">
      <button class="brand-button" data-view="home" aria-label="Faultline home">${logo()}</button>
      <nav class="desktop-nav" aria-label="Primary navigation">
        ${navButton("home", "Today")}
        ${navButton("practice", "Practice")}
        ${navButton("deck", "Fault Deck")}
        ${navButton("teacher", "Creator Lab")}
      </nav>
      <div class="topbar-stats">
        <span>🔥 ${state.progress.streak}</span>
        <span>⚡ ${state.progress.totalXp} XP</span>
        <div class="avatar" title="Local demo profile">FY</div>
      </div>
    </header>`;
}

function renderMobileNav() {
  return `
    <nav class="mobile-nav" aria-label="Mobile navigation">
      ${mobileNavButton("home", "⌂", "Today")}
      ${mobileNavButton("practice", "◫", "Practice")}
      ${mobileNavButton("deck", "✦", "Deck")}
      ${mobileNavButton("teacher", "⌁", "Create")}
    </nav>`;
}

function renderHome() {
  const daily = dailyChallenge();
  const completedToday = completedChallengeOn(state.progress, daily.id, todayKey());
  const level = getLevel(state.progress.totalXp);
  const mastered = masteryRows().filter((item) => item.rate >= 70 && item.attempts > 0).length;

  return `
    <main class="view-enter">
      <section class="hero">
        <div class="hero-copy">
          <div class="eyebrow-pill">✦ DAILY AI REASONING GAME</div>
          <h1>Fluent doesn’t<br>mean <span>true.</span></h1>
          <p>Two polished answers. One hidden fault. Find the exact sentence where the reasoning breaks.</p>
          <div class="hero-actions">
            <button class="primary-button jumbo" data-start="${daily.id}">${completedToday ? "Replay today’s fault" : "Find today’s fault"}<span>→</span></button>
            <button class="secondary-button jumbo" data-view="practice">🎮 Practice arena</button>
          </div>
          <div class="hero-proof"><span>2 MINUTES</span><i></i><span>ONE DAILY SKILL</span><i></i><span>NO BLIND TRUST</span></div>
        </div>
        ${renderDoodleScene()}
      </section>

      <section class="daily-strip">
        <div class="daily-label"><span>TODAY’S FAULTLINE</span><b>${escapeHTML(daily.title)}</b></div>
        <div class="daily-facts">
          <span>${categoryFor(daily.category).icon} ${escapeHTML(daily.category)}</span>
          <span>Difficulty ${daily.difficulty}/5</span>
          <span>+${daily.xp} XP</span>
        </div>
        <button data-start="${daily.id}">${completedToday ? "Play again" : "Enter challenge"}<span>→</span></button>
      </section>

      <section class="content-section how-section">
        <div class="section-heading-row">
          <div><div class="section-kicker">HOW IT PLAYS</div><h2>Trust, but make it earn it.</h2></div>
          <p>Faultline turns verification into a fast daily ritual instead of another lecture about “being careful online.”</p>
        </div>
        <div class="steps-grid">
          ${stepCard("01", "👀", "Inspect", "Compare two answers that both sound confident.", "teal")}
          ${stepCard("02", "⚡", "Crack", "Tap the precise sentence where the logic fails.", "yellow")}
          ${stepCard("03", "🧭", "Diagnose", "Name the fault and choose the smartest check.", "pink")}
          ${stepCard("04", "🃏", "Collect", "Build a deck of reasoning mistakes you can spot.", "blue")}
        </div>
      </section>

      <section class="content-section zones-section">
        <div class="section-heading-row">
          <div><div class="section-kicker">EXPLORE THE ZONES</div><h2>Every subject breaks differently.</h2></div>
          <button class="text-button" data-view="practice">See all challenges →</button>
        </div>
        <div class="zone-grid">
          ${categories.map((category, index) => `
            <button class="zone-card zone-${index + 1}" data-category="${category.id}">
              <span class="zone-icon">${category.icon}</span>
              <div><b>${escapeHTML(category.label)}</b><p>${escapeHTML(category.description)}</p></div>
              <span>→</span>
            </button>`).join("")}
        </div>
      </section>

      <section class="content-section progress-panel">
        <div class="level-card">
          <div class="level-number">${level.level}</div>
          <div><span>YOUR CURRENT LEVEL</span><h3>${levelTitle(level.level)}</h3><p>${level.current} / ${level.needed} XP to the next level</p><div class="xp-bar" role="progressbar" aria-label="XP toward next level" aria-valuemin="0" aria-valuemax="${level.needed}" aria-valuenow="${level.current}"><i style="width:${level.percent}%"></i></div></div>
        </div>
        <div class="mini-stat"><span class="big-icon">🔥</span><b>${state.progress.streak}</b><span>day streak</span></div>
        <div class="mini-stat"><span class="big-icon">🏆</span><b>${state.progress.completedIds.length}</b><span>faults found</span></div>
        <div class="mini-stat"><span class="big-icon">📚</span><b>${mastered}</b><span>skills mastered</span></div>
      </section>
    </main>`;
}

function renderDoodleScene() {
  return `
    <div class="doodle-scene" aria-hidden="true">
      <div class="doodle-cloud cloud-one"></div>
      <div class="doodle-cloud cloud-two"></div>
      <div class="doodle-ground"></div>
      <div class="crackle-body"><div class="crackle-eye left"></div><div class="crackle-eye right"></div><div class="crackle-smile"></div><div class="crackle-bolt">⚡</div></div>
      <div class="floating-card card-a"><span>AI ANSWER</span><b>Sounds right.</b><i class="mini-crack"></i></div>
      <div class="floating-card card-b"><span>EVIDENCE</span><b>But does it hold?</b></div>
      <div class="doodle-spark s1">✦</div><div class="doodle-spark s2">✦</div><div class="doodle-spark s3">✦</div>
    </div>`;
}

function renderPractice() {
  const list = state.category === "all" ? challenges : challenges.filter((item) => item.category === state.category);
  return `
    <main class="page-container view-enter">
      ${pageHero("PRACTICE ARENA", "Pick a fault zone.", "Short rounds, sharp feedback, zero filler. Complete challenges to grow your Fault Deck.")}
      <div class="filter-row">
        <button class="${state.category === "all" ? "active" : ""}" data-filter="all" aria-pressed="${state.category === "all"}">All zones</button>
        ${categories.map((category) => `<button class="${state.category === category.id ? "active" : ""}" data-filter="${category.id}" aria-pressed="${state.category === category.id}">${category.icon} ${escapeHTML(category.label)}</button>`).join("")}
      </div>
      <div class="challenge-grid">
        ${list.map((challenge, index) => {
          const completed = state.progress.completedIds.includes(challenge.id);
          const earnedToday = completedChallengeOn(state.progress, challenge.id, todayKey());
          return `
            <button class="challenge-tile" data-start="${challenge.id}">
              <div class="challenge-tile-top"><span>${categoryFor(challenge.category).icon}</span><i>${completed ? "CLEARED" : String(index + 1).padStart(2, "0")}</i></div>
              <h3>${escapeHTML(challenge.title)}</h3>
              <p>${escapeHTML(challenge.question)}</p>
              <div class="challenge-tile-footer"><span>Difficulty ${challenge.difficulty}/5</span><b>${earnedToday ? "Replay" : `+${challenge.xp} XP`} →</b></div>
            </button>`;
        }).join("")}
      </div>
    </main>`;
}

function renderDeck() {
  return `
    <main class="page-container view-enter">
      ${pageHero("YOUR FAULT DECK", "Learn the shape of bad reasoning.", "Every card tracks whether you can recognise that fault under pressure—not whether you memorised a fact.")}
      <div class="deck-grid">
        ${masteryRows().map(({ type, correct, attempts, rate }) => {
          const unlocked = attempts > 0;
          const meta = faultMeta[type];
          return `
            <article class="fault-card ${meta.color} ${unlocked ? "unlocked" : "locked"}">
              <div class="fault-card-top"><span>${meta.icon}</span>${unlocked ? `<b>LEVEL ${Math.max(1, Math.ceil(correct / 2))}</b>` : `<b>🔒</b>`}</div>
              <h3>${escapeHTML(type)}</h3>
              ${unlocked
                ? `<p>${correct} correct diagnoses from ${attempts} attempts.</p><div class="mastery-bar" role="progressbar" aria-label="${escapeAttribute(type)} mastery" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${rate}"><i style="width:${rate}%"></i></div><strong>${rate}% mastery</strong>`
                : `<p>Find this fault in a challenge to unlock the card.</p><strong>LOCKED</strong>`}
            </article>`;
        }).join("")}
      </div>
      <div class="reset-zone"><p>Demo reset removes local XP, streak and completed rounds from this browser.</p><button class="secondary-button" id="reset-progress">↻ Reset progress</button></div>
    </main>`;
}

function renderTeacher() {
  const existing = state.creatorDraft;
  return `
    <main class="page-container view-enter">
      ${pageHero("NO-API CREATOR LAB", "Build the fault. Keep control.", "Turn verified material into a playable challenge entirely in your browser—no account, API key, upload, or paid credits.")}
      <section class="teacher-lab panel-shadow">
        <div class="creator-toolbar">
          <div class="section-kicker">🧰 GUIDED CHALLENGE BUILDER</div>
          <div><button class="secondary-button compact-button" id="load-creator-sample" type="button">Load example</button><button class="text-button" id="clear-creator-form" type="button">Clear</button></div>
        </div>
        <div class="teacher-grid">
          <form id="teacher-form">
            <h2>Create one precise, reviewable crack.</h2>
            <p class="muted">Write both answers, label the one intended fault, and ground the reveal in a source you trust. Faultline validates the structure before anyone can play it.</p>

            <label class="field-label" for="title">Challenge title</label>
            <input id="title" name="title" placeholder="Example: The Season Switch" required>

            <div class="field-pair">
              <label><span class="field-label">Zone</span><select name="category">${categories.map((category) => `<option value="${category.id}">${category.icon} ${escapeHTML(category.label)}</option>`).join("")}</select></label>
              <label><span class="field-label">Difficulty</span><select name="difficulty">${[1,2,3,4,5].map((value) => `<option value="${value}">${value} / 5</option>`).join("")}</select></label>
            </div>

            <label class="field-label" for="question">Question</label>
            <input id="question" name="question" placeholder="What should the learner evaluate?" required>

            <label class="field-label" for="answer-a">Answer A · exactly three lines</label>
            <textarea id="answer-a" name="answerA" placeholder="Sentence one.&#10;Sentence two.&#10;Sentence three." rows="5" required></textarea>

            <label class="field-label" for="answer-b">Answer B · exactly three lines</label>
            <textarea id="answer-b" name="answerB" placeholder="Sentence one.&#10;Sentence two.&#10;Sentence three." rows="5" required></textarea>

            <div class="field-pair">
              <label><span class="field-label">Flawed answer</span><select name="flawedAnswer"><option value="A">Answer A</option><option value="B" selected>Answer B</option></select></label>
              <label><span class="field-label">Faulty sentence</span><select name="faultySentenceIndex"><option value="1">Sentence 1</option><option value="2" selected>Sentence 2</option><option value="3">Sentence 3</option></select></label>
            </div>

            <div class="field-pair">
              <label><span class="field-label">Fault type</span><select name="faultType">${faultTypes.map((type) => `<option value="${escapeAttribute(type)}">${escapeHTML(type)}</option>`).join("")}</select></label>
              <label><span class="field-label">Best verification move</span><select name="verificationStrategy">${verificationStrategies.map((strategy) => `<option value="${escapeAttribute(strategy)}">${escapeHTML(strategy)}</option>`).join("")}</select></label>
            </div>

            <label class="field-label" for="explanation">Why the sentence fails</label>
            <textarea id="explanation" name="explanation" placeholder="Explain the exact reasoning or factual failure." rows="4" required></textarea>

            <label class="field-label" for="clue">Player clue</label>
            <input id="clue" name="clue" placeholder="A nudge that does not reveal the answer" required>

            <label class="field-label" for="source-label">Source name</label>
            <input id="source-label" name="sourceLabel" placeholder="Example: NASA Space Place" required>

            <label class="field-label" for="source-url">Source URL (optional)</label>
            <input id="source-url" name="sourceUrl" type="url" placeholder="https://…">

            <label class="field-label" for="source-excerpt">Evidence excerpt or paraphrase</label>
            <textarea id="source-excerpt" name="sourceExcerpt" placeholder="The concise evidence that supports the reveal." rows="4" required></textarea>

            <div id="teacher-error" class="inline-error hidden" tabindex="-1"></div>
            <button class="primary-button wide" id="generate-button" type="submit">⚡ Validate & preview</button>
          </form>
          <div class="teacher-preview" id="teacher-preview">
            ${existing ? renderCreatorDraft(existing) : emptyTeacherPreview()}
          </div>
        </div>
      </section>
      <section class="teacher-principles">
        <div><b>01</b><h3>Source visible</h3><p>Every reveal includes the evidence learners should inspect.</p></div>
        <div><b>02</b><h3>One intended fault</h3><p>The builder requires one answer, one sentence, and one named failure.</p></div>
        <div><b>03</b><h3>Local by default</h3><p>Drafts stay in this browser. Nothing is uploaded or sent to a model.</p></div>
      </section>
    </main>`;
}

function emptyTeacherPreview() {
  return `<div class="empty-preview"><div class="preview-orb">?</div><h3>Your playable draft appears here</h3><p>Load the example or build your own challenge. Validation happens locally, and the draft can be played instantly.</p></div>`;
}

function renderCreatorDraft(challenge) {
  const answer = challenge.flawedAnswer === "A" ? challenge.answerA : challenge.answerB;
  const sourceLink = challenge.sourceUrl && challenge.sourceUrl !== "#local-source"
    ? `<a href="${escapeAttribute(challenge.sourceUrl)}" target="_blank" rel="noreferrer">Open source ↗</a>`
    : `<span>Local source note</span>`;
  return `
    <div class="draft-card draft-enter">
      <div class="draft-status">✓ VALIDATED LOCALLY · READY TO PLAY</div>
      <h3>${escapeHTML(challenge.title)}</h3>
      <p class="draft-question">${escapeHTML(challenge.question)}</p>
      ${miniAnswer("A", challenge.answerA, challenge.flawedAnswer === "A", challenge.faultySentenceIndex)}
      ${miniAnswer("B", challenge.answerB, challenge.flawedAnswer === "B", challenge.faultySentenceIndex)}
      <div class="draft-meta"><span>${escapeHTML(challenge.faultType)}</span><span>${escapeHTML(challenge.verificationStrategy)}</span></div>
      <div class="draft-review-note"><b>Intended faulty sentence</b><p>“${escapeHTML(answer[challenge.faultySentenceIndex])}”</p></div>
      <div class="draft-source"><b>${escapeHTML(challenge.sourceLabel)}</b><p>${escapeHTML(challenge.sourceExcerpt)}</p>${sourceLink}</div>
      <div class="creator-actions"><button class="primary-button" id="play-creator-draft" type="button">▶ Play this draft</button><button class="secondary-button" id="download-creator-json" type="button">↓ Export JSON</button></div>
    </div>`;
}

function miniAnswer(label, sentences, flawed, faultyIndex) {
  return `<div class="mini-answer"><b>ANSWER ${label}</b>${sentences.map((sentence, index) => `<span class="${flawed && faultyIndex === index ? "marked" : ""}">${escapeHTML(sentence)}</span>`).join("")}</div>`;
}

function renderFooter() {
  return `<footer class="site-footer">${logo(true)}<p>AI can sound right even when its reasoning is broken. Find the crack.</p><span>Built with Codex + GPT-5.6 · No runtime API</span></footer>`;
}

function renderGame() {
  const challenge = state.active;
  const progressWidth = state.phase === "inspect" ? 25 : state.phase === "diagnose" ? 50 : state.phase === "verify" ? 75 : 100;
  return `
    <main class="game-shell">
      <header class="game-header">
        <button class="icon-button" id="exit-game" aria-label="Exit challenge">←</button>
        <div class="game-progress-wrap">
          <div class="game-progress-label"><span>${challenge.category.toUpperCase()} · DIFFICULTY ${challenge.difficulty}/5</span><span>◷ <b id="timer">${state.elapsed}</b>s</span></div>
      <div class="game-progress" role="progressbar" aria-label="Challenge progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${progressWidth}"><span style="width:${progressWidth}%"></span></div>
        </div>
        <button class="icon-button" id="sound-toggle" aria-label="${state.soundOn ? "Mute sound" : "Turn on sound"}" aria-pressed="${state.soundOn}">${state.soundOn ? "🔊" : "🔇"}</button>
      </header>
      ${state.phase === "inspect" ? renderInspect(challenge) : ""}
      ${state.phase === "diagnose" ? renderDiagnose(challenge) : ""}
      ${state.phase === "verify" ? renderVerify(challenge) : ""}
      ${state.phase === "reveal" ? renderReveal(challenge) : ""}
      ${renderStatusRegion()}
    </main>`;
}

function renderInspect(challenge) {
  return `
    <section class="round-stage view-enter">
      <div class="round-heading">
        <div class="section-kicker">ROUND 01 · FIND THE CRACK</div>
        <h1 id="round-title" tabindex="-1">${escapeHTML(challenge.question)}</h1>
        <p>One answer contains a precise fault. Tap the sentence where its reasoning breaks.</p>
      </div>
      <div class="answer-grid">
        ${answerCard("A", challenge.answerA)}
        ${answerCard("B", challenge.answerB)}
      </div>
      <div class="round-controls">
        <div class="hint-zone"><button class="text-button" id="hint-button">💡 Use a clue</button>${state.usedHint ? `<span>${escapeHTML(challenge.clue)}</span>` : ""}</div>
        <button class="primary-button" id="lock-crack" ${state.selectedSentence === null ? "disabled" : ""}>Crack it ↗</button>
      </div>
      ${state.nudge ? `<div class="nudge" id="nudge" role="status">✕ ${escapeHTML(state.nudge)}</div>` : ""}
    </section>`;
}

function answerCard(label, sentences) {
  const active = state.selectedAnswer === label;
  return `
    <article class="answer-card ${active ? "active" : ""}">
      <div class="answer-card-top"><span>ANSWER ${label}</span><div class="signal-dots"><i></i><i></i><i></i></div></div>
      <div class="sentence-list">
        ${sentences.map((sentence, index) => {
          const selected = active && state.selectedSentence === index;
          return `<button class="sentence ${selected ? "selected" : ""}" data-sentence="${index}" data-answer="${label}" aria-pressed="${selected}"><span>${index + 1}</span>${escapeHTML(sentence)}${selected ? `<i class="selected-crack" aria-hidden="true"></i>` : ""}</button>`;
        }).join("")}
      </div>
      <div class="answer-footer">Tap a sentence to inspect it</div>
    </article>`;
}

function renderDiagnose(challenge) {
  const options = optionSet(challenge.faultType, faultTypes);
  return `
    <section class="round-stage narrow-stage view-enter">
      <div class="crack-banner"><span>⚡</span>FAULT LOCATED<span>⚡</span></div>
      <div class="round-heading centered"><div class="section-kicker">ROUND 02 · NAME THE FAULT</div><h1 id="round-title" tabindex="-1">What kind of mistake did you expose?</h1><p>The same wrong conclusion can come from very different reasoning failures.</p></div>
      <div class="choice-grid">
        ${options.map((type, index) => `<button class="choice-card" data-fault="${escapeAttribute(type)}"><span class="choice-number">0${index + 1}</span><b>${escapeHTML(type)}</b><small>${escapeHTML(faultDescriptions[type])}</small></button>`).join("")}
      </div>
    </section>`;
}

function renderVerify(challenge) {
  return `
    <section class="round-stage narrow-stage view-enter">
      <div class="round-heading centered"><div class="section-kicker">ROUND 03 · VERIFY IT</div><h1 id="round-title" tabindex="-1">What is the smartest next check?</h1><p>Good judgment is not just spotting doubt. It is knowing how to resolve it.</p></div>
      <div class="verification-stack">
        ${challenge.verificationOptions.map((strategy, index) => `<button class="verification-option" data-verification="${escapeAttribute(strategy)}"><span>${String.fromCharCode(65 + index)}</span><b>${escapeHTML(strategy)}</b><i>✓</i></button>`).join("")}
      </div>
    </section>`;
}

function renderReveal(challenge) {
  const flawedSentences = challenge.flawedAnswer === "A" ? challenge.answerA : challenge.answerB;
  const sourceLink = challenge.sourceUrl === "#local-source"
    ? `<span class="local-source-note">Local source note</span>`
    : `<a href="${escapeAttribute(challenge.sourceUrl)}" target="_blank" rel="noreferrer">${escapeHTML(challenge.sourceLabel)} ↗</a>`;
  return `
    <section class="round-stage result-stage view-enter">
      <div class="result-burst" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></div>
      <div class="result-score-block">
        <div class="section-kicker">✦ ${state.score >= 95 ? "PERFECT CRACK" : state.score >= 75 ? "FAULT FOUND" : "CASE CLOSED"}</div>
        <div class="score-ring"><strong>${state.score}</strong><span>/110</span></div>
        <h1 id="round-title" tabindex="-1">${escapeHTML(challenge.faultType)}</h1>
        <p>You found the exact sentence in ${state.elapsed} seconds.</p>
      </div>
      <div class="reveal-grid">
        <div class="reveal-card coral-card"><span>THE FAULT</span><blockquote>“${escapeHTML(flawedSentences[challenge.faultySentenceIndex])}”</blockquote><p>${escapeHTML(challenge.explanation)}</p></div>
        <div class="reveal-card yellow-card"><span>THE EVIDENCE</span><p class="source-excerpt">${escapeHTML(challenge.sourceExcerpt)}</p>${sourceLink}</div>
      </div>
      <div class="result-breakdown">
        ${resultPill(true, "Unreliable answer", "20")}
        ${resultPill(true, "Exact sentence", "40")}
        ${resultPill(state.selectedFault === challenge.faultType, "Fault diagnosis", "20")}
        ${resultPill(state.selectedVerification === challenge.verificationStrategy, "Verification move", "20")}
      </div>
      <div class="score-adjustments" aria-label="Score adjustments">${scoreAdjustments()}</div>
      <div class="result-actions"><button class="secondary-button" id="replay">↻ Replay</button><button class="primary-button" id="next-challenge">Next fault →</button></div>
    </section>`;
}

function resultPill(correct, label, points) {
  return `<div class="result-pill ${correct ? "correct" : "missed"}"><span>${correct ? "✓" : "✕"}</span><span>${escapeHTML(label)}</span><b>${correct ? `+${points}` : "+0"}</b></div>`;
}

function scoreAdjustments() {
  const adjustments = [];
  if (state.score === 110) adjustments.push("Speed bonus +10");
  if (state.usedHint) adjustments.push("Clue −10");
  if (state.mistakes) adjustments.push(`Crack attempts −${Math.min(20, state.mistakes * 5)}`);
  return adjustments.length ? adjustments.map((item) => `<span>${escapeHTML(item)}</span>`).join("") : "<span>No score penalties</span>";
}

function bindShell() {
  document.querySelectorAll("[data-view]").forEach((button) => button.addEventListener("click", () => {
    state.view = button.dataset.view;
    state.focusTarget = "main h1";
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }));

  document.querySelectorAll("[data-start]").forEach((button) => button.addEventListener("click", () => startChallenge(button.dataset.start)));

  document.querySelectorAll("[data-category]").forEach((button) => button.addEventListener("click", () => {
    state.category = button.dataset.category;
    state.view = "practice";
    state.focusTarget = "main h1";
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }));

  document.querySelectorAll("[data-filter]").forEach((button) => button.addEventListener("click", () => {
    state.category = button.dataset.filter;
    state.focusTarget = `[data-filter="${CSS.escape(state.category)}"]`;
    render();
  }));

  document.querySelector("#reset-progress")?.addEventListener("click", () => {
    if (!window.confirm("Reset all local Faultline progress?")) return;
    state.progress = emptyProgress();
    saveProgress();
    state.focusTarget = "#reset-progress";
    render();
  });

  document.querySelector("#teacher-form")?.addEventListener("submit", handleCreatorPreview);
  document.querySelector("#load-creator-sample")?.addEventListener("click", loadCreatorSample);
  document.querySelector("#clear-creator-form")?.addEventListener("click", clearCreatorForm);
  if (state.view === "teacher" && state.creatorDraft) populateCreatorForm(challengeToFormValues(state.creatorDraft));
  bindCreatorPreviewActions();
}

function bindGame() {
  document.querySelector("#exit-game")?.addEventListener("click", exitGame);
  document.querySelector("#sound-toggle")?.addEventListener("click", () => {
    state.soundOn = !state.soundOn;
    state.focusTarget = "#sound-toggle";
    render();
  });

  document.querySelectorAll("[data-sentence]").forEach((button) => button.addEventListener("click", () => {
    state.selectedAnswer = button.dataset.answer;
    state.selectedSentence = Number(button.dataset.sentence);
    state.nudge = "";
    state.focusTarget = `[data-answer="${button.dataset.answer}"][data-sentence="${button.dataset.sentence}"]`;
    render();
  }));

  document.querySelector("#hint-button")?.addEventListener("click", () => {
    state.usedHint = true;
    state.focusTarget = "#hint-button";
    render();
  });

  document.querySelector("#lock-crack")?.addEventListener("click", lockCrack);

  document.querySelectorAll("[data-fault]").forEach((button) => button.addEventListener("click", () => {
    state.selectedFault = button.dataset.fault;
    state.phase = "verify";
    state.focusTarget = "#round-title";
    render();
  }));

  document.querySelectorAll("[data-verification]").forEach((button) => button.addEventListener("click", () => finalizeRound(button.dataset.verification)));
  document.querySelector("#replay")?.addEventListener("click", () => resetRound(false));
  document.querySelector("#next-challenge")?.addEventListener("click", nextChallenge);
}

function handleCreatorPreview(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const errorBox = document.querySelector("#teacher-error");
  const preview = document.querySelector("#teacher-preview");
  const values = Object.fromEntries(new FormData(form).entries());
  const { challenge, errors } = buildCreatorChallenge(values);

  if (errors.length) {
    errorBox.innerHTML = `<b>Fix ${errors.length === 1 ? "this" : "these"} before previewing:</b><ul>${errors.map((error) => `<li>${escapeHTML(error)}</li>`).join("")}</ul>`;
    errorBox.classList.remove("hidden");
    preview.innerHTML = state.creatorDraft ? renderCreatorDraft(state.creatorDraft) : emptyTeacherPreview();
    bindCreatorPreviewActions();
    errorBox.setAttribute("role", "alert");
    errorBox.focus({ preventScroll: true });
    return;
  }

  errorBox.classList.add("hidden");
  state.creatorDraft = challenge;
  saveCreatorDraft();
  preview.innerHTML = renderCreatorDraft(challenge);
  bindCreatorPreviewActions();
}

function loadCreatorSample() {
  const sample = challenges[0];
  populateCreatorForm(challengeToFormValues(sample));
  const form = document.querySelector("#teacher-form");
  form?.requestSubmit();
}

function clearCreatorForm() {
  const form = document.querySelector("#teacher-form");
  form?.reset();
  state.creatorDraft = null;
  safeStorageRemove(CREATOR_STORAGE_KEY);
  const preview = document.querySelector("#teacher-preview");
  const errorBox = document.querySelector("#teacher-error");
  if (preview) preview.innerHTML = emptyTeacherPreview();
  errorBox?.classList.add("hidden");
}

function populateCreatorForm(values) {
  const form = document.querySelector("#teacher-form");
  if (!form) return;
  for (const [name, value] of Object.entries(values)) {
    const field = form.elements.namedItem(name);
    if (field) field.value = String(value ?? "");
  }
}

function bindCreatorPreviewActions() {
  document.querySelector("#play-creator-draft")?.addEventListener("click", () => {
    if (!state.creatorDraft) return;
    state.active = state.creatorDraft;
    resetRound(true);
  });
  document.querySelector("#download-creator-json")?.addEventListener("click", downloadCreatorDraft);
}

function downloadCreatorDraft() {
  if (!state.creatorDraft) return;
  const blob = new Blob([JSON.stringify(state.creatorDraft, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `${slugify(state.creatorDraft.title || "faultline-challenge")}.json`;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}

function slugify(value) {
  return String(value).toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "faultline-challenge";
}

function startChallenge(id) {
  const challenge = challenges.find((item) => item.id === id);
  if (!challenge) return;
  state.active = challenge;
  resetRound(true);
}

function resetRound(keepChallenge) {
  if (!keepChallenge && !state.active) return;
  state.phase = "inspect";
  state.selectedAnswer = null;
  state.selectedSentence = null;
  state.selectedFault = null;
  state.selectedVerification = null;
  state.usedHint = false;
  state.nudge = "";
  state.mistakes = 0;
  state.elapsed = 0;
  state.score = 0;
  state.startedAt = Date.now();
  state.focusTarget = "#round-title";
  render();
}

function exitGame() {
  stopTimer();
  state.active = null;
  state.view = "practice";
  state.focusTarget = "main h1";
  render();
}

function lockCrack() {
  if (state.selectedAnswer === null || state.selectedSentence === null) return;
  const answerCorrect = state.selectedAnswer === state.active.flawedAnswer;
  const sentenceCorrect = answerCorrect && state.selectedSentence === state.active.faultySentenceIndex;
  if (!sentenceCorrect) {
    state.mistakes += 1;
    if (state.soundOn) playTone(false);
    state.nudge = answerCorrect
      ? "You found the unstable answer, but not the sentence causing the crack."
      : "That answer is holding up. Compare the two explanations again.";
    if (state.mistakes >= 2) state.usedHint = true;
    state.focusTarget = "#lock-crack";
    render();
    return;
  }
  if (state.soundOn) playTone(true);
  state.nudge = "";
  state.phase = "diagnose";
  state.focusTarget = "#round-title";
  render();
}

function finalizeRound(strategy) {
  state.selectedVerification = strategy;
  state.elapsed = Math.floor((Date.now() - state.startedAt) / 1000);
  state.score = calculateScore({
    faultCorrect: state.selectedFault === state.active.faultType,
    verificationCorrect: strategy === state.active.verificationStrategy,
    elapsedSeconds: state.elapsed,
    usedHint: state.usedHint,
    mistakes: state.mistakes,
  });
  state.phase = "reveal";
  updateProgress(state.active);
  if (state.soundOn) playTone(state.score >= 80);
  state.focusTarget = "#round-title";
  render();
}

function nextChallenge() {
  const index = challenges.findIndex((item) => item.id === state.active.id);
  state.active = challenges[(index + 1) % challenges.length];
  resetRound(true);
}

function startTimer() {
  if (!state.active || state.phase === "reveal") return;
  state.timer = window.setInterval(() => {
    state.elapsed = Math.floor((Date.now() - state.startedAt) / 1000);
    const timer = document.querySelector("#timer");
    if (timer) timer.textContent = state.elapsed;
  }, 1000);
}

function stopTimer() {
  if (state.timer) window.clearInterval(state.timer);
  state.timer = null;
}

function updateProgress(challenge) {
  const result = {
    challengeId: challenge.id,
    selectedAnswer: state.selectedAnswer,
    selectedSentence: state.selectedSentence,
    selectedFaultType: state.selectedFault,
    selectedVerification: state.selectedVerification,
    score: state.score,
    elapsedSeconds: state.elapsed,
    usedHint: state.usedHint,
    completedAt: new Date().toISOString(),
  };
  state.progress = applyRoundResult(state.progress, challenge, result, todayKey());
  saveProgress();
}

function loadCreatorDraft() {
  try {
    const parsed = JSON.parse(safeStorageGet(CREATOR_STORAGE_KEY) || "null");
    if (!parsed) return null;
    const { challenge, errors } = buildCreatorChallenge(challengeToFormValues(parsed), parsed.id || `local-${Date.now()}`);
    return errors.length ? null : challenge;
  } catch {
    return null;
  }
}

function saveCreatorDraft() {
  if (state.creatorDraft) safeStorageSet(CREATOR_STORAGE_KEY, JSON.stringify(state.creatorDraft));
}

function loadProgress() {
  try {
    const parsed = JSON.parse(safeStorageGet(STORAGE_KEY) || "null");
    return normaliseProgress(parsed);
  } catch {
    return emptyProgress();
  }
}

function saveProgress() {
  safeStorageSet(STORAGE_KEY, JSON.stringify(state.progress));
}

function masteryRows() {
  return Object.entries(state.progress.mastery)
    .map(([type, value]) => ({ type, ...value, rate: value.attempts ? Math.round((value.correct / value.attempts) * 100) : 0 }))
    .sort((a, b) => b.attempts - a.attempts || b.rate - a.rate);
}

function dailyChallenge() {
  const date = new Date();
  const seed = Number(`${date.getUTCFullYear()}${date.getUTCMonth() + 1}${date.getUTCDate()}`);
  return challenges[seed % challenges.length];
}

function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

function optionSet(correct, all) {
  const seed = [...correct].reduce((sum, char) => sum + char.charCodeAt(0), 0);
  const others = all.filter((item) => item !== correct).sort((a, b) => hash(a, seed) - hash(b, seed)).slice(0, 3);
  return [correct, ...others].sort((a, b) => hash(a, seed + 11) - hash(b, seed + 11));
}

function hash(text, seed) {
  return [...text].reduce((sum, char) => (sum * 31 + char.charCodeAt(0) + seed) % 997, 7);
}

function playTone(success) {
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    const context = new AudioContextClass();
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = success ? "triangle" : "sawtooth";
    oscillator.frequency.setValueAtTime(success ? 520 : 180, context.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(success ? 880 : 120, context.currentTime + 0.18);
    gain.gain.setValueAtTime(0.07, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.22);
    oscillator.connect(gain); gain.connect(context.destination);
    oscillator.start(); oscillator.stop(context.currentTime + 0.23);
  } catch {
    // Sound is optional.
  }
}

function navButton(view, label) {
  return `<button class="${state.view === view ? "active" : ""}" data-view="${view}" ${state.view === view ? 'aria-current="page"' : ""}>${label}</button>`;
}

function mobileNavButton(view, icon, label) {
  return `<button class="${state.view === view ? "active" : ""}" data-view="${view}" ${state.view === view ? 'aria-current="page"' : ""}><span aria-hidden="true">${icon}</span><small>${label}</small></button>`;
}

function renderStatusRegion() {
  return `<div class="visually-hidden" id="app-status" role="status" aria-live="polite">${escapeHTML(storageNotice)}</div>`;
}

function restoreFocus() {
  if (!state.focusTarget) return;
  const selector = state.focusTarget;
  state.focusTarget = null;
  window.requestAnimationFrame(() => document.querySelector(selector)?.focus({ preventScroll: true }));
}

function safeStorageGet(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    setStorageNotice("Browser storage is unavailable. Progress will continue for this session only.");
    return null;
  }
}

function safeStorageSet(key, value) {
  try {
    localStorage.setItem(key, value);
    return true;
  } catch {
    setStorageNotice("Browser storage is unavailable. Progress will continue for this session only.");
    return false;
  }
}

function safeStorageRemove(key) {
  try {
    localStorage.removeItem(key);
    return true;
  } catch {
    setStorageNotice("Browser storage is unavailable. Changes apply to this session only.");
    return false;
  }
}

function setStorageNotice(message) {
  storageNotice = message;
  const status = document.querySelector?.("#app-status");
  if (status) status.textContent = message;
}

function logo(compact = false) {
  return `
    <div class="logo">
      <img
        src="/faultline-logo.png?v=5"
        alt="Faultline"
        class="logo-image ${compact ? "compact" : ""}"
      />
    </div>
  `;
}

function stepCard(number, icon, title, text, color) {
  return `<article class="step-card ${color}"><div class="step-card-top"><span>${number}</span><i>${icon}</i></div><h3>${title}</h3><p>${text}</p></article>`;
}

function pageHero(kicker, title, text) {
  return `<section class="page-hero"><div class="section-kicker">${kicker}</div><h1>${title}</h1><p>${text}</p></section>`;
}

function categoryFor(id) {
  return categories.find((category) => category.id === id) || categories[0];
}

function levelTitle(level) {
  if (level >= 8) return "Faultline Master";
  if (level >= 5) return "Evidence Tracker";
  if (level >= 3) return "Crack Detective";
  return "Reasoning Rookie";
}

function escapeHTML(value) {
  return String(value).replace(/[&<>'"]/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#039;", '"': "&quot;",
  })[character]);
}

function escapeAttribute(value) {
  return escapeHTML(value).replace(/`/g, "&#096;");
}
