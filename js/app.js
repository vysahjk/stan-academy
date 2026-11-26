/* =========================================================
   STAN ACADEMY — logique de l'application
   ========================================================= */
(() => {
  "use strict";

  const $ = (sel) => document.querySelector(sel);
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const shuffle = (arr) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;

  const el = {
    screens: {
      start: $("#screenStart"),
      quiz: $("#screenQuiz"),
      result: $("#screenResult")
    },
    startForm: $("#startForm"),
    playerName: $("#playerName"),
    mascot: $("#mascot"),
    qIndex: $("#qIndex"),
    qTotal: $("#qTotal"),
    timer: $("#timer"),
    timerFill: $("#timerFill"),
    timerText: $("#timerText"),
    scoreText: $("#scoreText"),
    scorePill: document.querySelector(".score-pill"),
    combo: $("#combo"),
    lightstick: $("#lightstick"),
    comboText: $("#comboText"),
    progressFill: $("#progressFill"),
    questionCard: $("#questionCard"),
    qCategory: $("#qCategory"),
    qType: $("#qType"),
    qEmoji: $("#qEmoji"),
    qText: $("#qText"),
    answers: $("#answers"),
    jokerBtn: $("#jokerBtn"),
    feedback: $("#feedback"),
    fbEmoji: $("#fbEmoji"),
    fbTitle: $("#fbTitle"),
    fbPoints: $("#fbPoints"),
    fbFact: $("#fbFact"),
    nextBtn: $("#nextBtn"),
    soundToggle: $("#soundToggle"),
    toast: $("#toast")
  };

  const TIMER_CIRC = 2 * Math.PI * 52;
  const RING_CIRC = 2 * Math.PI * 50;

  let state = null;
  let timerId = null;

  /* ---------------- Son (Web Audio, sans fichier) ---------------- */
  const sound = {
    ctx: null,
    enabled: true,
    unlock() {
      if (!this.ctx) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (Ctx) this.ctx = new Ctx();
      }
      if (this.ctx && this.ctx.state === "suspended") this.ctx.resume();
    },
    play(notes, { type = "sine", dur = 0.14, gap = 0.09, vol = 0.12 } = {}) {
      if (!this.enabled || !this.ctx) return;
      const t0 = this.ctx.currentTime;
      notes.forEach((freq, i) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        const start = t0 + i * gap;
        osc.type = type;
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(vol, start + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + dur);
        osc.connect(gain).connect(this.ctx.destination);
        osc.start(start);
        osc.stop(start + dur + 0.05);
      });
    },
    good() { this.play([659, 880, 1175], { type: "triangle" }); },
    combo() { this.play([523, 659, 784, 1047, 1319], { type: "triangle", gap: 0.07 }); },
    bad() { this.play([330, 247], { type: "sawtooth", dur: 0.22, gap: 0.16, vol: 0.06 }); },
    tick() { this.play([1400], { type: "square", dur: 0.04, vol: 0.03 }); },
    click() { this.play([880], { type: "sine", dur: 0.06, vol: 0.05 }); },
    fanfare() { this.play([523, 659, 784, 1047, 784, 1047, 1319], { type: "triangle", gap: 0.12, dur: 0.22 }); }
  };

  el.soundToggle.addEventListener("click", () => {
    sound.enabled = !sound.enabled;
    sound.unlock();
    el.soundToggle.setAttribute("aria-pressed", String(sound.enabled));
    if (sound.enabled) sound.click();
  });

  /* ---------------- Confettis ---------------- */
  const confetti = (() => {
    const canvas = $("#confetti");
    const ctx = canvas.getContext("2d");
    const extras = ["#ff4fa3", "#8b5cf6", "#06b6d4", "#ffe14d"];
    let parts = [];

    // Surtout la couleur du lightstick choisi, avec une pincée d'autres teintes
    function palette() {
      const style = getComputedStyle(document.body);
      const accent = style.getPropertyValue("--accent").trim();
      const accent2 = style.getPropertyValue("--accent-2").trim();
      return [accent, accent, accent, accent, accent2, accent2, "#ffffff", pick(extras)];
    }
    let running = false;

    function resize() {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    window.addEventListener("resize", resize);
    resize();

    function spawn(x, y, n, spread, power) {
      if (reducedMotion) n = Math.min(n, 12);
      const colors = palette();
      for (let i = 0; i < n; i++) {
        const angle = -Math.PI / 2 + (Math.random() - 0.5) * spread;
        const speed = power * (0.5 + Math.random() * 0.7);
        parts.push({
          x, y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: 6 + Math.random() * 8,
          rot: Math.random() * Math.PI,
          vr: (Math.random() - 0.5) * 0.3,
          color: pick(colors),
          shape: pick(["rect", "circle", "heart"]),
          life: 0,
          max: 120 + Math.random() * 60
        });
      }
      if (!running) {
        running = true;
        requestAnimationFrame(loop);
      }
    }

    function heart(s) {
      ctx.beginPath();
      ctx.moveTo(0, s * 0.3);
      ctx.bezierCurveTo(-s, -s * 0.4, -s * 0.4, -s, 0, -s * 0.35);
      ctx.bezierCurveTo(s * 0.4, -s, s, -s * 0.4, 0, s * 0.3);
      ctx.fill();
    }

    function loop() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      parts = parts.filter((p) => p.life < p.max && p.y < window.innerHeight + 40);
      for (const p of parts) {
        p.life++;
        p.vy += 0.18;
        p.vx *= 0.99;
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vr;
        ctx.save();
        ctx.globalAlpha = Math.max(0, 1 - p.life / p.max);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        if (p.shape === "rect") ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
        else if (p.shape === "circle") { ctx.beginPath(); ctx.arc(0, 0, p.size / 3, 0, Math.PI * 2); ctx.fill(); }
        else heart(p.size * 0.7);
        ctx.restore();
      }
      if (parts.length) requestAnimationFrame(loop);
      else { running = false; ctx.clearRect(0, 0, canvas.width, canvas.height); }
    }

    return {
      burstAt(node, n = 40) {
        const r = node.getBoundingClientRect();
        spawn(r.left + r.width / 2, r.top + r.height / 2, n, Math.PI * 1.2, 11);
      },
      celebrate() {
        const w = window.innerWidth;
        const h = window.innerHeight;
        spawn(w * 0.15, h * 0.9, 70, Math.PI * 0.7, 18);
        spawn(w * 0.85, h * 0.9, 70, Math.PI * 0.7, 18);
        setTimeout(() => spawn(w * 0.5, h * 0.6, 90, Math.PI * 1.6, 15), 350);
      }
    };
  })();

  /* ---------------- Décor : émojis flottants ---------------- */
  (function initFloaters() {
    const box = document.querySelector(".floaters");
    for (let i = 0; i < 16; i++) {
      const s = document.createElement("span");
      s.textContent = FLOATERS[i % FLOATERS.length];
      s.style.left = `${Math.random() * 100}%`;
      s.style.setProperty("--size", `${18 + Math.random() * 26}px`);
      s.style.setProperty("--dur", `${14 + Math.random() * 14}s`);
      s.style.setProperty("--delay", `${-Math.random() * 25}s`);
      s.style.setProperty("--sway", `${(Math.random() - 0.5) * 120}px`);
      box.appendChild(s);
    }
  })();

  /* ---------------- Effet 3D au survol ---------------- */
  function attachTilt(node, strength = 8) {
    if (!finePointer || reducedMotion) return;
    node.addEventListener("pointermove", (e) => {
      const r = node.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      node.style.setProperty("--ry", `${x * strength}deg`);
      node.style.setProperty("--rx", `${-y * strength}deg`);
    });
    node.addEventListener("pointerleave", () => {
      node.style.setProperty("--ry", "0deg");
      node.style.setProperty("--rx", "0deg");
    });
  }
  document.querySelectorAll(".tilt").forEach((n) => attachTilt(n, 6));

  /* ---------------- Navigation entre écrans ---------------- */
  function showScreen(name) {
    const next = el.screens[name];
    const current = Object.values(el.screens).find((s) => s.classList.contains("is-active"));
    if (current && current !== next) {
      current.classList.remove("is-active");
      current.classList.add("is-leaving");
      setTimeout(() => {
        current.classList.remove("is-leaving");
        next.classList.add("is-active");
        window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
      }, reducedMotion ? 0 : 380);
    } else {
      next.classList.add("is-active");
    }
  }

  /* ---------------- Choix du lightstick ---------------- */
  document.querySelectorAll('input[name="stick"]').forEach((input) => {
    input.addEventListener("change", () => {
      document.body.dataset.stick = input.value;
      sound.unlock();
      sound.click();
    });
  });

  /* ---------------- Démarrage ---------------- */
  el.startForm.addEventListener("submit", (e) => {
    e.preventDefault();
    sound.unlock();
    startGame();
  });

  // Tirage varié : quelques questions de chaque format, puis au plus
  // 2 questions par catégorie pour éviter les parties monotones
  function drawQuestions() {
    const ofType = (type) => shuffle(QUESTION_POOL.filter((q) => (q.type || "qcm") === type));
    const picked = [...ofType("vf").slice(0, 2), ...ofType("emoji").slice(0, 2), ...ofType("intrus").slice(0, 1)];
    const perCat = {};
    picked.forEach((q) => { perCat[q.cat] = (perCat[q.cat] || 0) + 1; });

    for (const q of ofType("qcm")) {
      if (picked.length >= QUIZ_LENGTH) break;
      if ((perCat[q.cat] || 0) >= 2) continue;
      picked.push(q);
      perCat[q.cat] = (perCat[q.cat] || 0) + 1;
    }
    for (const q of shuffle(QUESTION_POOL)) {
      if (picked.length >= QUIZ_LENGTH) break;
      if (!picked.includes(q)) picked.push(q);
    }
    return shuffle(picked);
  }

  function startGame() {
    const name = el.playerName.value.trim();
    const questions = drawQuestions().map((q) => {
      if (q.type === "vf") {
        return { ...q, options: ["Vrai", "Faux"], correct: q.truth ? 0 : 1 };
      }
      const correctText = q.answers[0];
      const options = shuffle(q.answers);
      return { ...q, options, correct: options.indexOf(correctText) };
    });

    state = {
      name,
      questions,
      index: 0,
      score: 0,
      combo: 0,
      bestCombo: 0,
      jokerUsed: false,
      history: [],
      startedAt: 0,
      answered: false,
      mascot: pick(MASCOTS)
    };

    el.qTotal.textContent = questions.length;
    el.scoreText.textContent = "0";
    el.mascot.textContent = state.mascot;
    el.jokerBtn.disabled = false;
    updateCombo();
    showScreen("quiz");
    setTimeout(renderQuestion, reducedMotion ? 0 : 400);
  }

  /* ---------------- Affichage d'une question ---------------- */
  function renderQuestion() {
    const q = state.questions[state.index];
    state.answered = false;

    el.qIndex.textContent = state.index + 1;
    el.progressFill.style.width = `${(state.index / state.questions.length) * 100}%`;
    el.qCategory.textContent = q.cat;
    const type = QUESTION_TYPES[q.type];
    el.qType.hidden = !type;
    if (type) el.qType.textContent = `${type.emoji} ${type.label}`;
    el.qEmoji.textContent = q.riddle || q.emoji;
    el.qEmoji.classList.toggle("is-riddle", q.type === "emoji");
    el.qText.textContent = q.q;

    el.questionCard.classList.remove("enter");
    void el.questionCard.offsetWidth; // relance l'animation
    el.questionCard.classList.add("enter");

    const isVf = q.type === "vf";
    const keys = isVf ? "VF" : "ABCD";
    el.answers.innerHTML = "";
    el.answers.classList.toggle("is-vf", isVf);
    q.options.forEach((text, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "answer";
      btn.style.setProperty("--i", i);
      btn.innerHTML = `<span class="key">${keys[i]}</span><span class="label"></span><span class="mark" aria-hidden="true"></span>`;
      btn.querySelector(".label").textContent = text;
      btn.setAttribute("aria-label", `Réponse ${keys[i]} : ${text}`);
      btn.addEventListener("click", () => choose(i));
      attachTilt(btn, 10);
      el.answers.appendChild(btn);
    });

    // Pas de 50/50 sur un vrai ou faux : il ne resterait qu'une réponse
    el.jokerBtn.disabled = state.jokerUsed || isVf;
    el.feedback.classList.remove("is-open", "is-good", "is-bad");
    startTimer();
  }

  /* ---------------- Chrono ---------------- */
  function startTimer() {
    stopTimer();
    state.startedAt = performance.now();
    let lastSecond = QUESTION_TIME;
    el.timer.classList.remove("is-urgent");
    el.timerFill.style.strokeDasharray = TIMER_CIRC;
    el.timerFill.style.strokeDashoffset = 0;
    el.timerText.textContent = QUESTION_TIME;

    timerId = setInterval(() => {
      const elapsed = (performance.now() - state.startedAt) / 1000;
      const remaining = Math.max(0, QUESTION_TIME - elapsed);
      const sec = Math.ceil(remaining);
      el.timerFill.style.strokeDashoffset = TIMER_CIRC * (1 - remaining / QUESTION_TIME);
      el.timerText.textContent = sec;
      if (sec <= 5 && !el.timer.classList.contains("is-urgent")) el.timer.classList.add("is-urgent");
      if (sec !== lastSecond && sec <= 5 && sec > 0) sound.tick();
      lastSecond = sec;
      if (remaining <= 0) {
        stopTimer();
        choose(null);
      }
    }, 100);
  }

  function stopTimer() {
    if (timerId) clearInterval(timerId);
    timerId = null;
  }

  /* ---------------- Joker 50/50 ---------------- */
  el.jokerBtn.addEventListener("click", () => {
    if (!state || state.jokerUsed || state.answered) return;
    state.jokerUsed = true;
    el.jokerBtn.disabled = true;
    const q = state.questions[state.index];
    const buttons = [...el.answers.children];
    const wrong = shuffle(buttons.map((_, i) => i).filter((i) => i !== q.correct)).slice(0, 2);
    wrong.forEach((i) => {
      buttons[i].classList.add("is-removed");
      buttons[i].disabled = true;
    });
    sound.play([988, 740], { type: "triangle", gap: 0.08 });
    reactMascot("🪄");
  });

  /* ---------------- Réponse ---------------- */
  function choose(i) {
    if (!state || state.answered) return;
    state.answered = true;
    stopTimer();
    el.jokerBtn.disabled = true;

    const q = state.questions[state.index];
    const buttons = [...el.answers.children];
    const elapsed = Math.min(QUESTION_TIME, (performance.now() - state.startedAt) / 1000);
    const remaining = Math.max(0, QUESTION_TIME - elapsed);
    const ok = i === q.correct;
    let points = 0;

    buttons.forEach((b, idx) => {
      b.disabled = true;
      if (idx === q.correct) {
        b.classList.add("is-correct");
        b.querySelector(".mark").textContent = "✅";
      } else if (idx === i) {
        b.classList.add("is-wrong");
        b.querySelector(".mark").textContent = "❌";
      } else {
        b.classList.add("is-dim");
      }
    });

    if (ok) {
      state.combo++;
      state.bestCombo = Math.max(state.bestCombo, state.combo);
      const multiplier = 1 + Math.min(state.combo - 1, 5) * 0.2;
      points = Math.round((100 + remaining * 5) * multiplier);
      state.score += points;
      animateNumber(el.scoreText, state.score - points, state.score, 600);
      el.scorePill.classList.remove("bump");
      void el.scorePill.offsetWidth;
      el.scorePill.classList.add("bump");
      confetti.burstAt(buttons[i], state.combo >= 3 ? 60 : 36);
      if (state.combo >= 3) sound.combo();
      else sound.good();
      reactMascot(pick(["🥳", "😍", "🤩", "😎"]));
    } else {
      state.combo = 0;
      el.lightstick.classList.remove("is-flicker");
      void el.lightstick.offsetWidth;
      el.lightstick.classList.add("is-flicker");
      el.answers.classList.remove("shake");
      void el.answers.offsetWidth;
      el.answers.classList.add("shake");
      sound.bad();
      reactMascot(pick(["😭", "😵", "🥺", "🫠"]));
    }
    updateCombo();

    state.history.push({
      q: q.q,
      cat: q.cat,
      chosen: i === null ? null : q.options[i],
      correct: q.options[q.correct],
      ok,
      time: elapsed,
      points
    });

    showFeedback(ok, i === null, points, q.fact);
  }

  function showFeedback(ok, timedOut, points, fact) {
    let reaction;
    if (ok) reaction = state.combo >= 3 ? pick(REACTIONS.combo) : pick(REACTIONS.good);
    else reaction = timedOut ? pick(REACTIONS.timeout) : pick(REACTIONS.bad);

    el.fbEmoji.textContent = reaction.emoji;
    el.fbTitle.textContent = reaction.title;
    el.fbPoints.textContent = ok
      ? `+${points} pts${state.combo >= 2 ? ` · combo x${state.combo} 🔥` : ""}`
      : `+0 pt · la bonne réponse : ${state.questions[state.index].options[state.questions[state.index].correct]}`;
    el.fbFact.textContent = `💡 ${fact}`;

    const isLast = state.index === state.questions.length - 1;
    el.nextBtn.innerHTML = isLast ? 'Voir mon verdict <span aria-hidden="true">🎤</span>' : 'Suivant <span aria-hidden="true">→</span>';

    el.feedback.classList.remove("is-good", "is-bad");
    el.feedback.classList.add(ok ? "is-good" : "is-bad");
    setTimeout(() => {
      el.feedback.classList.add("is-open");
      el.nextBtn.focus({ preventScroll: true });
    }, 450);
  }

  el.nextBtn.addEventListener("click", nextQuestion);

  function nextQuestion() {
    if (!state || !state.answered) return;
    sound.click();
    el.feedback.classList.remove("is-open");
    if (state.index < state.questions.length - 1) {
      state.index++;
      setTimeout(renderQuestion, reducedMotion ? 0 : 280);
    } else {
      el.progressFill.style.width = "100%";
      setTimeout(finish, reducedMotion ? 0 : 500);
    }
  }

  function updateCombo() {
    el.comboText.textContent = state.combo;
    el.combo.classList.toggle("is-hot", state.combo >= 2);
    const level = state.combo >= 4 ? 3 : state.combo >= 2 ? 2 : state.combo;
    el.lightstick.dataset.level = level;
  }

  function reactMascot(emoji) {
    el.mascot.textContent = emoji;
    el.mascot.classList.remove("react");
    void el.mascot.offsetWidth;
    el.mascot.classList.add("react");
    clearTimeout(reactMascot.t);
    reactMascot.t = setTimeout(() => { el.mascot.textContent = state.mascot; }, 1400);
  }

  function animateNumber(node, from, to, duration, format = (v) => Math.round(v)) {
    if (reducedMotion) { node.textContent = format(to); return; }
    const t0 = performance.now();
    const step = (now) => {
      const p = Math.min(1, (now - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      node.textContent = format(from + (to - from) * eased);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  /* ---------------- Clavier ---------------- */
  document.addEventListener("keydown", (e) => {
    if (!state || !el.screens.quiz.classList.contains("is-active")) return;
    const vfKey = { v: 0, f: 1 }[e.key.toLowerCase()];
    const isVf = el.answers.classList.contains("is-vf");
    if (!state.answered && isVf && vfKey !== undefined) {
      choose(vfKey);
    } else if (!state.answered && ["1", "2", "3", "4"].includes(e.key)) {
      const idx = Number(e.key) - 1;
      const btn = el.answers.children[idx];
      if (btn && !btn.disabled) choose(idx);
    } else if (state.answered && e.key === "Enter" && document.activeElement !== el.nextBtn) {
      nextQuestion();
    }
  });

  /* ---------------- Résultat personnalisé ---------------- */
  function hash(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function buildProfile(s) {
    const total = s.history.length;
    const correct = s.history.filter((h) => h.ok).length;
    const ratio = correct / total;
    const goodTimes = s.history.filter((h) => h.ok).map((h) => h.time);
    const avgTime = s.history.reduce((a, h) => a + h.time, 0) / total;
    const fastest = goodTimes.length ? Math.min(...goodTimes) : null;

    const profile = PROFILES.filter((p) => ratio >= p.min).pop();

    let position;
    if (ratio >= 0.9 && s.bestCombo >= 8) position = "Leader & Center 👑";
    else if (ratio >= 0.6 && avgTime < 6) position = "Main Dancer (réflexes de félin) ⚡";
    else if (ratio >= 0.7 && !s.jokerUsed) position = "Main Vocal (zéro fausse note) 🎙️";
    else if (s.bestCombo >= 4) position = "Main Rapper (enchaînements de feu) 🔥";
    else if (ratio < 0.4) position = "Visual (on te garde pour ta beauté) 💅";
    else position = "Maknae chaotique et attachant·e 🍼";

    const cleanName = s.name.replace(/[^\p{L}\p{N}]/gu, "");
    const seed = hash(`${cleanName.toLowerCase()}|${correct}|${s.bestCombo}`);
    const stageBase = cleanName ? cleanName.toUpperCase() : "MYSTERY STAN";
    const stageName = `${STAGE_PREFIXES[seed % STAGE_PREFIXES.length]} ${stageBase}`;
    const fandomBase = (cleanName || "MYST").slice(0, 4).toUpperCase();
    const fandom = `${fandomBase}${FANDOM_SUFFIXES[(seed >>> 4) % FANDOM_SUFFIXES.length]}`;
    const concept = CONCEPTS[(seed >>> 8) % CONCEPTS.length];

    return { profile, position, stageName, fandom, concept, correct, total, ratio, avgTime, fastest };
  }

  function finish() {
    stopTimer();
    const r = buildProfile(state);
    state.result = r;

    $("#rName").textContent = state.name || "toi";
    $("#rAvatar").textContent = r.profile.emoji;
    $("#resultTitle").textContent = r.profile.title;
    $("#rDesc").textContent = r.profile.desc;
    $("#rStage").textContent = r.stageName;
    $("#rPosition").textContent = r.position;
    $("#rConcept").textContent = r.concept;
    $("#rFandom").textContent = r.fandom;
    const stick = LIGHTSTICKS[document.body.dataset.stick] || LIGHTSTICKS.pink;
    const stickEl = $("#rStick");
    stickEl.innerHTML = '<span class="stick-dot"></span><span class="stick-name"></span><small></small>';
    stickEl.querySelector(".stick-name").textContent = stick.name;
    stickEl.querySelector("small").textContent = stick.line;

    // Stats
    $("#sCorrect").textContent = `${r.correct}/${r.total}`;
    $("#sStreak").textContent = state.bestCombo;
    $("#sFastest").textContent = r.fastest === null ? "–" : `${r.fastest.toFixed(1)} s`;
    $("#sAvg").textContent = `${r.avgTime.toFixed(1)} s`;
    $("#sJoker").textContent = state.jokerUsed ? "Utilisé" : "Gardé";
    document.querySelectorAll(".stat").forEach((s, i) => s.style.setProperty("--i", i));

    const ring = $("#ringFill");
    ring.style.strokeDasharray = RING_CIRC;
    ring.style.strokeDashoffset = RING_CIRC;

    // Barres par catégorie
    const cats = {};
    state.history.forEach((h) => {
      cats[h.cat] = cats[h.cat] || { ok: 0, total: 0 };
      cats[h.cat].total++;
      if (h.ok) cats[h.cat].ok++;
    });
    const catBox = $("#catBars");
    catBox.innerHTML = "";
    Object.entries(cats)
      .sort((a, b) => b[1].ok / b[1].total - a[1].ok / a[1].total)
      .forEach(([name, c]) => {
        const row = document.createElement("div");
        row.className = "cat-row";
        row.innerHTML = `<span></span><div class="cat-bar"><i></i></div><em>${c.ok}/${c.total}</em>`;
        row.querySelector("span").textContent = name;
        row.dataset.pct = (c.ok / c.total) * 100;
        catBox.appendChild(row);
      });

    // Récapitulatif
    const recap = $("#recap");
    recap.innerHTML = "";
    state.history.forEach((h, i) => {
      const li = document.createElement("li");
      li.className = h.ok ? "ok" : "ko";
      li.style.setProperty("--i", i);
      li.innerHTML = `<span class="r-icon">${h.ok ? "✅" : h.chosen === null ? "⏰" : "❌"}</span>
        <div><p class="r-q"></p><p class="r-a"></p></div>`;
      li.querySelector(".r-q").textContent = h.q;
      const a = li.querySelector(".r-a");
      if (h.ok) {
        a.innerHTML = `Bonne réponse : <b></b> · ${h.time.toFixed(1)} s · +${h.points} pts`;
        a.querySelector("b").textContent = h.correct;
      } else {
        a.innerHTML = `Ta réponse : <b class="mine"></b> · La bonne : <b class="right"></b>`;
        a.querySelector(".mine").textContent = h.chosen === null ? "temps écoulé" : h.chosen;
        a.querySelector(".right").textContent = h.correct;
      }
      recap.appendChild(li);
    });

    showScreen("result");

    // Animations différées une fois l'écran visible
    setTimeout(() => {
      ring.style.strokeDashoffset = RING_CIRC * (1 - r.ratio);
      animateNumber($("#sPercent"), 0, r.ratio * 100, 1800, (v) => `${Math.round(v)}%`);
      animateNumber($("#sScore"), 0, state.score, 1800);
      catBox.querySelectorAll(".cat-row").forEach((row) => {
        row.querySelector("i").style.width = `${row.dataset.pct}%`;
      });
      sound.fanfare();
      confetti.celebrate();
      if (r.ratio >= 0.75) setTimeout(() => confetti.celebrate(), 1200);
    }, reducedMotion ? 0 : 500);
  }

  /* ---------------- Actions finales ---------------- */
  $("#replayBtn").addEventListener("click", () => {
    sound.click();
    showScreen("start");
    setTimeout(() => el.playerName.focus({ preventScroll: true }), 500);
  });

  $("#shareBtn").addEventListener("click", async () => {
    const r = state.result;
    const text = [
      `🎤 STAN ACADEMY — ${state.name || "Mystery Stan"}`,
      `${r.profile.emoji} ${r.profile.title}`,
      `✅ ${r.correct}/${r.total} · 🏆 ${state.score} pts · 🔥 combo x${state.bestCombo}`,
      `🎤 Nom de scène : ${r.stageName}`,
      `💃 Position : ${r.position}`,
      `🎬 Prochain comeback : ${r.concept}`,
      `🔦 Lightstick : ${(LIGHTSTICKS[document.body.dataset.stick] || LIGHTSTICKS.pink).name}`,
      `Et toi, tu fais combien ? 💖`
    ].join("\n");
    try {
      await navigator.clipboard.writeText(text);
      showToast("Copié ! Va narguer tes ami·es 😎");
    } catch {
      showToast("Impossible de copier automatiquement 😢");
    }
  });

  function showToast(msg) {
    el.toast.textContent = msg;
    el.toast.classList.add("is-on");
    clearTimeout(showToast.t);
    showToast.t = setTimeout(() => el.toast.classList.remove("is-on"), 2600);
  }

  /* ---------------- Installation : fonctionnement hors ligne ---------------- */
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("sw.js").catch(() => {});
    });
  }
})();
