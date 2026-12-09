(function () {
  const STORAGE_KEY = "cse_marathon_hub_v1";

  const defaultState = {
    theme: "light",
    userToggledTheme: false,
    activeView: "overview",
    activeTab: "goal",
    checks: {},
    quizAnswers: {},
    leetcodeLogs: []
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(defaultState);
      const parsed = { ...structuredClone(defaultState), ...JSON.parse(raw) };
      if (!parsed.userToggledTheme) {
        parsed.theme = "light";
      }
      return parsed;
    } catch {
      return structuredClone(defaultState);
    }
  }

  let state = loadState();

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => el.classList.remove("show"), 2200);
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme || "dark");
  }

  function updateProgressUI() {
    const phaseIds = Object.keys(window.CSE_PHASES || {});
    let totalAll = 0;
    let doneAll = 0;

    phaseIds.forEach((pid) => {
      const items = window.CSE_PHASES[pid].checklist || [];
      const done = items.filter((item) => !!state.checks[item.id]).length;
      totalAll += items.length;
      doneAll += done;
      const pct = items.length ? Math.round((done / items.length) * 100) : 0;
      const badge = document.querySelector(`[data-pct="${pid}"]`);
      if (badge) badge.textContent = `${pct}%`;
    });

    const overallPct = totalAll ? Math.round((doneAll / totalAll) * 100) : 0;
    document.getElementById("overall-pct").textContent = `${overallPct}%`;
    document.getElementById("overall-bar").style.width = `${overallPct}%`;
    document.getElementById("overall-counts").textContent = `${doneAll} / ${totalAll} tasks`;
    document.getElementById("lc-mini-badge").textContent = `LC: ${state.leetcodeLogs.length} solved`;
  }

  function setActiveNav() {
    document.querySelectorAll(".nav-item").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === state.activeView);
    });
  }

  function renderCodeBlock(codeText) {
    const id = "code-" + Math.random().toString(36).slice(2, 9);
    return `
      <div class="code-wrap">
        <button class="copy-btn" data-copy-target="${id}">Copy</button>
        <pre id="${id}" class="code-block">${escapeHtml(codeText)}</pre>
      </div>
    `;
  }

  function renderOverview() {
    const ov = window.CSE_OVERVIEW;
    return `
      <section class="hero-banner">
        <span class="hero-tag">${escapeHtml(ov.heroTag)}</span>
        <h2>${escapeHtml(ov.title)}</h2>
        <p>${escapeHtml(ov.subtitle)}</p>
      </section>

      <div class="grid-3">
        ${ov.whySlowedDown
          .map(
            (card) => `
          <div class="card">
            <h3>${escapeHtml(card.title)}</h3>
            <p>${escapeHtml(card.desc)}</p>
          </div>
        `
          )
          .join("")}
      </div>

      <div class="card">
        <h3>Your 26-Week Marathon Roadmap (Click Any Phase to Start)</h3>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Phase</th>
                <th>Timeline</th>
                <th>Topics Covered</th>
                <th>Portfolio Project (GitHub + LinkedIn)</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              ${ov.marathonTimeline
                .map(
                  (row) => `
                <tr>
                  <td><strong>${escapeHtml(row.phase)}</strong><br/><small>${escapeHtml(row.title)}</small></td>
                  <td>${escapeHtml(row.weeks)}</td>
                  <td>${escapeHtml(row.topics)}</td>
                  <td>${escapeHtml(row.project)}</td>
                  <td><button class="btn-primary jump-phase" data-jump="${escapeHtml(row.view)}">Open</button></td>
                </tr>
              `
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <h3>Daily &amp; Weekly College Time Table</h3>
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Day</th><th>Duration</th><th>Focus</th></tr>
              </thead>
              <tbody>
                ${ov.dailySchedule
                  .map(
                    (s) => `
                  <tr>
                    <td><strong>${escapeHtml(s.day)}</strong></td>
                    <td><code>${escapeHtml(s.block)}</code></td>
                    <td>${escapeHtml(s.task)}</td>
                  </tr>
                `
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </div>

        <div class="card">
          <h3>How to Follow This Website Without Getting Lost</h3>
          <ol>
            ${ov.howToUseTips.map((t) => `<li>${escapeHtml(t)}</li>`).join("")}
          </ol>
          <div class="callout analogy">
            <div class="callout-title">READY TO BEGIN TODAY?</div>
            Open <strong>Phase 0 · Launchpad</strong> and complete Day 1, then log your first Easy problem in <strong>LeetCode &amp; DSA Lab</strong>!
          </div>
          <button class="btn-primary jump-phase" data-jump="phase-0">Start Phase 0 Now &rarr;</button>
        </div>
      </div>
    `;
  }

  function renderPhase(phase) {
    const tabs = [
      { id: "goal", label: "1. Goal" },
      { id: "learn", label: "2. Learn (Basics → Adv)" },
      { id: "reallife", label: "3. Real-Life & Tasks" },
      { id: "project", label: "4. Portfolio Project" },
      { id: "practice", label: "5. Practice Lab" },
      { id: "checklist", label: "6. Checklist" }
    ];

    const currentTab = tabs.some((t) => t.id === state.activeTab) ? state.activeTab : "goal";

    let tabHtml = "";
    if (currentTab === "goal") {
      tabHtml = `
        <div class="card">
          <h3>Phase Goal</h3>
          <p>${escapeHtml(phase.goal.summary)}</p>
          <div class="callout">
            <div class="callout-title">WHY THIS MATTERS IN 2026–2027</div>
            ${escapeHtml(phase.goal.why2026)}
          </div>
          <div class="callout analogy">
            <div class="callout-title">MARATHON PACE NOTE</div>
            ${escapeHtml(phase.paceNote)}
          </div>
        </div>
        <div class="grid-2">
          <div class="card">
            <h3>What This Phase Unlocks</h3>
            <ul>
              ${phase.goal.unlocks.map((u) => `<li>${escapeHtml(u)}</li>`).join("")}
            </ul>
          </div>
          <div class="card">
            <h3>What Happens If You Skip This</h3>
            <p>${escapeHtml(phase.goal.ifSkipped)}</p>
          </div>
        </div>
      `;
    } else if (currentTab === "learn") {
      tabHtml = `
        <div class="card">
          <h3>Interactive Lessons (Click Any Topic to Expand)</h3>
          <p>${escapeHtml(phase.learn.intro)}</p>
        </div>
        ${phase.learn.lessons
          .map((lesson, idx) => {
            const lvlClass =
              lesson.level === "Beginner"
                ? "badge-beginner"
                : lesson.level === "Intermediate"
                ? "badge-intermediate"
                : "badge-advanced";
            return `
            <div class="accordion ${idx === 0 ? "open" : ""}">
              <button class="accordion-header" type="button">
                <span>
                  <span class="badge ${lvlClass}">${escapeHtml(lesson.level)}</span>
                  ${escapeHtml(lesson.title)}
                </span>
                <span class="accordion-arrow">&#9660;</span>
              </button>
              <div class="accordion-body">
                <div class="callout analogy">
                  <div class="callout-title">SIMPLE REAL-WORLD ANALOGY</div>
                  ${escapeHtml(lesson.analogy)}
                </div>
                ${
                  lesson.keywords && lesson.keywords.length
                    ? `
                  <div class="keyword-box">
                    <div class="keyword-box-title">Every Word &amp; Keyword Explained From Scratch</div>
                    <div class="keyword-list">
                      ${lesson.keywords
                        .map(
                          (kw) => `
                        <div class="keyword-item">
                          <strong>${escapeHtml(kw.term)}</strong>
                          <span>${escapeHtml(kw.meaning)}</span>
                        </div>
                      `
                        )
                        .join("")}
                    </div>
                  </div>
                `
                    : ""
                }
                ${lesson.contentHtml}
                ${lesson.codeSnippet ? renderCodeBlock(lesson.codeSnippet) : ""}
                ${
                  lesson.lineByLine && lesson.lineByLine.length
                    ? `
                  <div class="line-explain">
                    <div class="line-explain-title">LINE-BY-LINE TEACHER EXPLANATION</div>
                    <ol style="margin:0; padding-left:20px;">
                      ${lesson.lineByLine
                        .map(
                          (item) =>
                            `<li><code>${escapeHtml(item.code)}</code> &mdash; ${escapeHtml(item.explain)}</li>`
                        )
                        .join("")}
                    </ol>
                  </div>
                `
                    : ""
                }
                <div class="callout doubt">
                  <div class="callout-title">DOUBT CLEARER</div>
                  ${escapeHtml(lesson.doubtClearer)}
                </div>
              </div>
            </div>
          `;
          })
          .join("")}
        <div class="card">
          <h3>Best Free Videos &amp; Interactive Courses (Watch If You Prefer Visual Learning)</h3>
          <div class="grid-2">
            ${phase.learn.videos
              .map(
                (v) => `
              <div class="video-card">
                <strong>${escapeHtml(v.title)}</strong>
                <small>${escapeHtml(v.channel)}</small>
                <a class="video-link" href="${escapeHtml(v.url)}" target="_blank" rel="noopener noreferrer">Open Resource &nearr;</a>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      `;
    } else if (currentTab === "reallife") {
      tabHtml = `
        <div class="card">
          <h3>How Real Tech Companies Use This</h3>
          <div class="grid-2">
            ${phase.realLife.industryExamples
              .map(
                (ex) => `
              <div class="video-card">
                <strong>${escapeHtml(ex.company)}</strong>
                <p style="margin:4px 0 0; font-size:0.9rem;">${escapeHtml(ex.example)}</p>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
        <div class="card">
          <h3>Your Hands-On Real-Life Implementation Tasks</h3>
          <p>Complete these on your laptop in order so concepts turn into real muscle memory:</p>
          <ol>
            ${phase.realLife.tasks.map((t) => `<li>${escapeHtml(t)}</li>`).join("")}
          </ol>
        </div>
      `;
    } else if (currentTab === "project") {
      const p = phase.project;
      tabHtml = `
        <div class="card">
          <span class="badge badge-trend">${escapeHtml(p.trendBadge)}</span>
          <h3 style="margin-top:8px;">${escapeHtml(p.title)}</h3>
          <p>${escapeHtml(p.overview)}</p>
          <div class="callout">
            <div class="callout-title">SYSTEM ARCHITECTURE FLOW</div>
            <code>${escapeHtml(p.architecture)}</code>
          </div>
          <h4>Clean GitHub Folder Structure</h4>
          ${renderCodeBlock(p.folderStructure)}
        </div>

        <div class="card">
          <h3>Smart Build Plan: Self-Code vs. AI-Assisted</h3>
          <p>Notice where you MUST write code yourself vs. where you can safely use AI-generated code:</p>
          ${p.buildPlan
            .map(
              (b) => `
            <div class="callout ${b.mode === "self" ? "doubt" : "ai-note"}">
              <div class="callout-title">
                <span class="badge ${b.mode === "self" ? "badge-self" : "badge-ai"}">
                  ${b.mode === "self" ? "WRITE YOURSELF" : "YOU CAN USE CODE GENERATED BY AI"}
                </span>
                ${escapeHtml(b.part)}
              </div>
              ${escapeHtml(b.detail)}
            </div>
          `
            )
            .join("")}
        </div>

        <div class="grid-2">
          <div class="card">
            <h3>GitHub Proof-of-Work Checklist</h3>
            <ul>
              ${p.githubChecklist.map((g) => `<li>${escapeHtml(g)}</li>`).join("")}
            </ul>
          </div>
          <div class="card">
            <h3>LinkedIn Post Template (Copy &amp; Customize)</h3>
            ${renderCodeBlock(p.linkedinTemplate)}
          </div>
        </div>
      `;
    } else if (currentTab === "practice") {
      const pr = phase.practice;
      tabHtml = `
        <div class="card">
          <h3>Part A: Real-World Scenario &amp; Debugging Quiz</h3>
          <p>Test your real understanding (click an option to see instant feedback and why):</p>
        </div>
        ${pr.quiz
          .map((q, qIdx) => {
            const qKey = `${phase.id}-q-${qIdx}`;
            const chosen = state.quizAnswers[qKey];
            return `
            <div class="quiz-item" data-quiz-key="${qKey}" data-answer="${q.answerIndex}">
              <div class="quiz-q">Q${qIdx + 1}. ${escapeHtml(q.question)}</div>
              <div class="quiz-options">
                ${q.options
                  .map((opt, oIdx) => {
                    let cls = "quiz-opt";
                    if (chosen !== undefined) {
                      if (oIdx === q.answerIndex) cls += " correct";
                      else if (oIdx === chosen) cls += " wrong";
                    }
                    return `<button class="${cls}" data-opt="${oIdx}">${escapeHtml(opt)}</button>`;
                  })
                  .join("")}
              </div>
              <div class="quiz-feedback ${chosen !== undefined ? "show" : ""}">
                <strong>${chosen === q.answerIndex ? "Correct!" : "Explanation:"}</strong> ${escapeHtml(q.explanation)}
              </div>
            </div>
          `;
          })
          .join("")}

        <div class="card" style="margin-top:20px;">
          <h3>Part B: Hands-On Practice Challenges</h3>
          <p>Each exercise tells you clearly whether to code it purely yourself or practice with AI-generated boilerplate:</p>
        </div>
        ${pr.exercises
          .map(
            (ex, idx) => `
          <div class="accordion ${idx === 0 ? "open" : ""}">
            <button class="accordion-header" type="button">
              <span>
                <span class="badge ${ex.mode === "self" ? "badge-self" : "badge-ai"}">
                  ${ex.mode === "self" ? "Write Yourself" : "You can use code generated by AI"}
                </span>
                ${escapeHtml(ex.title)}
              </span>
              <span class="accordion-arrow">&#9660;</span>
            </button>
            <div class="accordion-body">
              <p style="margin-top:12px;">${escapeHtml(ex.prompt)}</p>
              <div class="callout doubt">
                <div class="callout-title">HINT</div>
                ${escapeHtml(ex.hint)}
              </div>
              <div class="callout analogy">
                <div class="callout-title">SOLUTION APPROACH</div>
                ${escapeHtml(ex.solution)}
              </div>
            </div>
          </div>
        `
          )
          .join("")}
      `;
    } else if (currentTab === "checklist") {
      const doneCount = phase.checklist.filter((c) => !!state.checks[c.id]).length;
      tabHtml = `
        <div class="card">
          <h3>Phase Mastery Checklist (${doneCount} / ${phase.checklist.length} Completed)</h3>
          <p>Check each item only after you have actually completed it hands-on. Progress saves automatically in your browser.</p>
          <div style="margin-top:12px;">
            ${phase.checklist
              .map((c) => {
                const checked = !!state.checks[c.id];
                return `
                <label class="check-row ${checked ? "done" : ""}">
                  <input type="checkbox" data-check-id="${escapeHtml(c.id)}" ${checked ? "checked" : ""} />
                  <span>${escapeHtml(c.text)}</span>
                </label>
              `;
              })
              .join("")}
          </div>
        </div>
      `;
    }

    return `
      <section class="hero-banner">
        <span class="hero-tag">${escapeHtml(phase.tag)}</span>
        <h2>${escapeHtml(phase.title)}</h2>
        <p>${escapeHtml(phase.subtitle)}</p>
      </section>

      <div class="phase-tabs" role="tablist">
        ${tabs
          .map(
            (t) => `
          <button class="phase-tab ${currentTab === t.id ? "active" : ""}" data-tab="${t.id}">
            ${escapeHtml(t.label)}
          </button>
        `
          )
          .join("")}
      </div>

      ${tabHtml}
    `;
  }

  function renderLeetCode() {
    const lc = window.CSE_LEETCODE;
    return `
      <section class="hero-banner">
        <span class="hero-tag">${escapeHtml(lc.heroTag)}</span>
        <h2>${escapeHtml(lc.title)}</h2>
        <p>${escapeHtml(lc.subtitle)}</p>
      </section>

      <div class="grid-2">
        ${lc.goldenRules
          .map(
            (r) => `
          <div class="card">
            <h3>${escapeHtml(r.title)}</h3>
            <p>${escapeHtml(r.body)}</p>
          </div>
        `
          )
          .join("")}
      </div>

      <div class="card">
        <h3>Log Your Daily Solved Question (${state.leetcodeLogs.length} Logged)</h3>
        <form id="lc-form" class="lc-form">
          <input type="text" id="lc-title" placeholder="Problem (e.g., 1. Two Sum)" required />
          <input type="text" id="lc-topic" placeholder="Topic (e.g., HashMap)" required />
          <select id="lc-diff">
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>
          <input type="text" id="lc-note" placeholder="Key pattern note (1 line)" required />
          <button type="submit" class="btn-primary">+ Add</button>
        </form>
        ${
          state.leetcodeLogs.length === 0
            ? `<p style="color:var(--text-muted); margin:0;">No problems logged yet. Solve 1 Easy Array problem today and add it here!</p>`
            : `
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Date</th><th>Problem</th><th>Topic</th><th>Difficulty</th><th>Pattern Note</th><th></th></tr>
              </thead>
              <tbody>
                ${state.leetcodeLogs
                  .slice()
                  .reverse()
                  .map(
                    (log) => `
                  <tr>
                    <td>${escapeHtml(log.date)}</td>
                    <td><strong>${escapeHtml(log.title)}</strong></td>
                    <td>${escapeHtml(log.topic)}</td>
                    <td><span class="badge ${
                      log.diff === "Easy"
                        ? "badge-beginner"
                        : log.diff === "Medium"
                        ? "badge-intermediate"
                        : "badge-advanced"
                    }">${escapeHtml(log.diff)}</span></td>
                    <td>${escapeHtml(log.note)}</td>
                    <td><button class="btn-ghost danger del-lc" data-lc-id="${escapeHtml(log.id)}">Del</button></td>
                  </tr>
                `
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        `
        }
      </div>

      <div class="card">
        <h3>7-Stage Topic Sequence (Across Your 26-Week Marathon)</h3>
        ${lc.stages
          .map(
            (st, idx) => `
          <div class="accordion ${idx === 0 ? "open" : ""}">
            <button class="accordion-header" type="button">
              <span><span class="badge badge-trend">${escapeHtml(st.weeks)}</span> ${escapeHtml(st.topic)}</span>
              <span class="accordion-arrow">&#9660;</span>
            </button>
            <div class="accordion-body">
              <p style="margin-top:10px;"><strong>Why this matters:</strong> ${escapeHtml(st.why)}</p>
              <strong>Must-Do Starter Problems:</strong>
              <ul>
                ${st.starterProblems.map((p) => `<li>${escapeHtml(p)}</li>`).join("")}
              </ul>
            </div>
          </div>
        `
          )
          .join("")}
      </div>

      <div class="card">
        <h3>Free DSA Problem Sheets</h3>
        <div class="grid-2">
          ${lc.resources
            .map(
              (r) => `
            <div class="video-card">
              <strong>${escapeHtml(r.title)}</strong>
              <small>${escapeHtml(r.channel)}</small>
              <a class="video-link" href="${escapeHtml(r.url)}" target="_blank" rel="noopener noreferrer">Open Sheet &nearr;</a>
            </div>
          `
            )
            .join("")}
        </div>
      </div>
    `;
  }

  function render() {
    const main = document.getElementById("main-content");
    if (state.activeView === "overview") {
      main.innerHTML = renderOverview();
    } else if (state.activeView === "leetcode") {
      main.innerHTML = renderLeetCode();
    } else if (window.CSE_PHASES[state.activeView]) {
      main.innerHTML = renderPhase(window.CSE_PHASES[state.activeView]);
    } else {
      state.activeView = "overview";
      main.innerHTML = renderOverview();
    }
    setActiveNav();
    updateProgressUI();
    attachDynamicHandlers();
  }

  function attachDynamicHandlers() {
    // Jump buttons
    document.querySelectorAll(".jump-phase").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeView = btn.dataset.jump;
        state.activeTab = "goal";
        saveState();
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    // Phase sub-tabs
    document.querySelectorAll(".phase-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        state.activeTab = tab.dataset.tab;
        saveState();
        render();
      });
    });

    // Accordions
    document.querySelectorAll(".accordion-header").forEach((hdr) => {
      hdr.addEventListener("click", () => {
        hdr.parentElement.classList.toggle("open");
      });
    });

    // Copy buttons
    document.querySelectorAll(".copy-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = document.getElementById(btn.dataset.copyTarget);
        if (!target) return;
        navigator.clipboard.writeText(target.textContent).then(
          () => showToast("Copied to clipboard!"),
          () => showToast("Copy failed — select text manually")
        );
      });
    });

    // Quiz clicks
    document.querySelectorAll(".quiz-item").forEach((qEl) => {
      const key = qEl.dataset.quizKey;
      qEl.querySelectorAll(".quiz-opt").forEach((optBtn) => {
        optBtn.addEventListener("click", () => {
          state.quizAnswers[key] = Number(optBtn.dataset.opt);
          saveState();
          render();
        });
      });
    });

    // Checklist checkboxes
    document.querySelectorAll("[data-check-id]").forEach((cb) => {
      cb.addEventListener("change", () => {
        state.checks[cb.dataset.checkId] = cb.checked;
        saveState();
        render();
      });
    });

    // LeetCode form
    const lcForm = document.getElementById("lc-form");
    if (lcForm) {
      lcForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const title = document.getElementById("lc-title").value.trim();
        const topic = document.getElementById("lc-topic").value.trim();
        const diff = document.getElementById("lc-diff").value;
        const note = document.getElementById("lc-note").value.trim();
        if (!title || !topic || !note) return;
        state.leetcodeLogs.push({
          id: Date.now().toString(36),
          date: new Date().toISOString().slice(0, 10),
          title,
          topic,
          diff,
          note
        });
        saveState();
        showToast("LeetCode problem logged!");
        render();
      });
    }

    document.querySelectorAll(".del-lc").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.leetcodeLogs = state.leetcodeLogs.filter((l) => l.id !== btn.dataset.lcId);
        saveState();
        render();
      });
    });
  }

  // Sidebar navigation & global controls
  document.querySelectorAll(".nav-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeView = btn.dataset.view;
      state.activeTab = "goal";
      saveState();
      document.getElementById("sidebar").classList.remove("open");
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  function toggleTheme() {
    state.theme = state.theme === "dark" ? "light" : "dark";
    state.userToggledTheme = true;
    applyTheme();
    saveState();
  }

  document.getElementById("theme-toggle").addEventListener("click", toggleTheme);
  document.getElementById("theme-toggle-mobile").addEventListener("click", toggleTheme);
  document.getElementById("menu-toggle").addEventListener("click", () => {
    document.getElementById("sidebar").classList.toggle("open");
  });

  document.getElementById("export-btn").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "cse-marathon-progress.json";
    a.click();
    URL.revokeObjectURL(url);
    showToast("Progress exported!");
  });

  document.getElementById("reset-btn").addEventListener("click", () => {
    if (!confirm("Reset all saved checklists, quiz answers, and LeetCode logs?")) return;
    state = structuredClone(defaultState);
    applyTheme();
    saveState();
    render();
    showToast("Progress reset");
  });

  applyTheme();
  render();
})();
