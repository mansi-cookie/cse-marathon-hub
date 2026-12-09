window.CSE_PHASES = window.CSE_PHASES || {};

window.CSE_PHASES["phase-4"] = {
  id: "phase-4",
  tag: "Phase 4 · Weeks 23–26 (Marathon Pace: 4 Weeks)",
  title: "Track Lock-In, Unified Capstone & Career Launchpad",
  subtitle:
    "Turn 22 weeks of hands-on learning into real internship offers: understand T-shaped specialization, ATS resumes, STAR interview storytelling, and System Design basics from scratch.",
  paceNote:
    "Why 4 weeks? Choosing your specialization and packaging your work properly (clean GitHub, live demos, 1-page ATS resume, interview storytelling) is what converts hard work into internship callbacks.",
  goal: {
    summary:
      "Commit to 1 Primary Track + 1 Complementary Secondary Track for Semester 5+, unite your skills into one standout flagship capstone, build a crisp 1-page resume, and prepare for 3rd-year summer internship drives.",
    why2026:
      "By Week 26, while most peers are still confused with zero projects and 10 LeetCode questions, you will have ~150–180 LeetCode problems, real Linux/Docker/Cloud fluency, hands-on AI & Security experience, and 3–4 serious repos.",
    unlocks: [
      "Crystal-clear focus going into Semester 5 (no more shiny-object syndrome).",
      "A 1-page resume backed by live links, metrics, and architectural stories.",
      "Readiness for summer internship drives, GCC tracks, and national hackathons."
    ],
    ifSkipped:
      "If you keep bouncing between 4 fields in Semester 5 without locking in a T-shaped profile, you won't reach interview-ready depth in any single role."
  },
  learn: {
    intro:
      "Teacher Mode: Knowing how to code is only half the game—the other half is choosing the right focus and explaining your engineering decisions clearly to interviewers.",
    lessons: [
      {
        title: "Lesson 1: The T-Shaped Engineer Decision Framework",
        level: "Beginner",
        analogy:
          "Think of the letter 'T': The top horizontal bar is your broad foundation (DSA, Git, Linux, OS/DBMS/CN) so you can talk to any team. The vertical stem is your 1 deep specialty + 1 supporting skill so companies know exactly WHY to hire you!",
        keywords: [
          {
            term: "T-Shaped Profile",
            meaning: "Broad CS fundamentals + deep expertise in 1 Primary domain + 1 Secondary complementary skill."
          },
          {
            term: "GCC (Global Capability Centre)",
            meaning: "Engineering hubs in India owned directly by global giants (JPMorgan, Walmart, Goldman Sachs, Google, Visa)—often hiring heavily for Cloud, Data, AI & Security."
          },
          {
            term: "MLOps",
            meaning: "The bridge between AI/ML (Phase 2) and Cloud/DevOps (Phase 1): packaging, deploying, and monitoring AI models reliably in production."
          }
        ],
        contentHtml: `
          <p><strong>Pick ONE Proven 2026–2027 Power Combo Based on What You Loved Most:</strong></p>
          <ul>
            <li><strong>Path A — Applied AI + Cloud/Backend (MLOps):</strong> Best if you loved Phase 2 (RAG, ML, evals) + Phase 1 (FastAPI, Docker, Cloud). <em>Target roles: Applied AI Engineer, ML Engineer, Backend + AI SWE.</em></li>
            <li><strong>Path B — Cloud / DevOps / Backend SRE:</strong> Best if you loved Phase 1 (Docker, CI/CD, AWS, APIs, databases). <em>Target roles: Backend SWE, Cloud Engineer, SRE/DevOps.</em></li>
            <li><strong>Path C — Cybersecurity / AppSec + Cloud Sec:</strong> Best if you loved Phase 3 (OWASP, TryHackMe, PortSwigger, DevSecOps). <em>Target roles: Security Engineer, AppSec, Cloud Security.</em></li>
          </ul>
        `,
        doubtClearer:
          "Doubt: 'Does locking in 1 path now trap me forever?' — Not at all! Your Phase 0–3 base means you already understand Cloud, AI, and Security. Locking in 1 path for Sem 5–6 simply gives you undeniable depth for internships."
      },
      {
        title: "Lesson 2: How to Explain Projects in Interviews (Trade-offs + Metrics)",
        level: "Intermediate",
        analogy:
          "Weak answer: 'I made a house.' Strong answer: 'I built a 2-floor house with reinforced pillars because the soil was sandy, cutting material cost by 15%.' Interviewers want to hear WHY you chose X over Y and what numbers you measured!",
        keywords: [
          {
            term: "Architectural Trade-off",
            meaning: "Why you picked Option A instead of Option B (e.g., PostgreSQL vs MongoDB, 302 vs 301 redirect, chunk size 500 vs 200)."
          },
          {
            term: "Quantified Metric",
            meaning: "Real measured numbers: latency (ms), test accuracy (Recall@3), Docker image size reduction, or CVEs resolved."
          }
        ],
        contentHtml: `
          <p><strong>Prepare These 4 Crisp Points for Every Project on Your Resume:</strong></p>
          <ol>
            <li><strong>Problem:</strong> What real problem did this solve?</li>
            <li><strong>Architecture:</strong> Draw/explain the flow from User -> Backend -> DB/AI/Cloud in 60 seconds.</li>
            <li><strong>Hardest Bug / Trade-off:</strong> One real issue you debugged (Docker <code>0.0.0.0</code>, data leakage, IDOR check) and how you fixed it.</li>
            <li><strong>Measured Result:</strong> Concrete metric from your benchmarks or tests.</li>
          </ol>
        `,
        doubtClearer:
          "Doubt: 'What if an interviewer asks about a file where AI helped draft boilerplate?' — Because you wrote the core logic yourself and read/tested every line, you can explain how it works and why it's designed that way with total confidence."
      },
      {
        title: "Lesson 3: 1-Page ATS Resume & GitHub Pinning From Scratch",
        level: "Intermediate",
        analogy:
          "A recruiter scans 200 resumes in 20 minutes—each resume gets ~8 seconds! A cluttered 2-page resume with colorful skill bars ('Python: 85%') wastes space, while a crisp 1-page resume with live project links gets callbacks.",
        keywords: [
          {
            term: "ATS (Applicant Tracking System)",
            meaning: "Software companies use to scan resumes for text keywords. Fancy multi-column Canva graphics often scramble ATS text—use a clean 1-column layout!"
          },
          {
            term: "XYZ / Action-Tech-Metric Bullet",
            meaning: "Formula: 'Built [X] using [Tech Y], achieving [Measured Result Z]' (e.g., 'Containerized FastAPI + Postgres service with Docker, reducing setup time from 30 min to 1 command')."
          }
        ],
        contentHtml: `
          <ul>
            <li><strong>Strictly 1 Page:</strong> Clean single-column template. No photo, no age/religion, no fake skill percentage bars.</li>
            <li><strong>Pin Top 3–4 Repos on GitHub:</strong> Add descriptions, architecture screenshots, and live links. Hide/archive empty homework folders.</li>
          </ul>
        `,
        doubtClearer:
          "Doubt: 'Should I list 10 Coursera/workshop certificates on my resume?' — Replace participation certificates with real deployed projects, GitHub links, hackathon results, and your LeetCode/DSA profile!"
      }
    ],
    videos: [
      {
        title: "MIT Missing Semester — Full Curriculum Review",
        channel: "MIT CSAIL — Revisit any tooling gaps before internships",
        url: "https://missing.csail.mit.edu/"
      },
      {
        title: "NeetCode — System Design & Coding Interview Prep",
        channel: "NeetCode — Clean system & DSA interview guidance",
        url: "https://neetcode.io/roadmap"
      }
    ]
  },
  realLife: {
    industryExamples: [
      {
        company: "GCC & Product Internship Drives (Aug–Nov of Sem 5)",
        example:
          "Companies shortlist resumes with strong DSA + 2–3 deployed, domain-relevant projects + Core CS (OS, DBMS, CN) knowledge—and often fast-track hackathon finalists."
      }
    ],
    tasks: [
      "Task 1 (Track Scoring): Fill out the 3-Track Scorecard honestly and write a 1-paragraph commitment note declaring your Primary + Secondary track for Semester 5.",
      "Task 2 (GitHub Cleanup): Pin your top 3 marathon projects, add architecture diagrams + screenshots + live links to every README, and add a clean GitHub Profile README.",
      "Task 3 (1-Page Resume): Draft your 1-page engineering resume using the Action + Tech + Metric bullet formula and verify every claim out loud."
    ]
  },
  project: {
    title: "Unified Flagship Capstone (Merge Your Top 2 Tracks Into 1 Production System)",
    trendBadge: "Flagship Resume Anchor · End-to-End Engineering · 2026-Ready",
    overview:
      "Take your favorite domain from Phases 1–3 and combine it with your secondary skill into one polished, live, documented capstone project before Semester 5 internship drives open.",
    architecture:
      "Example A (AI + Cloud): Evaluated RAG/Agent Microservice + Redis Caching + Docker + CI/CD + Cloud Deploy | Example B (Cloud + Sec): Multi-Tenant API + DevSecOps CI Pipeline + Rate Limiting + Audit Logs | Example C (Sec + AI): Automated AI Code/Prompt Security Scanner CLI + Web Dashboard",
    folderStructure: `flagship-capstone/
├── .github/workflows/ci-sec.yml  # Tests + Gitleaks + Trivy
├── Dockerfile & docker-compose.yml
├── README.md                     # Architecture diagram, Benchmarks, Security notes, Live URL
├── src/                          # Clean modular core (Write Core Yourself!)
└── tests/                        # Unit + integration + security tests`,
    buildPlan: [
      {
        part: "Core domain logic, data modeling, API contracts & evaluation/security test suite",
        mode: "self",
        detail: "Write Yourself so you own every architectural question in interviews."
      },
      {
        part: "Frontend polish (React/HTML/Tailwind UI) & load-testing / boilerplate scripts",
        mode: "ai",
        detail: "You can use code generated by AI for UI polish and test data generators—review and verify everything."
      }
    ],
    githubChecklist: [
      "Live deployed demo link + 60-second Loom/GIF walkthrough in README",
      "Automated CI tests + security checks passing",
      "Real metrics (latency, eval accuracy, or security checks passed)"
    ],
    linkedinTemplate: `Wrapping up my 26-Week B.Tech CSE Engineering Marathon! 🏆
Over the past 6 months, I went from clueless to hands-on across Linux, Cloud/Docker, AI/ML, Cybersecurity, and 150+ DSA problems—and just shipped my Flagship Capstone: [Project Name].

What it combines:
🔹 [Primary Track highlights + metrics]
🔹 [Secondary Track highlights—Docker/CI/CD/Security/Evals]

Now locking in my focus on [Primary + Secondary Track] as I prepare for Semester 5 internships and hackathons!
Live Demo: [Link] | GitHub: [Link] #BTechCSE #SoftwareEngineering #InternshipPrep #BuildInPublic`
  },
  practice: {
    quiz: [
      {
        question: "Which resume bullet is strongest for a 2026 B.Tech internship application?",
        options: [
          "'Made a website using HTML, CSS, Python and AI.'",
          "'Built an evaluated FastAPI + Docker RAG service with 87% Recall@3 across 20 test queries, 410ms p95 latency, and automated CI secret scanning.'",
          "'Completed 5 Udemy certificates in Python and Machine Learning.'",
          "'Passionate hardworking team player seeking growth.'"
        ],
        answerIndex: 1,
        explanation:
          "Concrete tech stack + real engineering practices (Docker, CI, Evals) + quantified metrics immediately signal real capability."
      },
      {
        question: "In an interview, you are asked why you used a specific database/chunk size/security control. What is the best answer?",
        options: [
          "'ChatGPT suggested it'",
          "'Everyone uses it on YouTube'",
          "Explain the trade-off you tested (e.g., speed vs accuracy, or preventing IDOR/SQLi) and how you verified it",
          "'I don't remember, it was in the starter template'"
        ],
        answerIndex: 2,
        explanation:
          "Hiring managers test engineering judgment. Even a simple honest trade-off shows you actually built and understood the system."
      }
    ],
    exercises: [
      {
        title: "Exercise 1: 60-Second Architecture Pitch (Self-Record)",
        mode: "self",
        prompt:
          "Pick your best project and record a 60-second voice/video explanation covering: Problem -> Data Flow -> Hardest Bug -> Measured Metric. Listen back and remove vague filler words.",
        hint: "Pretend you are explaining it to a senior engineer on a whiteboard.",
        solution:
          "Doing this once before interviews makes technical rounds feel 10x calmer."
      },
      {
        title: "Exercise 2: Mock Interview Question Drill",
        mode: "ai",
        prompt:
          "Paste your GitHub README into an AI chat and prompt: 'Act as a strict senior engineer interviewing a B.Tech CSE student. Ask me 8 tough follow-up questions about edge cases, scaling, security, and database choices in this project.' Answer them yourself without peeking!",
        hint: "Don't ask the AI to answer for you first—write your own answers, then ask the AI to critique gaps.",
        solution:
          "Using AI as a strict mock interviewer is one of the highest-leverage ways to prepare."
      }
    ]
  },
  checklist: [
    { id: "p4-1", text: "Scored Cloud vs AI/ML vs Cybersecurity and locked in Primary + Secondary track" },
    { id: "p4-2", text: "Built & deployed Unified Flagship Capstone project" },
    { id: "p4-3", text: "Cleaned GitHub profile & pinned top 3–4 repos with live links & READMEs" },
    { id: "p4-4", text: "Created crisp 1-page ATS resume with quantified bullets" },
    { id: "p4-5", text: "Completed 60-second project pitch + AI mock interview drill" }
  ]
};
