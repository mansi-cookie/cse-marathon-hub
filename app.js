(function () {
  const STORAGE_KEY = "cse_marathon_sakura_v1";

  const defaultState = {
    theme: "light",
    breeze: true,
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
      return { ...structuredClone(defaultState), ...JSON.parse(raw) };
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
    document.documentElement.setAttribute("data-theme", state.theme || "light");
  }

  /* Helper to draw a realistic 5-petal sakura blossom in SVG */
  function flower(x, y, scale, c1, c2, rot = 0) {
    return `
      <g transform="translate(${x},${y}) rotate(${rot}) scale(${scale})">
        <ellipse cx="0" cy="-7" rx="4.6" ry="6.8" fill="${c1}"/>
        <ellipse cx="6.7" cy="-2.2" rx="4.6" ry="6.8" transform="rotate(72 6.7 -2.2)" fill="${c2}"/>
        <ellipse cx="4.1" cy="5.7" rx="4.6" ry="6.8" transform="rotate(144 4.1 5.7)" fill="${c1}"/>
        <ellipse cx="-4.1" cy="5.7" rx="4.6" ry="6.8" transform="rotate(216 -4.1 5.7)" fill="${c2}"/>
        <ellipse cx="-6.7" cy="-2.2" rx="4.6" ry="6.8" transform="rotate(288 -6.7 -2.2)" fill="${c1}"/>
        <circle cx="0" cy="0" r="3.1" fill="#f59e0b" opacity="0.6"/>
        <circle cx="0" cy="0" r="1.5" fill="#fef3c7"/>
      </g>
    `;
  }

  /* Lush, Blossom-Loaded Sakura Branch SVG for Hero Banners */
  const HERO_BRANCH_SVG = `
    <svg class="hero-branch-art" viewBox="0 0 360 215" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <!-- Breeze flow ribbons -->
      <path d="M12 48 Q110 22 215 48" stroke="#f472b6" stroke-width="1.3" stroke-dasharray="4 5" fill="none" opacity="0.5"/>
      <path d="M35 92 Q135 66 240 94" stroke="#a78bfa" stroke-width="1.2" stroke-dasharray="3 6" fill="none" opacity="0.48"/>
      <path d="M55 142 Q155 118 265 148" stroke="#f9a8d4" stroke-width="1.2" stroke-dasharray="4 6" fill="none" opacity="0.45"/>

      <!-- Main & secondary branches -->
      <path d="M365 16 Q280 28 215 60 Q145 94 68 112" stroke="#532d44" stroke-width="6" stroke-linecap="round" fill="none"/>
      <path d="M250 44 Q212 18 170 12" stroke="#532d44" stroke-width="3.2" stroke-linecap="round" fill="none"/>
      <path d="M210 62 Q196 105 162 142" stroke="#532d44" stroke-width="3" stroke-linecap="round" fill="none"/>
      <path d="M148 88 Q116 58 84 44" stroke="#532d44" stroke-width="2.6" stroke-linecap="round" fill="none"/>
      <path d="M120 98 Q104 134 78 158" stroke="#532d44" stroke-width="2.4" stroke-linecap="round" fill="none"/>

      <!-- Rich sakura leaves along the twigs -->
      <ellipse cx="290" cy="40" rx="11" ry="4.5" transform="rotate(24 290 40)" fill="#86efac" opacity="0.9"/>
      <ellipse cx="235" cy="24" rx="10" ry="4.2" transform="rotate(-32 235 24)" fill="#4ade80" opacity="0.72"/>
      <ellipse cx="192" cy="82" rx="10.5" ry="4.2" transform="rotate(35 192 82)" fill="#86efac" opacity="0.88"/>
      <ellipse cx="164" cy="44" rx="9.5" ry="4" transform="rotate(-22 164 44)" fill="#86efac" opacity="0.85"/>
      <ellipse cx="136" cy="116" rx="10" ry="4" transform="rotate(-35 136 116)" fill="#4ade80" opacity="0.75"/>
      <ellipse cx="106" cy="64" rx="9" ry="3.8" transform="rotate(28 106 64)" fill="#86efac" opacity="0.88"/>
      <ellipse cx="86" cy="134" rx="9" ry="3.8" transform="rotate(18 86 134)" fill="#86efac" opacity="0.82"/>
      <ellipse cx="58" cy="100" rx="8.5" ry="3.6" transform="rotate(-18 58 100)" fill="#4ade80" opacity="0.78"/>

      <!-- Full, dense sakura flower clusters loading the entire branch -->
      ${flower(325, 22, 1.25, "#fbcfe8", "#f9a8d4", 12)}
      ${flower(298, 16, 0.95, "#fce7f3", "#fbcfe8", 35)}
      ${flower(278, 34, 1.32, "#f9a8d4", "#fbcfe8", -15)}
      ${flower(252, 46, 1.15, "#fce7f3", "#ddd6fe", 22)}
      ${flower(226, 28, 1.05, "#fbcfe8", "#f9a8d4", 8)}
      ${flower(196, 16, 0.92, "#ddd6fe", "#fbcfe8", -24)}
      ${flower(168, 14, 0.85, "#fbcfe8", "#fce7f3", 18)}
      ${flower(222, 62, 1.35, "#f9a8d4", "#fce7f3", 4)}
      ${flower(196, 54, 1.08, "#fbcfe8", "#ddd6fe", -10)}
      ${flower(176, 78, 1.22, "#fce7f3", "#f9a8d4", 26)}
      ${flower(202, 102, 1.05, "#fbcfe8", "#f9a8d4", -18)}
      ${flower(178, 124, 1.12, "#f9a8d4", "#fce7f3", 14)}
      ${flower(158, 144, 0.92, "#ddd6fe", "#fbcfe8", 30)}
      ${flower(148, 86, 1.24, "#fbcfe8", "#f9a8d4", -8)}
      ${flower(122, 66, 1.05, "#fce7f3", "#fbcfe8", 15)}
      ${flower(92, 46, 0.9, "#f9a8d4", "#ddd6fe", -20)}
      ${flower(118, 98, 1.16, "#f9a8d4", "#fbcfe8", 10)}
      ${flower(94, 110, 1.0, "#fce7f3", "#f9a8d4", -12)}
      ${flower(76, 154, 0.86, "#fbcfe8", "#ddd6fe", 24)}
      ${flower(66, 114, 0.96, "#fbcfe8", "#fce7f3", 5)}

      <!-- Flowing petals & sakura leaves carried by the breeze -->
      <ellipse cx="44" cy="72" rx="6" ry="2.8" transform="rotate(-28 44 72)" fill="#f9a8d4" opacity="0.9"/>
      <ellipse cx="24" cy="96" rx="5.5" ry="2.6" transform="rotate(18 24 96)" fill="#fbcfe8" opacity="0.92"/>
      <ellipse cx="40" cy="138" rx="5.8" ry="2.7" transform="rotate(-14 40 138)" fill="#ddd6fe" opacity="0.88"/>
      <ellipse cx="14" cy="128" rx="5" ry="2.3" transform="rotate(28 14 128)" fill="#f9a8d4" opacity="0.82"/>
      <ellipse cx="118" cy="166" rx="5.5" ry="2.6" transform="rotate(-22 118 166)" fill="#fbcfe8" opacity="0.88"/>
      <ellipse cx="142" cy="184" rx="5" ry="2.4" transform="rotate(15 142 184)" fill="#86efac" opacity="0.72"/>
      <ellipse cx="246" cy="134" rx="5.2" ry="2.5" transform="rotate(-30 246 134)" fill="#f9a8d4" opacity="0.82"/>
      <ellipse cx="290" cy="96" rx="5" ry="2.4" transform="rotate(22 290 96)" fill="#ddd6fe" opacity="0.85"/>
    </svg>
  `;

  /* Flowing Sakura Leaves & Blossoms Accent for Specific Panels */
  const PANEL_FLOW_SVG = `
    <svg class="panel-sakura-flow" viewBox="0 0 160 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M165 88 Q115 78 72 86" stroke="#6b4257" stroke-width="2.4" stroke-linecap="round" fill="none" opacity="0.65"/>
      <path d="M22 64 Q75 44 132 54" stroke="#f472b6" stroke-width="1" stroke-dasharray="3 4" fill="none" opacity="0.45"/>
      <ellipse cx="122" cy="74" rx="8" ry="3.2" transform="rotate(-24 122 74)" fill="#86efac" opacity="0.75"/>
      <ellipse cx="86" cy="88" rx="7" ry="3" transform="rotate(18 86 88)" fill="#86efac" opacity="0.7"/>
      ${flower(140, 82, 0.88, "#fbcfe8", "#f9a8d4", 12)}
      ${flower(112, 82, 0.72, "#fce7f3", "#ddd6fe", -16)}
      ${flower(76, 84, 0.65, "#f9a8d4", "#fbcfe8", 22)}
      <ellipse cx="52" cy="68" rx="4.8" ry="2.2" transform="rotate(-26 52 68)" fill="#f9a8d4" opacity="0.85"/>
      <ellipse cx="32" cy="54" rx="4.5" ry="2" transform="rotate(15 32 54)" fill="#ddd6fe" opacity="0.82"/>
      <ellipse cx="64" cy="46" rx="4.2" ry="2" transform="rotate(-10 64 46)" fill="#fbcfe8" opacity="0.8"/>
    </svg>
  `;

  /* Growing Sakura Tree SVG based on overall progress percentage (0 - 100%) */
  function renderSakuraTree(pct) {
    const wrap = document.getElementById("sakura-tree-wrap");
    const labelEl = document.getElementById("tree-stage-label");
    if (!wrap || !labelEl) return;

    let stageLabel = "Stage 1 · Sprouting Seed";
    let stageArt = "";

    if (pct === 0) {
      stageLabel = "Stage 1 · Sprouting Seed (Complete a task!)";
      stageArt = `
        <g class="tree-sway">
          <path d="M110 102 Q110 86 112 76" stroke="#4d7c0f" stroke-width="3" stroke-linecap="round" fill="none"/>
          <ellipse cx="104" cy="80" rx="7" ry="4" transform="rotate(-28 104 80)" fill="#86efac"/>
          <ellipse cx="117" cy="77" rx="7" ry="4" transform="rotate(25 117 77)" fill="#4ade80"/>
          <circle cx="112" cy="73" r="3.5" fill="#f9a8d4"/>
        </g>
      `;
    } else if (pct < 25) {
      stageLabel = "Stage 2 · Young Sakura Sapling";
      stageArt = `
        <g class="tree-sway">
          <path d="M110 102 Q107 78 111 54" stroke="#6b4257" stroke-width="4.5" stroke-linecap="round" fill="none"/>
          <path d="M109 76 Q96 66 89 60" stroke="#6b4257" stroke-width="2.5" stroke-linecap="round" fill="none"/>
          <path d="M110 68 Q124 58 132 53" stroke="#6b4257" stroke-width="2.5" stroke-linecap="round" fill="none"/>
          <ellipse cx="87" cy="58" rx="8" ry="4.5" transform="rotate(-20 87 58)" fill="#86efac"/>
          <ellipse cx="134" cy="52" rx="8" ry="4.5" transform="rotate(20 134 52)" fill="#86efac"/>
          <circle cx="111" cy="51" r="7" fill="#fbcfe8"/>
          <circle cx="91" cy="60" r="5.5" fill="#f9a8d4"/>
          <circle cx="131" cy="54" r="5.5" fill="#ddd6fe"/>
        </g>
      `;
    } else if (pct < 50) {
      stageLabel = "Stage 3 · First Spring Blossoms";
      stageArt = `
        <g class="tree-sway">
          <path d="M110 102 Q106 76 111 46" stroke="#5b344c" stroke-width="6" stroke-linecap="round" fill="none"/>
          <path d="M108 75 Q88 62 76 52" stroke="#5b344c" stroke-width="3.2" stroke-linecap="round" fill="none"/>
          <path d="M110 66 Q130 52 142 46" stroke="#5b344c" stroke-width="3.2" stroke-linecap="round" fill="none"/>
          <circle cx="76" cy="50" r="14" fill="#fbcfe8" opacity="0.92"/>
          <circle cx="142" cy="45" r="14" fill="#f9a8d4" opacity="0.92"/>
          <circle cx="111" cy="39" r="17" fill="#fce7f3" opacity="0.95"/>
          <circle cx="98" cy="44" r="12" fill="#ddd6fe" opacity="0.82"/>
          <circle cx="123" cy="46" r="11" fill="#f472b6" opacity="0.55"/>
        </g>
      `;
    } else if (pct < 80) {
      stageLabel = "Stage 4 · Radiant Sakura Bloom";
      stageArt = `
        <g class="tree-sway">
          <path d="M110 102 Q105 74 110 42" stroke="#5b344c" stroke-width="7.5" stroke-linecap="round" fill="none"/>
          <path d="M108 74 Q82 58 68 48" stroke="#5b344c" stroke-width="4" stroke-linecap="round" fill="none"/>
          <path d="M110 64 Q136 48 150 42" stroke="#5b344c" stroke-width="4" stroke-linecap="round" fill="none"/>
          <circle cx="68" cy="48" r="18" fill="#fbcfe8"/>
          <circle cx="150" cy="44" r="18" fill="#f9a8d4"/>
          <circle cx="110" cy="30" r="22" fill="#fce7f3"/>
          <circle cx="88" cy="36" r="17" fill="#f9a8d4" opacity="0.9"/>
          <circle cx="132" cy="36" r="17" fill="#ddd6fe" opacity="0.88"/>
          <circle cx="110" cy="46" r="16" fill="#f472b6" opacity="0.65"/>
          <circle cx="82" cy="56" r="12" fill="#fce7f3" opacity="0.9"/>
          <circle cx="138" cy="55" r="12" fill="#fbcfe8" opacity="0.9"/>
        </g>
      `;
    } else {
      stageLabel = "Stage 5 · Full Imperial Sakura Mastery!";
      stageArt = `
        <g class="tree-sway">
          <path d="M110 102 Q104 72 110 40" stroke="#4a263d" stroke-width="8.5" stroke-linecap="round" fill="none"/>
          <path d="M108 74 Q76 58 58 46" stroke="#4a263d" stroke-width="4.5" stroke-linecap="round" fill="none"/>
          <path d="M110 64 Q142 48 160 40" stroke="#4a263d" stroke-width="4.5" stroke-linecap="round" fill="none"/>
          <circle cx="62" cy="48" r="22" fill="#f9a8d4"/>
          <circle cx="156" cy="44" r="22" fill="#fbcfe8"/>
          <circle cx="110" cy="25" r="26" fill="#fce7f3"/>
          <circle cx="84" cy="32" r="20" fill="#fbcfe8"/>
          <circle cx="136" cy="32" r="20" fill="#ddd6fe" opacity="0.92"/>
          <circle cx="110" cy="44" r="20" fill="#f472b6" opacity="0.72"/>
          <circle cx="78" cy="56" r="15" fill="#fce7f3"/>
          <circle cx="142" cy="56" r="15" fill="#f9a8d4"/>
          <!-- Champagne gold mastery sparkles -->
          <circle cx="50" cy="24" r="2.2" fill="#eab37e"/>
          <circle cx="170" cy="22" r="2.4" fill="#eab37e"/>
          <circle cx="110" cy="6" r="2.5" fill="#eab37e"/>
          <circle cx="145" cy="75" r="2" fill="#f472b6"/>
        </g>
      `;
    }

    labelEl.textContent = stageLabel;
    wrap.innerHTML = `
      <svg class="sakura-tree-svg" viewBox="0 0 220 112" xmlns="http://www.w3.org/2000/svg">
        <!-- Lavender-moss ground mound -->
        <ellipse cx="110" cy="104" rx="68" ry="7" fill="rgba(167, 139, 250, 0.25)"/>
        <ellipse cx="110" cy="103" rx="48" ry="4.5" fill="rgba(244, 114, 182, 0.26)"/>
        ${stageArt}
      </svg>
    `;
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
    renderSakuraTree(overallPct);
  }

  function setActiveNav() {
    document.querySelectorAll(".nav-item").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === state.activeView);
    });
  }

  function renderHero(tag, title, subtitle) {
    return `
      <section class="hero-banner">
        ${HERO_BRANCH_SVG}
        <div class="hero-content">
          <span class="hero-tag">${escapeHtml(tag)}</span>
          <h2>${escapeHtml(title)}</h2>
          <p>${escapeHtml(subtitle)}</p>
        </div>
      </section>
    `;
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
      ${renderHero(ov.heroTag, ov.title, ov.subtitle)}

      <div class="grid-3">
        ${ov.whySlowedDown
          .map(
            (card, idx) => `
          <div class="card ${idx % 2 === 0 ? "blossom-panel" : ""}">
            ${idx % 2 === 0 ? PANEL_FLOW_SVG : ""}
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

        <div class="card blossom-panel">
          ${PANEL_FLOW_SVG}
          <h3>How to Follow This Website Without Getting Lost</h3>
          <ol>
            ${ov.howToUseTips.map((t) => `<li>${escapeHtml(t)}</li>`).join("")}
          </ol>
          <div class="callout analogy">
            <div class="callout-title">READY TO GROW YOUR SAKURA TREE?</div>
            Open <strong>Phase 0 · Launchpad</strong> and complete Day 1, then check off tasks to watch your tree bloom!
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
        <div class="card blossom-panel">
          ${PANEL_FLOW_SVG}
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
        <div class="card blossom-panel">
          ${PANEL_FLOW_SVG}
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
        <div class="card blossom-panel">
          ${PANEL_FLOW_SVG}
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

        <div class="card blossom-panel">
          ${PANEL_FLOW_SVG}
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
        <div class="card blossom-panel">
          ${PANEL_FLOW_SVG}
          <h3>Phase Mastery Checklist (${doneCount} / ${phase.checklist.length} Completed)</h3>
          <p>Check each item after you complete it hands-on—your Sakura Tree grows as you progress!</p>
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
      ${renderHero(phase.tag, phase.title, phase.subtitle)}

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
      ${renderHero(lc.heroTag, lc.title, lc.subtitle)}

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
    document.querySelectorAll(".jump-phase").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeView = btn.dataset.jump;
        state.activeTab = "goal";
        saveState();
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    document.querySelectorAll(".phase-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        state.activeTab = tab.dataset.tab;
        saveState();
        render();
      });
    });

    document.querySelectorAll(".accordion-header").forEach((hdr) => {
      hdr.addEventListener("click", () => {
        hdr.parentElement.classList.toggle("open");
      });
    });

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

    document.querySelectorAll("[data-check-id]").forEach((cb) => {
      cb.addEventListener("change", () => {
        state.checks[cb.dataset.checkId] = cb.checked;
        saveState();
        render();
      });
    });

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

  /* Floating Cherry Blossom Breeze Animation */
  function initSakuraBreeze() {
    const canvas = document.getElementById("sakura-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener("resize", resize);

    const petalColors = [
      "rgba(251, 207, 232, 0.85)",
      "rgba(249, 168, 212, 0.78)",
      "rgba(244, 114, 182, 0.55)",
      "rgba(221, 214, 254, 0.78)",
      "rgba(255, 241, 245, 0.9)"
    ];

    const petals = Array.from({ length: 30 }, () => makePetal(true));

    function makePetal(randomY) {
      return {
        x: Math.random() * window.innerWidth,
        y: randomY ? Math.random() * window.innerHeight : -20,
        size: 6 + Math.random() * 7,
        speedY: 0.65 + Math.random() * 0.95,
        speedX: 0.55 + Math.random() * 1.1,
        swayAmp: 0.6 + Math.random() * 0.9,
        swayFreq: 0.015 + Math.random() * 0.02,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.035,
        flip: Math.random() * Math.PI,
        color: petalColors[Math.floor(Math.random() * petalColors.length)],
        tick: Math.random() * 200
      };
    }

    function drawPetal(p) {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      const scaleY = 0.55 + 0.45 * Math.abs(Math.sin(p.flip));
      ctx.scale(1, scaleY);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      // Classic notched cherry blossom petal silhouette
      const s = p.size;
      ctx.moveTo(0, s * 0.85);
      ctx.bezierCurveTo(s * 0.9, s * 0.4, s * 0.95, -s * 0.55, s * 0.25, -s * 0.85);
      ctx.lineTo(0, -s * 0.58);
      ctx.lineTo(-s * 0.25, -s * 0.85);
      ctx.bezierCurveTo(-s * 0.95, -s * 0.55, -s * 0.9, s * 0.4, 0, s * 0.85);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    function loop() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (state.breeze) {
        const gust = Math.sin(Date.now() * 0.0007) * 0.45 + 0.35;
        for (let i = 0; i < petals.length; i++) {
          const p = petals[i];
          p.tick += 1;
          p.y += p.speedY;
          p.x += p.speedX + gust + Math.sin(p.tick * p.swayFreq) * p.swayAmp;
          p.angle += p.spin;
          p.flip += 0.03;
          drawPetal(p);
          if (p.y > canvas.height + 24 || p.x > canvas.width + 30) {
            petals[i] = makePetal(false);
            if (Math.random() < 0.45) {
              petals[i].x = -15;
              petals[i].y = Math.random() * canvas.height * 0.7;
            }
          }
        }
      }
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
  }

  function updateBreezeBtn() {
    const btn = document.getElementById("breeze-toggle");
    if (btn) btn.innerHTML = state.breeze ? "&#127811; Breeze: On" : "&#127811; Breeze: Calm";
  }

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
    applyTheme();
    saveState();
  }

  document.getElementById("theme-toggle").addEventListener("click", toggleTheme);
  document.getElementById("theme-toggle-mobile").addEventListener("click", toggleTheme);
  document.getElementById("menu-toggle").addEventListener("click", () => {
    document.getElementById("sidebar").classList.toggle("open");
  });

  document.getElementById("breeze-toggle").addEventListener("click", () => {
    state.breeze = !state.breeze;
    updateBreezeBtn();
    saveState();
    showToast(state.breeze ? "Sakura breeze enabled" : "Breeze paused");
  });

  document.getElementById("export-btn").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "cse-marathon-sakura-progress.json";
    a.click();
    URL.revokeObjectURL(url);
    showToast("Progress exported!");
  });

  document.getElementById("reset-btn").addEventListener("click", () => {
    if (!confirm("Reset all saved checklists, quiz answers, and LeetCode logs?")) return;
    state = structuredClone(defaultState);
    applyTheme();
    updateBreezeBtn();
    saveState();
    render();
    showToast("Progress reset");
  });

  applyTheme();
  updateBreezeBtn();
  render();
  initSakuraBreeze();
})();
