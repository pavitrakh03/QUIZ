/**
 * THE BIG BRAIN BATTLE — HANDLOOM EDITION
 * Vanilla JS, no build step, no dependencies.
 * QUESTIONS comes from js/questions.js (loaded before this file).
 */
(function () {
  "use strict";

  const TIME_PER_Q = 20; // seconds, Battle mode only
  const LB_KEY = "bigBrainBattle_leaderboard";
  const LB_MAX = 10;

  // ---------------------------------------------------------------
  // DOM refs
  // ---------------------------------------------------------------
  const screens = {
    start: document.getElementById("screen-start"),
    quiz: document.getElementById("screen-quiz"),
    result: document.getElementById("screen-result"),
    leaderboard: document.getElementById("screen-leaderboard"),
  };

  const playerNameInput = document.getElementById("playerName");
  const btnStart = document.getElementById("btnStart");
  const btnShowLeaderboard = document.getElementById("btnShowLeaderboard");

  const loomTracker = document.getElementById("loomTracker");
  const loomTrackerFinal = document.getElementById("loomTrackerFinal");
  const hudCounter = document.getElementById("hudCounter");
  const hudScore = document.getElementById("hudScore");
  const hudStreak = document.getElementById("hudStreak");
  const hudTimerWrap = document.getElementById("hudTimerWrap");
  const hudTimer = document.getElementById("hudTimer");
  const timerTrackWrap = document.getElementById("timerTrackWrap");
  const timerFill = document.getElementById("timerFill");

  const questionText = document.getElementById("questionText");
  const optionsGrid = document.getElementById("optionsGrid");
  const weaverNote = document.getElementById("weaverNote");
  const btnNext = document.getElementById("btnNext");
  const liveRegion = document.getElementById("liveRegion");

  const resultScore = document.getElementById("resultScore");
  const resultRank = document.getElementById("resultRank");
  const resultBlurb = document.getElementById("resultBlurb");
  const statAccuracy = document.getElementById("statAccuracy");
  const statStreak = document.getElementById("statStreak");
  const statTime = document.getElementById("statTime");
  const btnSaveScore = document.getElementById("btnSaveScore");
  const saveConfirm = document.getElementById("saveConfirm");
  const btnRestart = document.getElementById("btnRestart");
  const btnCopyResult = document.getElementById("btnCopyResult");
  const btnGoLeaderboard = document.getElementById("btnGoLeaderboard");

  const lbList = document.getElementById("lbList");
  const lbEmpty = document.getElementById("lbEmpty");
  const btnLbBack = document.getElementById("btnLbBack");
  const btnLbClear = document.getElementById("btnLbClear");

  // ---------------------------------------------------------------
  // State
  // ---------------------------------------------------------------
  let deck = [];
  let current = 0;
  let score = 0;
  let streak = 0;
  let bestStreak = 0;
  let cellStates = []; // "pending" | "correct" | "wrong"
  let timedMode = true;
  let timerId = null;
  let timeLeft = TIME_PER_Q;
  let startedAt = 0;
  let finishedAt = 0;
  let answered = false;
  let playerName = "";

  // ---------------------------------------------------------------
  // Helpers
  // ---------------------------------------------------------------
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function buildDeck() {
    const shuffledQuestions = shuffle(QUESTIONS);
    return shuffledQuestions.map((q) => {
      const optionOrder = shuffle(q.options.map((_, i) => i));
      const options = optionOrder.map((i) => q.options[i]);
      const correct = optionOrder.indexOf(q.correct);
      return { q: q.q, note: q.note, options, correct };
    });
  }

  function showScreen(name) {
    Object.values(screens).forEach((s) => s.classList.remove("active"));
    screens[name].classList.add("active");
    window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
  }

  function announce(msg) {
    liveRegion.textContent = msg;
  }

  function formatTime(totalSeconds) {
    const m = Math.floor(totalSeconds / 60);
    const s = Math.floor(totalSeconds % 60);
    return m + ":" + String(s).padStart(2, "0");
  }

  function letterFor(i) {
    return String.fromCharCode(65 + i);
  }

  function rankFor(score) {
    if (score >= 27) return {
      title: "Master Weaver",
      blurb: "Your loom runs on instinct — very few know the craft this well."
    };
    if (score >= 20) return {
      title: "Skilled Karigar",
      blurb: "A steady hand at the loom. Solid command of the craft and its history."
    };
    if (score >= 12) return {
      title: "Apprentice on the Loom",
      blurb: "You know the warp from the weft. A little more practice and you'll run the loom solo."
    };
    return {
      title: "First Thread",
      blurb: "Every weaver starts with a single thread. Go again and tighten the pattern."
    };
  }

  // ---------------------------------------------------------------
  // Loom Tracker rendering
  // ---------------------------------------------------------------
  function buildLoomTracker(container, count) {
    container.innerHTML = "";
    for (let i = 0; i < count; i++) {
      const cell = document.createElement("span");
      cell.className = "loom-cell";
      cell.dataset.state = "pending";
      container.appendChild(cell);
    }
  }

  function updateLoomTracker(container) {
    const cells = container.children;
    for (let i = 0; i < cells.length; i++) {
      cells[i].dataset.state = cellStates[i] === "pending" ? (i === current ? "current" : "pending") : cellStates[i];
    }
  }

  // ---------------------------------------------------------------
  // Quiz flow
  // ---------------------------------------------------------------
  function startQuiz() {
    playerName = playerNameInput.value.trim() || "Anonymous Weaver";
    timedMode = document.querySelector('input[name="mode"]:checked').value === "timed";

    deck = buildDeck();
    current = 0;
    score = 0;
    streak = 0;
    bestStreak = 0;
    cellStates = new Array(deck.length).fill("pending");
    startedAt = Date.now();

    buildLoomTracker(loomTracker, deck.length);
    timerTrackWrap.hidden = !timedMode;
    hudTimerWrap.hidden = !timedMode;

    showScreen("quiz");
    renderQuestion();
  }

  function renderQuestion() {
    answered = false;
    const item = deck[current];

    hudCounter.textContent = "Q " + String(current + 1).padStart(2, "0") + " / " + deck.length;
    hudScore.textContent = "Score: " + score;
    if (streak >= 3) {
      hudStreak.hidden = false;
      hudStreak.textContent = "🧵 Streak ×" + streak;
    } else {
      hudStreak.hidden = true;
    }

    updateLoomTracker(loomTracker);

    questionText.textContent = item.q;
    optionsGrid.innerHTML = "";
    item.options.forEach((opt, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      btn.innerHTML = '<span class="opt-letter">' + letterFor(i) + ")</span><span>" + escapeHtml(opt) + "</span>";
      btn.addEventListener("click", () => selectOption(i));
      optionsGrid.appendChild(btn);
    });

    weaverNote.hidden = true;
    btnNext.hidden = true;

    if (timedMode) startTimer();
  }

  function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

  function startTimer() {
    clearInterval(timerId);
    timeLeft = TIME_PER_Q;
    hudTimer.textContent = "0:" + String(timeLeft).padStart(2, "0");
    timerFill.style.width = "100%";
    hudTimerWrap.dataset.low = "false";

    timerId = setInterval(() => {
      timeLeft -= 0.1;
      if (timeLeft <= 0) {
        timeLeft = 0;
        clearInterval(timerId);
        selectOption(-1); // timeout = no answer
      }
      const pct = Math.max(0, (timeLeft / TIME_PER_Q) * 100);
      timerFill.style.width = pct + "%";
      hudTimer.textContent = "0:" + String(Math.ceil(timeLeft)).padStart(2, "0");
      hudTimerWrap.dataset.low = timeLeft <= 5 ? "true" : "false";
    }, 100);
  }

  function selectOption(i) {
    if (answered) return;
    answered = true;
    clearInterval(timerId);

    const item = deck[current];
    const buttons = optionsGrid.querySelectorAll(".option-btn");
    const isCorrect = i === item.correct;

    buttons.forEach((b) => (b.disabled = true));

    if (isCorrect) {
      buttons[i].dataset.result = "correct";
      score++;
      streak++;
      bestStreak = Math.max(bestStreak, streak);
      cellStates[current] = "correct";
      announce("Correct. " + item.note);
    } else {
      if (i >= 0) buttons[i].dataset.result = "wrong";
      buttons[item.correct].dataset.result = "reveal";
      streak = 0;
      cellStates[current] = "wrong";
      announce((i === -1 ? "Time's up. " : "Not quite. ") + item.note);
    }

    weaverNote.textContent = item.note;
    weaverNote.hidden = false;
    btnNext.hidden = false;
    btnNext.focus();

    updateLoomTracker(loomTracker);
    hudScore.textContent = "Score: " + score;
    if (streak >= 3) {
      hudStreak.hidden = false;
      hudStreak.textContent = "🧵 Streak ×" + streak;
    } else {
      hudStreak.hidden = true;
    }
  }

  function nextQuestion() {
    current++;
    if (current < deck.length) {
      renderQuestion();
    } else {
      finishQuiz();
    }
  }

  function finishQuiz() {
    clearInterval(timerId);
    finishedAt = Date.now();
    const elapsedSec = Math.round((finishedAt - startedAt) / 1000);
    const accuracy = Math.round((score / deck.length) * 100);
    const rank = rankFor(score);

    buildLoomTracker(loomTrackerFinal, deck.length);
    for (let i = 0; i < cellStates.length; i++) {
      loomTrackerFinal.children[i].dataset.state = cellStates[i];
    }

    resultScore.textContent = score + " / " + deck.length;
    resultRank.textContent = rank.title;
    resultBlurb.textContent = rank.blurb;
    statAccuracy.textContent = accuracy + "%";
    statStreak.textContent = bestStreak;
    statTime.textContent = formatTime(elapsedSec);

    btnSaveScore.disabled = false;
    saveConfirm.hidden = true;

    // stash for save/copy
    finishQuiz._data = { score, total: deck.length, accuracy, elapsedSec, rank: rank.title, mode: timedMode ? "Battle" : "Practice" };

    showScreen("result");
  }

  // ---------------------------------------------------------------
  // Leaderboard (localStorage — this device only)
  // ---------------------------------------------------------------
  function readLeaderboard() {
    try {
      const raw = localStorage.getItem(LB_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  function writeLeaderboard(list) {
    try {
      localStorage.setItem(LB_KEY, JSON.stringify(list));
    } catch (e) {
      /* storage unavailable — fail silently, quiz still works */
    }
  }

  function saveScore() {
    const d = finishQuiz._data;
    if (!d) return;
    const list = readLeaderboard();
    list.push({
      name: playerName,
      score: d.score,
      total: d.total,
      accuracy: d.accuracy,
      time: d.elapsedSec,
      mode: d.mode,
      date: new Date().toISOString().slice(0, 10),
    });
    list.sort((a, b) => b.score - a.score || a.time - b.time);
    writeLeaderboard(list.slice(0, LB_MAX));

    saveConfirm.hidden = false;
    btnSaveScore.disabled = true;
  }

  function renderLeaderboard() {
    const list = readLeaderboard();
    lbList.innerHTML = "";
    if (list.length === 0) {
      lbEmpty.hidden = false;
      return;
    }
    lbEmpty.hidden = true;
    list.forEach((entry) => {
      const li = document.createElement("li");
      const modeTag = entry.mode === "Practice" ? " · practice" : "";
      li.innerHTML =
        '<span class="lb-name"></span>' +
        '<span class="lb-score"></span>' +
        '<span class="lb-meta"></span>';
      li.querySelector(".lb-name").textContent = entry.name;
      li.querySelector(".lb-score").textContent = entry.score + "/" + entry.total;
      li.querySelector(".lb-meta").textContent = formatTime(entry.time) + modeTag;
      lbList.appendChild(li);
    });
  }

  function clearLeaderboard() {
    if (!confirm("Clear all saved scores on this device? This can't be undone.")) return;
    writeLeaderboard([]);
    renderLeaderboard();
  }

  // ---------------------------------------------------------------
  // Copy result to clipboard
  // ---------------------------------------------------------------
  function copyResult() {
    const d = finishQuiz._data;
    if (!d) return;
    const text =
      playerName + " scored " + d.score + "/" + d.total +
      " (" + d.accuracy + "%) on The Big Brain Battle: Handloom Edition — " +
      d.rank + ", in " + formatTime(d.elapsedSec) + ". #NationalHandloomDay";

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => announce("Result copied to clipboard."),
        () => announce("Couldn't copy automatically — result: " + text)
      );
    } else {
      announce("Result: " + text);
    }
  }

  // ---------------------------------------------------------------
  // Wiring
  // ---------------------------------------------------------------
  btnStart.addEventListener("click", startQuiz);
  btnShowLeaderboard.addEventListener("click", () => {
    renderLeaderboard();
    showScreen("leaderboard");
  });
  btnNext.addEventListener("click", nextQuestion);
  btnSaveScore.addEventListener("click", saveScore);
  btnRestart.addEventListener("click", () => showScreen("start"));
  btnCopyResult.addEventListener("click", copyResult);
  btnGoLeaderboard.addEventListener("click", () => {
    renderLeaderboard();
    showScreen("leaderboard");
  });
  btnLbBack.addEventListener("click", () => showScreen("start"));
  btnLbClear.addEventListener("click", clearLeaderboard);

  playerNameInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") startQuiz();
  });

  // mode-toggle highlight (class-based, works without :has() support)
  const modeOptions = document.querySelectorAll(".mode-option");
  function syncModeHighlight() {
    modeOptions.forEach((label) => {
      const input = label.querySelector("input");
      label.classList.toggle("is-checked", input.checked);
    });
  }
  modeOptions.forEach((label) => {
    label.querySelector("input").addEventListener("change", syncModeHighlight);
  });
  syncModeHighlight();

  // keyboard shortcuts during quiz: 1-4 / A-D to answer, Enter to continue
  document.addEventListener("keydown", (e) => {
    if (!screens.quiz.classList.contains("active")) return;
    const key = e.key.toLowerCase();
    const map = { "1": 0, "2": 1, "3": 2, "4": 3, a: 0, b: 1, c: 2, d: 3 };
    if (key in map && !answered) {
      const idx = map[key];
      const buttons = optionsGrid.querySelectorAll(".option-btn");
      if (buttons[idx]) selectOption(idx);
    } else if (key === "enter" && answered && !btnNext.hidden) {
      nextQuestion();
    }
  });
})();
