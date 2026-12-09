window.CSE_PHASES = window.CSE_PHASES || {};

window.CSE_PHASES["phase-1"] = {
  id: "phase-1",
  tag: "Phase 1 · Weeks 4–9 (Marathon Pace: 6 Weeks)",
  title: "Cloud Computing & DevOps Engineering",
  subtitle:
    "Learn from zero how 'The Cloud', Virtual Machines, IAM permissions, Docker containers, YAML, CI/CD, and Reverse Proxies actually work—every keyword defined simply with real examples.",
  paceNote:
    "Why 6 weeks? Cloud & Docker introduce completely new vocabulary (VMs, Containers, VPC, Security Groups, IAM, CI/CD). Take 6 weeks to absorb every concept and deploy a real live app.",
  goal: {
    summary:
      "Understand cloud infrastructure from first principles, build a clean backend REST API, package it inside Docker containers, automate testing with GitHub Actions, and deploy it live to the internet.",
    why2026:
      "In 2026, almost every company runs on AWS/GCP/Azure + Docker/Kubernetes. Even if you later choose AI/ML or Cybersecurity, AI models must be containerized & deployed on cloud GPUs, and security engineers must lock down cloud IAM and containers.",
    unlocks: [
      "Ability to put LIVE working URLs on your resume instead of 'runs only on my laptop'.",
      "Top 5–10% differentiation among B.Tech freshers (most only know local MERN/Python).",
      "Ready infrastructure foundation for Phase 2 (deploying AI) and Phase 3 (securing Cloud)."
    ],
    ifSkipped:
      "Without Cloud & Docker skills, your AI and backend projects stay trapped on localhost, and you won't understand how production systems scale, log errors, or manage secrets."
  },
  learn: {
    intro:
      "Teacher Mode: Each lesson defines every Cloud/DevOps term from scratch, walks through a concrete example, and breaks down every line of code or YAML.",
    lessons: [
      {
        title: "Lesson 1: What Is 'The Cloud' Really? (Server vs. VM vs. Container vs. Serverless)",
        level: "Beginner",
        analogy:
          "Imagine needing a car: Buying a physical server in your bedroom is like buying a car factory. Renting a Virtual Machine (EC2) is renting a full unfurnished apartment—you manage electricity and locks. A Container (Docker) is a standardized hotel pod—your app brings only its luggage and runs identically anywhere. Serverless (AWS Lambda) is taking an Uber—you pay only for the exact seconds you ride!",
        keywords: [
          {
            term: "The Cloud (AWS / GCP / Azure)",
            meaning: "Simply renting computers sitting inside huge secure buildings (data centers) owned by Amazon, Google, or Microsoft—paid per second/hour over the internet."
          },
          {
            term: "Server / Virtual Machine (VM)",
            meaning: "One giant physical computer sliced by software (Hypervisor) into 20 separate virtual computers, each running its own full Operating System (like Ubuntu)."
          },
          {
            term: "Container (Docker)",
            meaning: "A lightweight box that holds ONLY your app code + libraries (sharing the host Linux kernel), starting in <1 second instead of 60 seconds like a VM."
          },
          {
            term: "Serverless (e.g., AWS Lambda)",
            meaning: "You upload just 1 function. The cloud wakes up a mini-server when a user clicks, runs your code, and shuts down—you don't manage any server!"
          },
          {
            term: "Managed Database (e.g., RDS)",
            meaning: "Instead of installing PostgreSQL manually on a server and worrying about backups, the cloud provider runs and backs up the database for you."
          },
          {
            term: "Object Storage (e.g., AWS S3)",
            meaning: "An unlimited hard drive for files (images, PDFs, videos, ML weights). Not for running SQL queries—think 'Google Drive for code'."
          }
        ],
        contentHtml: `
          <p><strong>Why Did the Industry Move From Physical Servers -> VMs -> Containers?</strong></p>
          <ol>
            <li><strong>Old Days (Physical):</strong> If your app needed 10% of a ₹5 lakh server, 90% sat wasted.</li>
            <li><strong>VMs (2006+):</strong> Better! Slice 1 big machine into 10 VMs. Still heavy because each VM carries a full 2 GB OS copy.</li>
            <li><strong>Containers (Today):</strong> Ultra-light! You package your Python/Node code + dependencies once, and it runs identically on Windows WSL2, a Mac, or an AWS server.</li>
          </ol>
        `,
        doubtClearer:
          "Doubt: 'Will I accidentally get a huge AWS bill while practicing?' — ALWAYS set a $1 Zero-Spend Billing Alarm in AWS Billing on Day 1, stick strictly to Free Tier services (like t2.micro/t3.micro EC2), and ALWAYS stop/terminate instances when finished!"
      },
      {
        title: "Lesson 2: AWS Core Four — IAM, EC2, S3 & VPC Security Groups",
        level: "Beginner",
        analogy:
          "Picture an IT office campus: VPC is the gated campus boundary. IAM is the ID card system deciding who can enter which room. EC2 is the actual desk/computer you sit at to run programs. S3 is the locked archive warehouse for files. Security Groups are the bouncers at each door checking allowed Port numbers!",
        keywords: [
          {
            term: "Root Account vs. IAM User",
            meaning: "Root = master owner key (lock it away with MFA!). IAM (Identity & Access Management) lets you create limited day-to-day users & app permissions."
          },
          {
            term: "Least Privilege",
            meaning: "Golden security rule: Give a user or app ONLY the minimum permissions needed (e.g., read 1 S3 bucket—not 'delete entire AWS account')."
          },
          {
            term: "EC2 (Elastic Compute Cloud)",
            meaning: "AWS's name for renting a Linux/Windows Virtual Machine in the cloud."
          },
          {
            term: "SSH (Secure Shell) & .pem Key",
            meaning: "An encrypted terminal remote-control door (Port 22). Instead of typing a weak password, you prove identity with a secret '.pem' key file."
          },
          {
            term: "VPC (Virtual Private Cloud)",
            meaning: "Your own isolated private network fence inside AWS where your servers and databases live."
          },
          {
            term: "Security Group",
            meaning: "A virtual firewall attached to your EC2 server. Blocks ALL incoming traffic by default unless you add an 'Inbound Rule' (e.g., Allow Port 8000)."
          }
        ],
        contentHtml: `
          <p><strong>Exact Step-by-Step Mental Flow When Launching a Cloud Server:</strong></p>
          <ol>
            <li>Log in as your <strong>IAM User</strong> (never daily Root).</li>
            <li>Launch an <strong>EC2 Ubuntu VM</strong> inside your default <strong>VPC</strong> and download the <code>.pem</code> key file.</li>
            <li>Configure its <strong>Security Group</strong>: Allow Port <code>22</code> (SSH) from <em>My IP</em>, and Port <code>80</code>/<code>443</code>/<code>8000</code> for your web API.</li>
            <li>Connect from your terminal via SSH, install Docker/Python, and start your app!</li>
          </ol>
        `,
        codeSnippet: `# Step 1: Lock down key file permissions (Linux rejects keys readable by others!)
chmod 400 my-ec2-key.pem

# Step 2: Connect remotely into your cloud Ubuntu server
ssh -i my-ec2-key.pem ubuntu@3.110.45.12`,
        lineByLine: [
          { code: "chmod 400 my-ec2-key.pem", explain: "Sets file permission to '400' = ONLY you (owner) can read this key file; nobody else can read or edit it." },
          { code: "ssh -i my-ec2-key.pem ubuntu@3.110.45.12", explain: "Opens an encrypted remote terminal as user 'ubuntu' on cloud IP '3.110.45.12' using '-i' (identity file) your private key." }
        ],
        doubtClearer:
          "Doubt: 'Do I have to memorize all 200+ AWS services?' — Not at all! Even senior engineers use ~10–15 core services regularly. Understanding IAM, EC2, S3, VPC/Security Groups, and RDS covers 85% of fresher interviews."
      },
      {
        title: "Lesson 3: Docker & Docker Compose From Zero (Images, Containers, Ports & Volumes)",
        level: "Intermediate",
        analogy:
          "A Dockerfile is a cake recipe written on paper. When you bake the recipe (`docker build`), you get a frozen Cake Mold called an Image. Every time you run that Image (`docker run`), you get a live Container! If you need both Cake + Coffee together (App + PostgreSQL), Docker Compose serves both on one tray.",
        keywords: [
          {
            term: "Dockerfile",
            meaning: "A plain text file with step-by-step instructions to package your app (choose Python -> copy code -> pip install -> start command)."
          },
          {
            term: "Docker Image vs. Container",
            meaning: "Image = dead blueprint stored on disk (like a Class in OOP). Container = live running instance created from that image (like an Object)."
          },
          {
            term: "Port Mapping (-p 8000:8000)",
            meaning: "Connects LaptopPort:ContainerPort. Without '-p', your server runs inside a sealed box and your browser cannot reach it!"
          },
          {
            term: "Docker Volume",
            meaning: "A persistent folder living OUTSIDE the container. If you delete or restart a PostgreSQL container, Volumes keep your saved database rows safe!"
          },
          {
            term: "Docker Compose (docker-compose.yml)",
            meaning: "A YAML file that starts multiple connected containers (e.g., FastAPI + PostgreSQL + Redis) together in one command: 'docker compose up'."
          },
          {
            term: "0.0.0.0 vs. 127.0.0.1",
            meaning: "127.0.0.1 inside a container means 'only talk to myself'. 0.0.0.0 means 'listen on all network doors so traffic mapped by Docker can enter'."
          }
        ],
        contentHtml: `
          <p><strong>How Caching Makes Docker Fast (Important Detail!):</strong></p>
          <p>Docker builds each line in a <code>Dockerfile</code> as a cached layer from top to bottom. That's why we copy <code>requirements.txt</code> and run <code>pip install</code> <em>BEFORE</em> copying our source code (<code>COPY . .</code>). That way, when you edit 1 line of Python, Docker skips reinstalling libraries and rebuilds in 1 second!</p>
        `,
        codeSnippet: `# Dockerfile (Save with exact name 'Dockerfile', no extension)
FROM python:3.11-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
EXPOSE 8000
CMD ["uvicorn", "src.main:app", "--host", "0.0.0.0", "--port", "8000"]

# Terminal commands to build & run:
docker build -t my-fastapi-app .
docker run -p 8000:8000 my-fastapi-app`,
        lineByLine: [
          { code: "FROM python:3.11-slim", explain: "Starts from a lightweight official Linux + Python 3.11 base image (~150 MB instead of ~1 GB)." },
          { code: "WORKDIR /app", explain: "Creates and enters the folder '/app' inside the container so files stay organized." },
          { code: "COPY requirements.txt .", explain: "Copies ONLY the shopping list of libraries first so Docker caches pip install." },
          { code: "RUN pip install --no-cache-dir -r requirements.txt", explain: "Installs libraries inside the image ('--no-cache-dir' avoids storing wasted download cache)." },
          { code: "COPY . .", explain: "Copies your actual Python code into '/app' inside the image." },
          { code: "CMD [\"uvicorn\", \"src.main:app\", \"--host\", \"0.0.0.0\", \"--port\", \"8000\"]", explain: "The startup command that runs when the container boots, listening on 0.0.0.0 port 8000." }
        ],
        doubtClearer:
          "Doubt: 'Why do people say Docker solves \"It works on my machine\"?' — Because maybe your laptop has Python 3.12 and a friend's has Python 3.9 or missing C libraries. Inside Docker, EVERYONE runs the exact same Python 3.11 + exact library versions!"
      },
      {
        title: "Lesson 4: YAML & CI/CD Pipelines with GitHub Actions",
        level: "Intermediate",
        analogy:
          "Imagine a school teacher who checks your homework automatically the second you drop it in the tray—if Question 2 is wrong, they hand it right back before it gets graded! CI (Continuous Integration) is an automated robot on GitHub that runs your tests every time you `git push`.",
        keywords: [
          {
            term: "YAML (.yml / .yaml)",
            meaning: "A human-friendly configuration file format using indentation (spaces, NEVER tabs!) and key: value pairs—used by Docker Compose and GitHub Actions."
          },
          {
            term: "CI (Continuous Integration)",
            meaning: "Automatically running code checks, linters, and unit tests on every commit/Pull Request to catch bugs immediately."
          },
          {
            term: "CD (Continuous Deployment)",
            meaning: "Automatically shipping the new version to your cloud server once all CI tests pass."
          },
          {
            term: "Runner (ubuntu-latest)",
            meaning: "A fresh temporary free Linux computer provided by GitHub to run your test steps, then destroyed when finished."
          },
          {
            term: "Unit Test (pytest)",
            meaning: "Small automated code functions that verify your real functions work (e.g., assert shorten_url('https://google.com') returns 6 chars)."
          }
        ],
        contentHtml: `
          <p><strong>Where GitHub Actions Lives:</strong> Any <code>.yml</code> file placed inside the exact folder <code>.github/workflows/</code> is automatically discovered and executed by GitHub whenever you push!</p>
        `,
        codeSnippet: `# .github/workflows/ci.yml
name: CI Pipeline
on: [push, pull_request]
jobs:
  test-and-build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with:
          python-version: '3.11'
      - run: pip install -r requirements.txt pytest
      - run: pytest`,
        lineByLine: [
          { code: "on: [push, pull_request]", explain: "The trigger: wake up and run this robot whenever code is pushed or a PR is opened." },
          { code: "runs-on: ubuntu-latest", explain: "Tells GitHub: give me a fresh temporary Ubuntu Linux machine." },
          { code: "uses: actions/checkout@v4", explain: "Downloads your GitHub repo code onto that temporary machine." },
          { code: "uses: actions/setup-python@v5", explain: "Installs Python 3.11 cleanly on that machine." },
          { code: "run: pytest", explain: "Executes all automated tests—if even 1 test fails, GitHub marks the commit with a red X!" }
        ],
        doubtClearer:
          "Doubt: 'Why does my YAML file throw weird syntax errors?' — 99% of YAML bugs are uneven spaces or accidentally pressing Tab! Always use 2 spaces per indentation level in VS Code."
      },
      {
        title: "Lesson 5: Production Essentials — Reverse Proxies, Health Checks & Structured Logs",
        level: "Advanced",
        analogy:
          "Nginx (Reverse Proxy) is the front-desk receptionist of a corporate tower: visitors walk in through ONE clean HTTPS front door (`https://myapp.com` on Port 443), and the receptionist checks their security badge and forwards `/api/...` to Python on Port 8000 and `/` to the website frontend.",
        keywords: [
          {
            term: "Reverse Proxy (Nginx / Caddy)",
            meaning: "A traffic router sitting in front of your app handling HTTPS certificates, compressing responses, and forwarding requests safely."
          },
          {
            term: "Health Check (/health)",
            meaning: "A special URL endpoint returning HTTP 200 OK ONLY if your app and database are both alive—cloud load balancers ping it every 10–30 seconds."
          },
          {
            term: "12-Factor App Config",
            meaning: "Modern rule: Keep code identical across laptop and AWS; change ONLY environment variables (like DATABASE_URL)."
          },
          {
            term: "Structured Logging",
            meaning: "Printing clear timestamped logs (INFO/WARN/ERROR) instead of random 'print(x)' so cloud dashboards can filter bugs fast."
          }
        ],
        contentHtml: `
          <p><strong>How Real Production Apps Go Live Safely:</strong></p>
          <ul>
            <li>Never run FastAPI directly on Port 80/443 as root. Run it on an internal port (like 8000) behind Nginx/Caddy or a Cloud Load Balancer (AWS ALB / Render / Railway).</li>
            <li>Always pass <code>DATABASE_URL</code> and API keys via Environment Variables—never committed to Git!</li>
            <li>Add a <code>/health</code> endpoint that checks database connectivity so crashed databases are caught immediately.</li>
          </ul>
        `,
        doubtClearer:
          "Doubt: 'Do I have to learn Kubernetes right now in Semester 4?' — NO! Master Docker + Docker Compose + 1 Cloud deployment + CI/CD first. Kubernetes is designed for coordinating dozens of servers; learning it before Docker feels backwards."
      }
    ],
    videos: [
      {
        title: "AWS Skill Builder — AWS Cloud Practitioner Essentials (Official Free)",
        channel: "AWS Training — Best structured conceptual cloud foundation",
        url: "https://skillbuilder.aws/"
      },
      {
        title: "Docker Official Getting Started Guide",
        channel: "Docker Docs — Hands-on step-by-step interactive guide",
        url: "https://docs.docker.com/get-started/"
      },
      {
        title: "TechWorld with Nana — Docker Tutorial for Beginners (YouTube Search)",
        channel: "TechWorld with Nana — Crystal-clear visual animations of containers & Compose",
        url: "https://www.youtube.com/results?search_query=TechWorld+with+Nana+Docker+Tutorial+for+Beginners"
      },
      {
        title: "freeCodeCamp — Python FastAPI Full Course (YouTube Search)",
        channel: "freeCodeCamp — Learn APIs + PostgreSQL + Pydantic cleanly",
        url: "https://www.youtube.com/results?search_query=freeCodeCamp+FastAPI+Course+for+Beginners"
      }
    ]
  },
  realLife: {
    industryExamples: [
      {
        company: "Netflix & Hotstar (Live Cricket Streaming)",
        example:
          "When 3 crore users open a match at 7:30 PM, Cloud Auto-Scaling spins up thousands of Docker containers in minutes using saved container images—and scales them down at midnight to save millions of rupees."
      },
      {
        company: "GitHub & Modern SaaS Teams",
        example:
          "Every commit triggers a CI pipeline running hundreds of automated tests in 3 minutes. If 1 test fails, the merge button is blocked—preventing broken code from crashing production."
      }
    ],
    tasks: [
      "Task 1 (AWS Safety Setup): Create an AWS Free Tier account (or GCP free tier), enable MFA on root, create an IAM Admin user, and set a $1 Billing Alarm.",
      "Task 2 (Containerize Local App): Write a Dockerfile for your Phase 0 API Monitor or a fresh Hello-FastAPI server. Build it (`docker build -t myapi .`) and run it (`docker run -p 8000:8000 myapi`).",
      "Task 3 (Multi-Container Database): Write a `docker-compose.yml` running a FastAPI app + PostgreSQL database together and verify data persists across container restarts using a Docker Volume.",
      "Task 4 (CI Automation): Add `.github/workflows/ci.yml` to your repo so GitHub runs `pytest` automatically on every push and shows a green checkmark badge!"
    ]
  },
  project: {
    title: "Cloud-Native URL Shortener & Click Analytics Service (Docker + CI/CD + Live Cloud)",
    trendBadge: "System Design Classic · Backend + Cloud + DevOps · Interview Favorite",
    overview:
      "Build a real production-style URL Shortener (like bit.ly) with custom short links, expiration dates, click-count & timestamp analytics, PostgreSQL persistence, Redis caching (optional bonus), Docker Compose setup, automated GitHub Actions CI, and a LIVE deployed URL!",
    architecture:
      "Client Browser -> HTTPS Cloud Proxy -> FastAPI Container (Port 8000) -> Redis Cache (fast redirect lookup) + PostgreSQL Volume (durable links & click logs)",
    folderStructure: `cloud-url-shortener/
├── .github/workflows/ci.yml
├── Dockerfile
├── docker-compose.yml
├── requirements.txt
├── .env.example
├── README.md                 # Architecture diagram + Live URL + API docs link
├── src/
│   ├── main.py               # FastAPI routes (/shorten, /{code}, /stats/{code}, /health)
│   ├── models.py             # SQLAlchemy / DB schema (Write Yourself!)
│   ├── shortener.py          # Base62 / random code generator + validation (Write Yourself!)
│   └── db.py                 # PostgreSQL connection
└── tests/
    └── test_api.py           # Automated API tests`,
    buildPlan: [
      {
        part: "Database schema design, short-code generation logic, redirect & click-tracking endpoints",
        mode: "self",
        detail: "Write Yourself! Interviewers love asking: 'How do you handle collisions? Why index the short_code column? What status code does redirect return (301 vs 302)?'"
      },
      {
        part: "Dockerfile, docker-compose.yml, GitHub Actions CI YAML & Swagger/OpenAPI frontend UI",
        mode: "ai",
        detail: "You can use code generated by AI for Dockerfile/YAML/HTML starter UI, then test every command yourself and understand every line."
      },
      {
        part: "Live Cloud Deployment (AWS EC2 / Render / Railway + Neon PostgreSQL) & /health check",
        mode: "self",
        detail: "Do the deployment configuration, environment variables, and firewall/port troubleshooting yourself—this is the exact skill companies test."
      }
    ],
    githubChecklist: [
      "Live working URL in the GitHub repo description and README",
      "Green GitHub Actions CI badge visible in README",
      "Architecture diagram (even an ASCII or Excalidraw PNG) + load-test screenshot"
    ],
    linkedinTemplate: `Just wrapped up Phase 1 (Cloud & DevOps) of my CSE Marathon! ☁️🐳
Built and deployed a Cloud-Native URL Shortener & Analytics API from scratch.

Tech Stack & Engineering Highlights:
🔹 Backend: Python FastAPI + PostgreSQL (indexed short-code lookups)
🔹 Containerization: Docker & Docker Compose for reproducible local/prod parity
🔹 Automation: GitHub Actions CI running automated pytest checks on every push
🔹 Cloud: Deployed live with environment-based secrets & /health monitoring

Biggest takeaway: Writing code is 40% of engineering—packaging, automating, and deploying reliably is the other 60%.
Live Demo: [Link] | GitHub: [Link] #CloudComputing #Docker #DevOps #Backend #BTechCSE`
  },
  practice: {
    quiz: [
      {
        question: "Your FastAPI app runs inside Docker (`uvicorn main:app --port 8000`) and you ran `docker run -p 8000:8000 myapi`, yet `http://localhost:8000` in your browser says 'Connection Reset / Empty Reply'. Why?",
        options: [
          "Docker does not support Python",
          "Uvicorn defaulted to --host 127.0.0.1 inside the container instead of --host 0.0.0.0",
          "You need to pay for AWS EC2 first",
          "Port 8000 is reserved for HTTPS"
        ],
        answerIndex: 1,
        explanation:
          "127.0.0.1 inside a container only listens to traffic originating INSIDE that same container. Binding to 0.0.0.0 lets Docker's port mapping forward requests from your host machine."
      },
      {
        question: "You deployed an API on an AWS EC2 Ubuntu server and verified `curl localhost:8000/health` works inside SSH, but opening `http://<EC2-IP>:8000/health` in your laptop browser times out forever. What should you check FIRST?",
        options: [
          "Reinstall Python on EC2",
          "AWS EC2 Security Group Inbound Rules (is TCP port 8000 open?)",
          "Change your GitHub password",
          "Delete your S3 bucket"
        ],
        answerIndex: 1,
        explanation:
          "Timeout while local curl works = firewall! AWS Security Groups block all inbound ports by default except those you explicitly allow (like 22, 80, 443, or 8000 during testing)."
      },
      {
        question: "In a URL shortener, why is HTTP 302 (Temporary Redirect) often preferred over 301 (Permanent Redirect) when tracking click analytics?",
        options: [
          "301 is faster",
          "Browsers cache 301 aggressively and skip hitting your server on repeat clicks, breaking your click counter",
          "302 encrypts the database",
          "301 is deprecated"
        ],
        answerIndex: 1,
        explanation:
          "With 301 Permanent Redirect, the browser remembers the destination and goes directly there next time—bypassing your backend analytics! 302 ensures repeat visits hit your backend first."
      },
      {
        question: "Where should database passwords and API keys be stored in a Dockerized cloud app?",
        options: [
          "Hardcoded inside main.py so Docker always has them",
          "Committed in .env inside GitHub",
          "Injected at runtime via Environment Variables / Cloud Secret Manager (and listed in .gitignore)",
          "Written inside README.md"
        ],
        answerIndex: 2,
        explanation:
          "Separating secrets from code (12-Factor App principle) allows you to rotate passwords safely and keeps private credentials out of Git history and Docker image layers."
      }
    ],
    exercises: [
      {
        title: "Exercise 1: Debug a Broken Dockerfile",
        mode: "self",
        prompt:
          "Look at why copying ALL code (`COPY . .`) BEFORE `pip install -r requirements.txt` makes Docker rebuilds super slow—and fix the layer ordering.",
        hint: "Docker caches each line top-to-bottom. If `COPY . .` runs first, changing 1 line in `main.py` invalidates the cache and forces `pip install` to re-download everything!",
        solution:
          "Always `COPY requirements.txt .` -> `RUN pip install -r requirements.txt` FIRST, then `COPY . .` at the end so code edits rebuild in <1 second!"
      },
      {
        title: "Exercise 2: Write a Clean `/health` Endpoint with DB Check",
        mode: "self",
        prompt:
          "Write a FastAPI `/health` endpoint that runs a simple `SELECT 1` against PostgreSQL and returns HTTP 200 `{status: 'healthy'}` if DB is up, or HTTP 503 `{status: 'unhealthy'}` if DB is down.",
        hint: "Use `try/except` around `db.execute(text('SELECT 1'))` and raise `HTTPException(status_code=503)` on failure.",
        solution:
          "Real production apps never just return 200 blindly—a real health check verifies critical downstream dependencies like DB/Redis."
      },
      {
        title: "Exercise 3: Multi-Stage Dockerfile Optimization",
        mode: "ai",
        prompt:
          "You can use AI to generate a multi-stage Dockerfile or `.dockerignore` file for your FastAPI project—then compare the image size (`docker images`) before and after adding `.dockerignore` and `python:3.11-slim`.",
        hint: "Make sure `.git`, `.venv`, and `__pycache__` are inside `.dockerignore`.",
        solution:
          "Removing `.venv` and `.git` via `.dockerignore` + using `-slim` base images often shrinks images from ~1 GB down to ~150 MB."
      }
    ]
  },
  checklist: [
    { id: "p1-1", text: "Created Cloud Free Tier account + enabled MFA + set $1 Billing Alarm" },
    { id: "p1-2", text: "Understood IAM, EC2/VMs, S3, and VPC Security Groups" },
    { id: "p1-3", text: "Built Dockerfiles and ran multi-container apps via Docker Compose" },
    { id: "p1-4", text: "Configured automated testing with GitHub Actions CI/CD" },
    { id: "p1-5", text: "Built & LIVE-deployed Cloud URL Shortener + Analytics API" },
    { id: "p1-6", text: "Published project on GitHub with clean README & shared on LinkedIn" },
    { id: "p1-7", text: "Completed all Phase 1 Practice Lab quizzes and exercises" }
  ]
};
