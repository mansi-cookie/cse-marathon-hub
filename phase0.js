window.CSE_PHASES = window.CSE_PHASES || {};

window.CSE_PHASES["phase-0"] = {
  id: "phase-0",
  tag: "Phase 0 · Weeks 1–3 (Marathon Pace: 3 Weeks)",
  title: "Shared Launchpad & Developer Foundations",
  subtitle:
    "Learn from absolute zero: what Python, APIs, JSON, Git, GitHub, Linux, IP addresses, Ports, and HTTP actually mean—explained word-by-word with everyday examples before you touch Cloud, AI, or Cybersecurity.",
  paceNote:
    "Why 3 weeks? Most beginners fail later because nobody ever stopped to explain basic words like 'terminal', 'environment', 'port', or 'repository'. Take 3 calm weeks here to understand EVERY single word clearly.",
  goal: {
    summary:
      "Transform from a student who only runs C/Python files inside a college IDE into a confident developer who understands every core term—and uses VS Code, Git/GitHub, Ubuntu Linux (WSL2), Python virtual environments, and HTTP APIs comfortably.",
    why2026:
      "In 2026, AI can write code snippets—but it cannot set up your local environment, fix a broken PATH/venv, resolve a Git merge conflict, SSH into a Linux server, or debug why port 8000 is blocked. Mastering these tools makes you immediately stand out.",
    unlocks: [
      "Seamless setup for Cloud (Docker/AWS), AI (Python/venv/APIs), and Cybersecurity (Linux/Networking).",
      "A clean, active GitHub profile where every future project lives.",
      "Confidence reading error logs instead of panicking when something breaks."
    ],
    ifSkipped:
      "If you skip Phase 0 and jump straight into AI or Cloud tutorials, you will constantly get stuck on 'command not found', broken Python packages, Git errors, and port/firewall mysteries—leading to frustration and quitting."
  },
  learn: {
    intro:
      "Welcome to Teacher Mode! Do not rush these 4 lessons. Every technical word is explained in plain English first, followed by a real-life example, runnable code, and a line-by-line breakdown.",
    lessons: [
      {
        title: "Lesson 1: Python From Zero — Variables, Dictionaries, APIs, JSON & Virtual Environments",
        level: "Beginner",
        analogy:
          "Imagine a restaurant: You (your Python script) are the customer. The Kitchen (GitHub or Google's server) holds all the food/data. You cannot walk into the kitchen yourself—instead, a Waiter (an API) takes your written order slip, brings back your food on a clean plate (JSON format), and you eat it in your own clean bowl (a Python Virtual Environment 'venv') so two dishes never mix!",
        keywords: [
          {
            term: "Variable & Data Type",
            meaning: "A variable is a labeled storage box in memory (e.g., name = 'Aarav'). Data types tell Python what's inside: int (whole number like 20), float (decimal like 9.5), str (text like 'hello'), list (ordered items ['a', 'b']), dict (key-value pairs {'name': 'Aarav'})."
          },
          {
            term: "Library / Package (e.g., requests)",
            meaning: "Pre-written Python code shared by other engineers so you don't reinvent the wheel. Installing 'requests' lets your Python code talk to websites in 1 line."
          },
          {
            term: "pip",
            meaning: "Python's 'App Store' installer in the terminal. Typing 'pip install requests' downloads and installs the requests library."
          },
          {
            term: "Virtual Environment (venv)",
            meaning: "An isolated folder for ONE project's packages. Keeps Project A's library versions separate from Project B's so they never clash."
          },
          {
            term: "API (Application Programming Interface)",
            meaning: "A waiter/messenger between two programs. Instead of humans clicking buttons on a website, your code sends a request to a URL like api.github.com and gets structured data back."
          },
          {
            term: "JSON (JavaScript Object Notation)",
            meaning: "The universal text format APIs use to send data—looks almost identical to a Python dictionary: {\"city\": \"Delhi\", \"temp\": 24}."
          },
          {
            term: "Environment Variable (.env)",
            meaning: "A hidden local settings file storing secret passwords or API keys outside your source code so you never leak secrets when uploading code."
          }
        ],
        contentHtml: `
          <p><strong>Step 1 — Basics (How Python Stores &amp; Organizes Data):</strong></p>
          <p>In college C/Java, you declare types like <code>int age = 19;</code>. In Python, you simply write <code>age = 19</code>. The two most important containers you will use every day in AI, Cloud, and Security are:</p>
          <ul>
            <li><strong>List (<code>[]</code>):</strong> An ordered row of items, numbered from 0. Example: <code>skills = ["python", "linux", "docker"]</code> -> <code>skills[0]</code> gives <code>"python"</code>.</li>
            <li><strong>Dictionary (<code>{}</code>):</strong> A mini-dictionary mapping a <em>Key</em> to a <em>Value</em>. Example: <code>student = {"name": "Riya", "sem": 4}</code> -> <code>student["sem"]</code> gives <code>4</code>.</li>
          </ul>
          <p><strong>Step 2 — How Real Programs Talk to the Internet (API + JSON):</strong></p>
          <p>Suppose you want live weather or GitHub user info inside your Python program. You use the <code>requests</code> library to send an HTTP <code>GET</code> request to an API URL. The server replies with <strong>JSON</strong> text, which <code>.json()</code> converts straight into a Python dictionary!</p>
          <p><strong>Step 3 — Why We Always Use <code>venv</code> &amp; <code>requirements.txt</code>:</strong></p>
          <p>If you install 50 libraries globally, after 6 months your laptop becomes messy. Creating a <code>.venv</code> inside each project folder keeps everything neat, and <code>pip freeze &gt; requirements.txt</code> writes down the exact shopping list of libraries so anyone else can run your project in 1 command.</p>
        `,
        codeSnippet: `# Step A: Create & turn ON an isolated room (venv) in Windows PowerShell
python -m venv .venv
.venv\\Scripts\\Activate.ps1
pip install requests

# Step B: Save this as check_github.py and run: python check_github.py
import requests

url = "https://api.github.com/users/torvalds"
response = requests.get(url, timeout=5)

if response.status_code == 200:
    data = response.json()
    print("Name:", data["name"])
    print("Public Repos:", data["public_repos"])
else:
    print("Failed with status:", response.status_code)`,
        lineByLine: [
          { code: "python -m venv .venv", explain: "Tells Python to create a brand-new isolated folder named '.venv' for this project's packages." },
          { code: ".venv\\Scripts\\Activate.ps1", explain: "Steps inside that isolated room. Now 'pip install' installs ONLY into '.venv', not globally." },
          { code: "import requests", explain: "Loads the 'requests' tool so Python can send internet requests like a mini browser." },
          { code: "response = requests.get(url, timeout=5)", explain: "Asks GitHub's API for Torvalds' profile. 'timeout=5' means: stop waiting if GitHub doesn't reply in 5 seconds (prevents hanging forever!)." },
          { code: "if response.status_code == 200:", explain: "200 is the universal internet code for 'Everything went OK!'. Always check this before reading data." },
          { code: "data = response.json()", explain: "Turns the raw JSON text from GitHub into a normal Python dictionary so we can read data['name']." }
        ],
        doubtClearer:
          "Doubt: 'Why do I see `if __name__ == \"__main__\":` in Python files?' — Think of it as a front-door guard: code inside that block runs ONLY when you run that file directly (`python monitor.py`), and does NOT accidentally run if another file imports functions from it!"
      },
      {
        title: "Lesson 2: Git & GitHub From Zero — Repositories, Commits, Branches & Pull Requests",
        level: "Beginner",
        analogy:
          "Writing an essay without Git gives you files like `essay_final.docx`, `essay_final_v2.docx`, `essay_REAL_final.docx`. Git is an automatic time machine inside your project folder that records WHO changed WHICH line, WHEN, and WHY—so you can rewind mistakes anytime. GitHub is Google Drive specifically built for Git folders.",
        keywords: [
          {
            term: "Git vs. GitHub",
            meaning: "Git is the offline software tool on YOUR laptop that tracks code history. GitHub is the website (cloud service) where you upload your Git folders so others/recruiters can view them."
          },
          {
            term: "Repository (Repo)",
            meaning: "A project folder tracked by Git (it contains a hidden '.git' folder storing the entire history)."
          },
          {
            term: "Staging Area (git add)",
            meaning: "Like putting items into a cardboard box BEFORE taping it shut. You pick which changed files belong in the next save."
          },
          {
            term: "Commit (git commit)",
            meaning: "Taping the box shut and writing a label on it (e.g., 'feat: add login check'). Creates a permanent numbered checkpoint."
          },
          {
            term: "Branch (git checkout -b)",
            meaning: "A safe parallel universe copy of your code. You test risky new features on a branch so your working 'main' code never breaks."
          },
          {
            term: "Pull Request (PR)",
            meaning: "A polite request on GitHub asking: 'Please review my branch changes and merge them into main.'"
          },
          {
            term: ".gitignore",
            meaning: "A plain text list of files Git must pretend don't exist (like '.env' secrets or '.venv/')."
          }
        ],
        contentHtml: `
          <p><strong>The 3 Stages of a File in Git (Must Picture This!):</strong></p>
          <ol>
            <li><strong>Working Folder (Modified):</strong> You edited <code>monitor.py</code> in VS Code, not saved to Git yet.</li>
            <li><strong>Staging Box (<code>git add</code>):</strong> You selected which files you want in the next snapshot.</li>
            <li><strong>History Vault (<code>git commit</code>):</strong> Permanently saved locally! Then <code>git push</code> sends it to GitHub.</li>
          </ol>
          <p><strong>Intermediate Habit — Never Code Directly on <code>main</code> in Teams:</strong> Create a branch (<code>git checkout -b feat/csv-export</code>), build and test safely, push the branch, and merge cleanly via a Pull Request.</p>
        `,
        codeSnippet: `# 1. Initialize Git inside a new project folder
git init
echo ".venv/" >> .gitignore
echo ".env" >> .gitignore

# 2. Check status, stage, and save your first checkpoint
git status
git add .
git commit -m "feat: initial project setup with gitignore"

# 3. Connect to your GitHub repo and upload
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/my-repo.git
git push -u origin main`,
        lineByLine: [
          { code: "git init", explain: "Turns a normal folder into a Git repository by creating a hidden '.git' history tracker." },
          { code: "echo \".venv/\" >> .gitignore", explain: "Adds '.venv/' into .gitignore so Git never uploads thousands of library files." },
          { code: "git status", explain: "Shows in red (untracked/modified) and green (staged) what is happening right now. Run this whenever unsure!" },
          { code: "git add .", explain: "Puts all safe changed files into the staging box (skipping anything in .gitignore)." },
          { code: "git commit -m \"...\"", explain: "Saves the snapshot permanently on your laptop with a short descriptive message." },
          { code: "git push -u origin main", explain: "Uploads your local 'main' branch to the 'origin' (GitHub) website." }
        ],
        doubtClearer:
          "Doubt: 'What if I accidentally delete a file after committing?' — Because Git saved it in your last commit, typing `git checkout -- filename.py` (or `git restore filename.py`) brings it right back like magic!"
      },
      {
        title: "Lesson 3: Linux Terminal & WSL2 From Zero — Shells, Paths, Pipes & Permissions",
        level: "Intermediate",
        analogy:
          "A Graphical UI (clicking folders with a mouse) is like ordering off a picture menu—easy, but limited to the buttons someone drew for you. The Linux Terminal (Shell) is speaking directly to the OS kernel—fast, scriptable, and able to search 10,000 log files in 0.1 seconds.",
        keywords: [
          {
            term: "OS Kernel vs. Shell (Bash)",
            meaning: "The Kernel is the core engine managing CPU, RAM, and disk. The Shell (Bash/Zsh) is the text messenger program where you type commands for the Kernel to run."
          },
          {
            term: "WSL2 (Windows Subsystem for Linux)",
            meaning: "An official Microsoft feature that runs real Ubuntu Linux inside Windows—zero dual-boot risk, full Linux terminal power."
          },
          {
            term: "Path (Absolute vs. Relative)",
            meaning: "An address to a file. Absolute starts from root '/': /home/user/notes.txt. Relative starts from where you stand right now: ./notes.txt ('..' means go up one folder)."
          },
          {
            term: "Flags (e.g., -la, -n)",
            meaning: "Options added to commands to change behavior. 'ls' lists files; 'ls -la' lists ALL hidden files (-a) in long detail format (-l)."
          },
          {
            term: "Pipe (|) & Redirection (>)",
            meaning: "Pipe '|' sends the output of Command 1 directly as input into Command 2 (like an assembly line!). '>' saves output into a file instead of printing on screen."
          },
          {
            term: "File Permissions (rwx / chmod)",
            meaning: "Linux checks Read (r=4), Write (w=2), Execute (x=1) for Owner, Group, Others. 'chmod +x script.sh' marks a file as runnable."
          },
          {
            term: "Process & PID",
            meaning: "Every running program is a Process with a unique ID number (PID). 'ps aux' lists them; 'kill PID' stops a stuck program."
          }
        ],
        contentHtml: `
          <p><strong>Essential Commands Grouped by Purpose (Don't Memorize Blindly—Understand!):</strong></p>
          <ul>
            <li><strong>Where am I &amp; Move:</strong> <code>pwd</code> (Print Working Directory), <code>ls -la</code> (List everything), <code>cd folder</code> (Change Directory), <code>cd ..</code> (Go up).</li>
            <li><strong>Create &amp; Read:</strong> <code>mkdir demo</code> (Make folder), <code>touch app.log</code> (Create empty file), <code>cat app.log</code> (Print file), <code>tail -n 20 app.log</code> (Last 20 lines).</li>
            <li><strong>Power Combo (Pipes + Grep):</strong> Suppose a server log has 50,000 lines and crashed. Instead of scrolling manually, you pipe the log through <code>grep</code> (text searcher) and <code>wc -l</code> (line counter)!</li>
          </ul>
        `,
        codeSnippet: `# Practice inside Ubuntu (WSL2)
mkdir -p ~/practice/logs
cd ~/practice/logs
printf "INFO Server started\\nWARN Slow query\\nERROR DB timeout\\nERROR Auth failed\\n" > app.log

# Find only ERROR lines with line numbers, and count how many errors occurred
grep -n "ERROR" app.log
grep "ERROR" app.log | wc -l`,
        lineByLine: [
          { code: "mkdir -p ~/practice/logs", explain: "Creates 'practice' and inside it 'logs' ('~' means your home folder; '-p' creates parent folders if missing)." },
          { code: "printf \"...\" > app.log", explain: "Writes 4 sample lines into a brand-new file named 'app.log' using '>' redirection." },
          { code: "grep -n \"ERROR\" app.log", explain: "Searches 'app.log' for 'ERROR' and prints matching lines with line numbers (-n)." },
          { code: "grep \"ERROR\" app.log | wc -l", explain: "Takes the matching lines from grep and pipes '|' them into 'wc -l' (Word Count -lines) to print the exact count: 2." }
        ],
        doubtClearer:
          "Doubt: 'Why do files starting with a dot like `.env` or `.gitignore` disappear when I type `ls`?' — In Linux, any file starting with `.` is hidden by default so your folder looks clean. Always type `ls -la` to see hidden files!"
      },
      {
        title: "Lesson 4: How the Internet Actually Works — IP, DNS, Ports, HTTP & HTTPS From Zero",
        level: "Intermediate",
        analogy:
          "Sending a request on the internet is just like sending a physical parcel to a friend in a huge apartment complex: Domain Name ('google.com') is their name. DNS is your phone's Contacts app converting their name into an IP Address (the building's street address). Port Number (80, 443, 8000) is the exact flat number inside that building. HTTP is the language written on the letter, and HTTPS locks the letter inside a tamper-proof box (TLS encryption)!",
        keywords: [
          {
            term: "IP Address (e.g., 142.250.193.78 or 127.0.0.1)",
            meaning: "Every computer on a network gets a unique number address. Special IP '127.0.0.1' (localhost) ALWAYS means 'this exact computer right here'."
          },
          {
            term: "DNS (Domain Name System)",
            meaning: "The internet's phonebook. Humans remember 'github.com', computers route to IP numbers. DNS translates 'github.com' -> IP address automatically."
          },
          {
            term: "Port Number (0–65535)",
            meaning: "One computer can run many apps at once (a database, a web server, SSH). Ports separate traffic by door number: 22=SSH, 80=HTTP, 443=HTTPS, 5432=PostgreSQL, 8000=your dev API."
          },
          {
            term: "Client vs. Server",
            meaning: "Client = the requester (your browser, mobile app, or Python script). Server = the always-on program waiting on a port to answer requests."
          },
          {
            term: "HTTP Methods (GET, POST, PUT, DELETE)",
            meaning: "Verbs telling the server what you want: GET = Read data, POST = Send/Create new data, PUT/PATCH = Update existing data, DELETE = Remove data."
          },
          {
            term: "HTTP Status Codes (2xx, 3xx, 4xx, 5xx)",
            meaning: "3-digit reply badges: 200=OK, 201=Created, 301/302=Redirect, 400=Your input is bad, 401=Not logged in, 403=Forbidden, 404=Not found, 500=Server crashed."
          },
          {
            term: "HTTPS / TLS",
            meaning: "HTTP wrapped in encryption + digital certificate verification so public Wi-Fi routers or hackers in the middle cannot read or alter your password."
          }
        ],
        contentHtml: `
          <p><strong>Trace What Happens in 0.2 Seconds When You Open <code>https://api.github.com</code>:</strong></p>
          <ol>
            <li><strong>Step 1 (DNS):</strong> Your laptop asks DNS: <em>"What is the IP of api.github.com?"</em> DNS replies with an IP like <code>140.82.121.6</code>.</li>
            <li><strong>Step 2 (TCP + TLS Handshake):</strong> Your laptop knocks on Port <code>443</code> of that IP, checks GitHub's SSL/TLS certificate (proving it's really GitHub, not a fake site), and sets up an encrypted tunnel.</li>
            <li><strong>Step 3 (HTTP Request):</strong> Your laptop sends <code>GET /users/torvalds</code> along with <strong>Headers</strong> (extra info like <code>User-Agent</code> or <code>Authorization: Bearer &lt;token&gt;</code>).</li>
            <li><strong>Step 4 (HTTP Response):</strong> GitHub's server replies with Status <code>200 OK</code> + Headers (<code>Content-Type: application/json</code>) + Body (the JSON profile data).</li>
          </ol>
        `,
        codeSnippet: `# Look up DNS IP address for github.com
nslookup github.com

# Send an HTTP GET request and print ONLY headers (-I)
curl -I https://api.github.com

# Test how a server responds with a 404 Not Found
curl -i https://httpbin.org/status/404`,
        lineByLine: [
          { code: "nslookup github.com", explain: "Queries DNS and prints the real numeric IP address behind 'github.com'." },
          { code: "curl -I https://api.github.com", explain: "'curl' is a command-line browser! '-I' asks for ONLY the response headers (status code, server type, rate limits)." },
          { code: "curl -i https://httpbin.org/status/404", explain: "Sends a request to a free test site that intentionally replies with HTTP 404 so you can inspect status headers." }
        ],
        doubtClearer:
          "Doubt: 'What does `localhost:8000` actually mean?' — `localhost` is an alias for IP `127.0.0.1` (your own laptop), and `:8000` is the port door number your local server is listening on. Nobody else on the internet can see `localhost:8000`—only you!"
      }
    ],
    videos: [
      {
        title: "CS50's Introduction to Programming with Python (Full Playlist)",
        channel: "Harvard CS50 (YouTube) — Watch Lectures 0–5 if new to Python",
        url: "https://www.youtube.com/playlist?list=PLhQjrBD2T3817j24-GogXmWqO5Q5vYy0V"
      },
      {
        title: "MIT Missing Semester: Shell, Git & Developer Tools",
        channel: "MIT CSAIL — Watch Lectures 1 (Shell) & 6 (Version Control/Git)",
        url: "https://missing.csail.mit.edu/"
      },
      {
        title: "GitHub Skills Interactive Courses",
        channel: "GitHub Official — Hands-on 'Introduction to GitHub' right in your browser",
        url: "https://skills.github.com/"
      },
      {
        title: "Git & GitHub Crash Course for Beginners (YouTube Search)",
        channel: "freeCodeCamp — 1-hour hands-on walkthrough",
        url: "https://www.youtube.com/results?search_query=freeCodeCamp+Git+and+GitHub+for+Beginners+Crash+Course"
      }
    ]
  },
  realLife: {
    industryExamples: [
      {
        company: "Zomato / Swiggy Backend Teams",
        example:
          "When your order status updates, hundreds of Linux microservices talk over HTTP/REST APIs on internal ports. Engineers debug crashes by SSH-ing into Linux containers and running grep/tail on log files."
      },
      {
        company: "Every Tech Startup & GCC",
        example:
          "No code reaches production without Git branches and Pull Requests (PRs). Teammates review your diff on GitHub before merging into main."
      }
    ],
    tasks: [
      "Task 1 (Environment): Install VS Code, Git, Python 3.11+, and WSL2 Ubuntu (`wsl --install`). Open VS Code directly from Ubuntu terminal by typing `code .` inside a folder.",
      "Task 2 (Git Muscle): Create a repository called `cse-marathon-journal` on GitHub. Clone it locally, create a branch `week-1-notes`, add a Markdown note file, commit, push, and merge a Pull Request on GitHub.",
      "Task 3 (Networking Detective): Open terminal and run `curl -I https://api.github.com` and `curl https://httpbin.org/status/404`. Observe the status codes and headers (`content-type`, `server`, `x-ratelimit-remaining`).",
      "Task 4 (Linux Log Hunting): Create a dummy 20-line log file with mixed `INFO`, `WARN`, and `ERROR` lines. Use `grep` and `wc -l` to count only `ERROR` lines in one command."
    ]
  },
  project: {
    title: "Automated API Health & Latency Monitor CLI (GitHub-Ready Foundation Tool)",
    trendBadge: "Core Engineering · Observability Basics · Perfect First Repo",
    overview:
      "Instead of a useless 'Calculator' or 'To-Do List', build a real SRE/DevOps mini-tool: a Python CLI tool that monitors a list of websites/APIs from a JSON/YAML config, checks HTTP status codes, measures response latency in milliseconds, logs alerts when an endpoint fails or slows down, and generates a clean daily health report.",
    architecture:
      "config/endpoints.json -> Python CLI (requests + time + logging) -> Console Table + logs/health.log + CSV report -> Automated via GitHub/Linux cron or script",
    folderStructure: `api-health-monitor/
├── .gitignore          # ignores .venv/, .env, logs/
├── README.md           # clear architecture, setup & sample output screenshot
├── requirements.txt
├── config/
│   └── endpoints.json  # URLs to monitor + timeout thresholds
├── src/
│   ├── monitor.py      # core HTTP check + latency logic (Write Yourself!)
│   └── reporter.py     # exports summary report (AI-assisted formatting OK)
└── tests/
    └── test_monitor.py # unit tests for timeout & status handling`,
    buildPlan: [
      {
        part: "Core HTTP checker, latency timer, error handling (timeout/DNS failure) & CLI runner",
        mode: "self",
        detail: "Write this yourself! You must deeply understand HTTP exceptions, timeouts, status codes, and Python dictionaries."
      },
      {
        part: "Pretty terminal colored table output / CSV report formatting & README template",
        mode: "ai",
        detail: "You can use code generated by AI for formatting nice CLI tables or drafting README structure—then read and customize every line."
      },
      {
        part: "Unit tests using pytest/unittest with mocked responses",
        mode: "ai",
        detail: "You can use code generated by AI to scaffold unit tests, then verify edge cases (what if URL returns 500 or times out?)."
      }
    ],
    githubChecklist: [
      "Zero secrets committed; clean .gitignore present",
      "At least 8–10 meaningful Git commits (feat:, fix:, docs:) across multiple days",
      "README.md includes: Problem Statement, Tech Stack, How to Run Locally, and a terminal screenshot"
    ],
    linkedinTemplate: `Starting my 26-week CSE Engineering Marathon (End of 3rd Sem)! 🚀
Instead of passively watching tutorials, I started from fundamentals—Linux, Networking, Git, and Python—and built an Automated API Health & Latency Monitor CLI.

What it does:
✅ Checks multiple REST endpoints sequentially and measures response latency (ms)
✅ Catches DNS errors, timeouts, and 4xx/5xx status codes cleanly
✅ Generates structured health logs & CSV reports

Key lesson learned: Understanding HTTP status codes, timeouts, and clean Git workflows matters far more than copying boilerplate.
Repo: [Your GitHub Link] #BTechCSE #BuildInPublic #Python #Linux #SoftwareEngineering`
  },
  practice: {
    quiz: [
      {
        question: "You push your Python project to GitHub, and your friend clones it. It crashes with 'ModuleNotFoundError: No module named requests'. What did you forget?",
        options: [
          "You forgot to upload your entire .venv folder to GitHub",
          "You forgot to export dependencies to requirements.txt (and tell them to install it)",
          "Python cannot run requests on another laptop",
          "You should rewrite the project in C++"
        ],
        answerIndex: 1,
        explanation:
          "Never push .venv/ to GitHub (it's huge and OS-specific). Instead, put .venv/ in .gitignore and save dependencies with `pip freeze > requirements.txt` so others run `pip install -r requirements.txt`."
      },
      {
        question: "You start a local backend server on port 8000, and when calling an API you get HTTP 401. What does 401 actually mean?",
        options: [
          "The server crashed due to a syntax error",
          "The URL route does not exist",
          "Unauthorized — authentication (like a token or API key) is missing or invalid",
          "The internet cable is disconnected"
        ],
        answerIndex: 2,
        explanation:
          "4xx codes mean client errors: 400 = bad input, 401 = missing/invalid auth, 403 = authenticated but forbidden, 404 = route not found. 500 = server crash."
      },
      {
        question: "In Linux, you want to find every line containing 'TIMEOUT' inside all `.log` files in the current folder. Which command works best?",
        options: [
          "ls -la TIMEOUT *.log",
          "grep -n \"TIMEOUT\" *.log",
          "chmod +x *.log",
          "git status TIMEOUT"
        ],
        answerIndex: 1,
        explanation:
          "`grep -n \"TIMEOUT\" *.log` searches all .log files and prints matching lines along with line numbers."
      },
      {
        question: "Which file MUST be listed in `.gitignore` BEFORE you run `git add .` on a project that uses an OpenAI/Gemini API key?",
        options: [
          "README.md",
          "requirements.txt",
          ".env",
          "src/monitor.py"
        ],
        answerIndex: 2,
        explanation:
          "`.env` holds private API keys and database passwords. Putting `.env` in `.gitignore` prevents accidentally leaking credentials onto public GitHub (where bots scrape keys within seconds!)."
      }
    ],
    exercises: [
      {
        title: "Exercise 1: HTTP Status & Retry Script",
        mode: "self",
        prompt:
          "Write a Python function `check_url(url, retries=3)` from scratch that calls a URL with a 3-second timeout. If it gets a timeout or 5xx error, wait 1 second and retry up to 3 times before returning 'DOWN'.",
        hint: "Use `requests.get(url, timeout=3)` inside a `for` loop with `try...except requests.RequestException:` and `time.sleep(1)`.",
        solution:
          "Loop `for attempt in range(1, retries + 1):`, catch `requests.Timeout` and `requests.ConnectionError`, return `(True, elapsed_ms)` on `status_code < 500`, otherwise `time.sleep(1)` and return `(False, None)` after loop ends."
      },
      {
        title: "Exercise 2: Git Conflict Simulation & Resolution",
        mode: "self",
        prompt:
          "Create two branches (`branch-a` and `branch-b`) from `main`, edit the SAME line of `notes.txt` differently on both, merge `branch-a` into `main`, then merge `branch-b` into `main` to intentionally trigger a merge conflict—and resolve it cleanly.",
        hint: "Look for `<<<<<<<`, `=======`, `>>>>>>>` markers in `notes.txt`, edit to keep what you want, then run `git add notes.txt` and `git commit`.",
        solution:
          "Practicing merge conflicts alone removes all fear of Git when working in college hackathons or internships!"
      },
      {
        title: "Exercise 3: Log Analyzer Enhancement",
        mode: "ai",
        prompt:
          "Use AI to help generate a small Python script that reads a 500-line sample web server access log and outputs top 5 slowest URLs—BUT you must read the code and explain how it parses each line and sorts the dictionary.",
        hint: "Ask AI to parse space-separated log lines with `collections.Counter` or `defaultdict(list)` and compute average latency.",
        solution:
          "You can use code generated by AI for parsing boilerplate, then test it with malformed log lines to make sure it doesn't crash on bad input."
      }
    ]
  },
  checklist: [
    { id: "p0-1", text: "Installed VS Code, Git, Python, and WSL2 Ubuntu on my laptop" },
    { id: "p0-2", text: "Understood Python variables, dicts, APIs, JSON, and .venv virtual environments" },
    { id: "p0-3", text: "Completed Git/GitHub workflow (branches, PRs, .gitignore, clean commits)" },
    { id: "p0-4", text: "Practiced 15+ Linux commands and grep/pipes inside Ubuntu terminal" },
    { id: "p0-5", text: "Understood DNS, IP, Ports, HTTP methods, status codes, and HTTPS" },
    { id: "p0-6", text: "Built, tested & pushed Phase 0 Project (API Health Monitor CLI) to GitHub" },
    { id: "p0-7", text: "Completed all Phase 0 Practice Lab quizzes and exercises" }
  ]
};
