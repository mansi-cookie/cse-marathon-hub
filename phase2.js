window.CSE_PHASES = window.CSE_PHASES || {};

window.CSE_PHASES["phase-2"] = {
  id: "phase-2",
  tag: "Phase 2 · Weeks 10–16 (Marathon Pace: 7 Weeks)",
  title: "AI, Machine Learning & Applied GenAI Engineering",
  subtitle:
    "Learn from zero: what Vectors, Pandas, Overfitting, Precision/Recall, Neural Networks, Tokens, Embeddings, RAG, and Evaluations actually mean—explained word-by-word before you write a single AI line.",
  paceNote:
    "Why 7 weeks? AI/ML has two halves: Classical ML foundations (which interviewers test strictly) AND Modern GenAI Engineering (RAG, vectors, evals—what companies ship in 2026). Seven slow weeks let you understand every term deeply.",
  goal: {
    summary:
      "Build real intuition for Linear Algebra, Probability, Classical ML (scikit-learn), Neural Networks, and modern GenAI systems (Embeddings, Vector Search, RAG, Structured Outputs & Quantitative Evaluation)—and deploy an evaluated AI service inside Docker.",
    why2026:
      "Thousands of students build basic 'ChatGPT wrapper' clones. Companies reject wrappers instantly and hire Applied AI Engineers who understand data leakage, precision/recall, vector retrieval, latency/cost trade-offs, and how to measure hallucinations.",
    unlocks: [
      "Ability to answer both classical ML interview questions AND modern GenAI system questions.",
      "Understanding what goes inside an AI product (data -> embeddings -> retrieval -> LLM -> evaluation).",
      "Seamless synergy with Phase 1 (Docker + API deployment)."
    ],
    ifSkipped:
      "Jumping into LLMs without classical ML or evaluation makes you a 'prompt copier'—unable to explain overfitting, precision/recall, or why an AI system gives wrong answers."
  },
  learn: {
    intro:
      "Teacher Mode: Don't feel intimidated by AI words like 'Vector', 'Gradient Descent', or 'Embeddings'. Every keyword is explained below like a story before showing code.",
    lessons: [
      {
        title: "Lesson 1: Math Intuition & Data Wrangling From Zero (Vectors, NumPy & Pandas)",
        level: "Beginner",
        analogy:
          "Imagine describing a house to a friend using 3 numbers: [1200 sq_ft, 3 rooms, 2 km_to_metro]. Congratulations—you just invented a Vector! NumPy is a super-fast calculator for lists of numbers. Pandas is Microsoft Excel inside Python—except it filters 1,000,000 rows in 0.2 seconds without crashing.",
        keywords: [
          {
            term: "Feature & Label",
            meaning: "Features (X) are the input clues (e.g., study_hours, attendance). Label (y) is the answer we want to predict (e.g., exam_marks)."
          },
          {
            term: "Vector & Matrix",
            meaning: "A Vector is a 1D list of numbers [3, 4]. A Matrix is a 2D table of numbers (rows = students, columns = features)."
          },
          {
            term: "Dot Product & Cosine Similarity",
            meaning: "Math formula measuring how similarly two vectors point. Score near 1.0 = very similar (like two sentences meaning the same thing); near 0 = unrelated."
          },
          {
            term: "NumPy",
            meaning: "Python's ultra-fast math engine written in C under the hood for working with vectors and matrices."
          },
          {
            term: "Pandas DataFrame",
            meaning: "A programmable table (rows + named columns) in Python for loading CSV/Excel files, cleaning blank cells, and summarizing stats."
          },
          {
            term: "Mean vs. Median",
            meaning: "Mean = average (gets distorted by 1 billionaire in a room!). Median = exact middle value (much safer when filling missing messy data)."
          }
        ],
        contentHtml: `
          <p><strong>Why Data Cleaning Is 70% of Real AI Work:</strong></p>
          <p>In college textbooks, datasets are clean. In real life, a hospital CSV has blank ages, <code>"N/A"</code> text inside number columns, and duplicate rows. If you feed garbage into an AI model, you get garbage predictions ("Garbage In, Garbage Out").</p>
        `,
        codeSnippet: `import pandas as pd

# 1. Load a CSV table into a DataFrame
df = pd.read_csv("students.csv")

# 2. Count blank (missing) values in each column
print(df.isna().sum())

# 3. Fill missing scores safely with the middle value (median)
df["score"] = df["score"].fillna(df["score"].median())

# 4. Calculate average score per branch
print(df.groupby("branch")["score"].mean())`,
        lineByLine: [
          { code: "import pandas as pd", explain: "Loads Pandas and gives it the short nickname 'pd' (standard everywhere)." },
          { code: "df = pd.read_csv(\"students.csv\")", explain: "Reads 'students.csv' into a table variable named 'df' (DataFrame)." },
          { code: "df.isna().sum()", explain: "'.isna()' marks every blank cell as True (1), and '.sum()' adds up how many blanks exist per column." },
          { code: "df[\"score\"].fillna(df[\"score\"].median())", explain: "Replaces blank cells in the 'score' column with the median score so the ML model won't crash." },
          { code: "df.groupby(\"branch\")[\"score\"].mean()", explain: "Splits students by branch (CSE, ECE...) and computes the average score for each group." }
        ],
        doubtClearer:
          "Doubt: 'Do I need PhD-level calculus to start AI/ML?' — NO! Visual Linear Algebra (vectors, dot products) + basic Statistics (mean, median, probability) is enough to start building and understanding real models."
      },
      {
        title: "Lesson 2: Classical Machine Learning — Overfitting, Data Leakage & Precision/Recall",
        level: "Intermediate",
        analogy:
          "Think of preparing for a math exam: Solving the exact 10 textbook questions 50 times until you memorize the answers is OVERFITTING—you score 100% on homework and fail the real exam! Practicing concepts so you can solve brand-new unseen exam questions is GENERALIZATION.",
        keywords: [
          {
            term: "Supervised vs. Unsupervised Learning",
            meaning: "Supervised = learning with answer keys (predict spam vs not-spam). Unsupervised = no labels; grouping similar items automatically (clustering customers)."
          },
          {
            term: "Train / Test Split",
            meaning: "Hiding 20% of your data in a locked vault (Test Set) and letting the model learn ONLY from the other 80% (Train Set) so you test fairly."
          },
          {
            term: "Overfitting vs. Underfitting",
            meaning: "Overfitting = memorized training data too closely (99% train score, 55% test score). Underfitting = model is too simple to learn the pattern (50% train, 50% test)."
          },
          {
            term: "Data Leakage",
            meaning: "Accidentally letting Test Set secrets peek into Training (e.g., filling missing values using the whole dataset BEFORE splitting). Makes fake-high test scores!"
          },
          {
            term: "Accuracy Trap",
            meaning: "If 99 emails are normal and 1 is spam, saying 'NOT SPAM' always gets 99% accuracy—yet catches ZERO spam!"
          },
          {
            term: "Precision vs. Recall",
            meaning: "Precision = 'When the model cries SPAM, how often was it actually spam?' Recall = 'Out of ALL real spam emails, how many did we catch?'"
          }
        ],
        contentHtml: `
          <p><strong>Popular Classical Algorithms (Know When to Use Which):</strong></p>
          <ul>
            <li><strong>Linear Regression:</strong> Predicts a continuous number (house price, delivery time).</li>
            <li><strong>Logistic Regression / Random Forest / XGBoost:</strong> Predicts categories (Fraud vs Normal, Pass vs Fail). Random Forest &amp; XGBoost dominate tabular business data!</li>
          </ul>
        `,
        codeSnippet: `from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import classification_report

# 1. Split FIRST (80% train, 20% test) BEFORE touching stats!
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, stratify=y, random_state=42
)

# 2. Teach the model ONLY on training data
model = RandomForestClassifier(random_state=42)
model.fit(X_train, y_train)

# 3. Grade fairly on unseen test data
preds = model.predict(X_test)
print(classification_report(y_test, preds))`,
        lineByLine: [
          { code: "train_test_split(X, y, test_size=0.2, stratify=y, random_state=42)", explain: "Hides 20% for testing. 'stratify=y' keeps the same fraud/normal ratio in both sets; 'random_state=42' makes results repeatable." },
          { code: "model.fit(X_train, y_train)", explain: "The actual learning step—model studies patterns between clues X_train and answers y_train." },
          { code: "preds = model.predict(X_test)", explain: "Asks the trained model to guess answers for the unseen 20% exam." },
          { code: "classification_report(y_test, preds)", explain: "Prints Precision, Recall, and F1-score instead of misleading raw accuracy." }
        ],
        doubtClearer:
          "Doubt: 'Why learn scikit-learn if everyone talks about ChatGPT/LLMs?' — Tabular business data (loan approval, delivery ETA, fraud detection) is STILL solved faster, cheaper, and more accurately with Random Forests/XGBoost—and every ML interview grills overfitting and Precision/Recall!"
      },
      {
        title: "Lesson 3: Neural Networks, Deep Learning & How LLMs Actually Work",
        level: "Intermediate",
        analogy:
          "Imagine walking blindfolded down a mountain at night: You feel the slope under your feet (Gradient) and take one small step downhill (Learning Rate) until you reach the lowest valley (minimum Loss/error). A Neural Network adjusts millions of tiny dial weights the exact same way!",
        keywords: [
          {
            term: "Neuron & Weight",
            meaning: "A mini math unit that multiplies each input clue by an importance dial (Weight), adds them up, and passes the result forward."
          },
          {
            term: "Loss Function",
            meaning: "The 'mistake meter'—tells the network how far its guess was from the real answer (high loss = very wrong; 0 = perfect)."
          },
          {
            term: "Gradient Descent & Backpropagation",
            meaning: "Backpropagation walks backward from the error to see which weight dials caused the mistake; Gradient Descent nudges each dial slightly to reduce future error."
          },
          {
            term: "Epoch",
            meaning: "One full pass reading through the entire training dataset once."
          },
          {
            term: "Token",
            meaning: "LLMs don't read whole words—they chop text into word-pieces called Tokens (~3–4 characters each). 'unbelievable' might be 3 tokens."
          },
          {
            term: "Transformer & Attention",
            meaning: "The architecture behind GPT/Gemini. 'Attention' lets a word look at neighboring words so it knows 'apple' means a fruit near 'pie', or a tech company near 'iPhone'."
          },
          {
            term: "Hallucination",
            meaning: "When an LLM confidently invents a fake fact—because it predicts plausible-sounding next words, NOT verified database truths!"
          }
        ],
        contentHtml: `
          <p><strong>In 3 Plain Steps, How ChatGPT/Gemini Works:</strong></p>
          <ol>
            <li><strong>Pre-training:</strong> Read massive internet text and learn to predict the next token billions of times.</li>
            <li><strong>Instruction Tuning + Alignment (RLHF):</strong> Teach the model to follow helpful instructions safely instead of just rambling.</li>
            <li><strong>Inference (When You Chat):</strong> Your prompt is split into tokens, flows through Transformer attention layers, and predicts one output token at a time!</li>
          </ol>
        `,
        doubtClearer:
          "Doubt: 'Do I have to train an LLM from scratch on my laptop?' — Impossible on a laptop (takes thousands of GPUs!). Real Applied AI Engineers use pre-trained models via API or open weights and specialize them using RAG, Tool-Calling, or lightweight Fine-Tuning."
      },
      {
        title: "Lesson 4: Applied GenAI — Embeddings, Vector Databases & RAG Explained Simply",
        level: "Intermediate",
        analogy:
          "Taking a closed-book exam = normal LLM (guesses from memory and hallucinates). Taking an OPEN-BOOK exam where a fast librarian hands you the exact 3 textbook pages first = RAG (Retrieval-Augmented Generation)! You read those 3 pages and cite the exact page number.",
        keywords: [
          {
            term: "Embedding",
            meaning: "Converting a sentence or paragraph into a list of numbers (vector) representing its MEANING—so 'dog' and 'puppy' sit close together even though letters differ."
          },
          {
            term: "Chunking",
            meaning: "Cutting a 100-page PDF into bite-sized overlapping paragraphs (e.g., 500 tokens each) so you retrieve only relevant pieces."
          },
          {
            term: "Vector Database (Chroma / FAISS / pgvector)",
            meaning: "A special database built to store Embeddings and find the Top-K most semantically similar chunks in milliseconds."
          },
          {
            term: "RAG (Retrieval-Augmented Generation)",
            meaning: "2-step recipe: (1) Search your own PDFs/database for relevant chunks, (2) Paste those chunks into the LLM prompt and instruct: 'Answer ONLY using these chunks!'"
          }
        ],
        contentHtml: `
          <p><strong>Why RAG Is the #1 Enterprise AI Pattern in 2026:</strong></p>
          <p>Companies cannot retrain GPT/Gemini every hour when a price, policy, or college syllabus changes. With RAG, you simply update the PDF/database—and the AI immediately cites the new facts with zero hallucinations.</p>
        `,
        codeSnippet: `import numpy as np

def cosine_similarity(vec_a, vec_b):
    # Measures how similar two meaning vectors are (-1 to +1)
    return np.dot(vec_a, vec_b) / (np.linalg.norm(vec_a) * np.linalg.norm(vec_b))

# Example: "car" vs "automobile" vs "banana"
car = np.array([0.9, 0.8, 0.1])
auto = np.array([0.88, 0.82, 0.12])
banana = np.array([0.1, 0.1, 0.95])

print("car vs auto:", round(cosine_similarity(car, auto), 3))      # ~0.999 (very close!)
print("car vs banana:", round(cosine_similarity(car, banana), 3))  # ~0.227 (unrelated)`,
        lineByLine: [
          { code: "np.dot(vec_a, vec_b)", explain: "Multiplies matching positions and adds them up—bigger when both vectors have big numbers in the same positions." },
          { code: "np.linalg.norm(vec_a)", explain: "Computes vector length so a long paragraph isn't unfairly favored over a short sentence." },
          { code: "round(..., 3)", explain: "Rounds to 3 decimal places. Result ~0.999 proves 'car' and 'auto' carry nearly identical meaning!" }
        ],
        doubtClearer:
          "Doubt: 'Is a Vector Database magic?' — No! Under the hood, FAISS/Chroma/pgvector simply runs Cosine Similarity fast across millions of chunks instead of looping one-by-one."
      },
      {
        title: "Lesson 5: Advanced AI Engineering — Structured Outputs, Agents & Evals",
        level: "Advanced",
        analogy:
          "Building an AI chatbot without automated Evaluation (Evals) is like releasing a medicine after testing it on ONE friend—it might work once and fail dangerously for 50 other users.",
        keywords: [
          {
            term: "Structured Output (JSON Schema / Pydantic)",
            meaning: "Forcing the LLM to reply strictly in machine-readable JSON fields (e.g., {'answer': '...', 'page': 12}) so your backend code never crashes parsing paragraphs."
          },
          {
            term: "AI Agent & Tool Calling",
            meaning: "Giving an LLM safe Python functions it can request to run (like search_pdf() or check_weather()) in a loop until the task is solved."
          },
          {
            term: "Eval (Evaluation Harness)",
            meaning: "An automated test suite of 20+ golden questions + trap questions that grades your AI numerically (e.g., Recall@3 = 85%, Hallucination rate = 0%)."
          },
          {
            term: "p95 Latency",
            meaning: "The speed experienced by your slowest 5% of users (e.g., '95% of questions finish in under 1.2 seconds')."
          }
        ],
        contentHtml: `
          <p><strong>What Separates a Top 5% B.Tech Candidate:</strong></p>
          <ul>
            <li>Never say <em>"My chatbot works nicely"</em>—say <em>"Tested across 20 OS/DBMS queries: achieved 85% Recall@3, 100% refusal on 5 out-of-scope traps, and 450ms average latency."</em></li>
          </ul>
        `,
        doubtClearer:
          "Doubt: 'What if the user asks something NOT in the PDF?' — A production RAG system checks if retrieved similarity scores are too low and replies honestly: 'I could not find that in your uploaded documents.'"
      }
    ],
    videos: [
      {
        title: "3Blue1Brown — Essence of Linear Algebra (Official YouTube Playlist)",
        channel: "3Blue1Brown — Watch Chapters 1–7 for unforgettable visual intuition",
        url: "https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab"
      },
      {
        title: "3Blue1Brown — Neural Networks (Official YouTube Playlist)",
        channel: "3Blue1Brown — Watch all episodes to truly 'see' how Deep Learning & Attention work",
        url: "https://www.youtube.com/playlist?list=PLZHQObOWTQDNU6R1_67000Dx_ZCJB-3pi"
      },
      {
        title: "Kaggle Learn — Free Micro-Courses (Python, Pandas, Intro to ML, Intermediate ML)",
        channel: "Kaggle — Interactive coding notebooks right in your browser, 100% free",
        url: "https://www.kaggle.com/learn"
      },
      {
        title: "Andrew Ng / DeepLearning.AI Courses (YouTube / Coursera Audit)",
        channel: "DeepLearning.AI — Search 'Machine Learning Specialization' (audit free) & short GenAI/RAG guides",
        url: "https://www.youtube.com/results?search_query=Andrew+Ng+Machine+Learning+Stanford+full+course"
      }
    ]
  },
  realLife: {
    industryExamples: [
      {
        company: "Swiggy / Uber ETA & Fraud Teams",
        example:
          "Classical ML models (Gradient Boosted Trees) predict delivery time and detect fake/abusive orders in <15 milliseconds—way cheaper and faster than an LLM."
      },
      {
        company: "Perplexity / Enterprise Copilot Startups",
        example:
          "Use hybrid search (keyword + vector embeddings) + rerankers + strict inline citations + automated eval dashboards to minimize hallucinations across millions of daily queries."
      }
    ],
    tasks: [
      "Task 1 (Pandas & Leakage Drill): Download a small Kaggle CSV (e.g., Titanic or Telco Churn). Load it in Pandas, clean missing values ONLY after `train_test_split`, train a RandomForest, and print a Confusion Matrix + F1 Score.",
      "Task 2 (Embeddings Explorer): Write a 25-line Python script using `sentence-transformers` (runs free locally on CPU!) to embed 10 sentences and rank which ones are most similar using Cosine Similarity.",
      "Task 3 (Chunking Experiment): Take a 10-page college PDF notes file, split it into chunks (try 300 chars vs 1000 chars), and inspect where bad chunking cuts code or formulas in half.",
      "Task 4 (JSON Guardrail): Call an LLM API (free tier like Google Gemini API or local Ollama) with a prompt asking it to extract `{topic, difficulty, key_terms: [...]}` as strict JSON validated by Pydantic."
    ]
  },
  project: {
    title: "Evaluated Multi-Doc AI Study & Interview Copilot (Production RAG + Eval Harness)",
    trendBadge: "2026 Most Hired AI Role · RAG + Citations + Quantitative Eval Benchmarks",
    overview:
      "Build an AI assistant where a student uploads PDFs (e.g., OS, DBMS, Computer Networks notes), asks tough interview questions, and receives grounded answers WITH exact page citations—PLUS an automated evaluation script that scores retrieval accuracy, refusal on out-of-scope questions, and response latency!",
    architecture:
      "PDF Upload -> PyMuPDF Parser & Smart Chunker -> Local/API Embeddings -> ChromaDB/FAISS Vector Store -> FastAPI Endpoint -> Grounded LLM Answer + Citations -> eval/run_eval.py Benchmark Table -> Dockerized",
    folderStructure: `evaluated-study-copilot/
├── Dockerfile
├── requirements.txt
├── .env.example
├── README.md                  # Includes Eval Benchmark Table (Recall@3, Latency, Cost)
├── src/
│   ├── ingest.py              # PDF parsing & smart chunking (Write Yourself!)
│   ├── retriever.py           # Embedding + top-k similarity search (Write Yourself!)
│   ├── generator.py           # Grounded prompt + strict citation parsing
│   └── api.py                 # FastAPI endpoints (/upload, /ask, /health)
└── eval/
    ├── golden_qa.json         # 15-20 test Q&As + 5 unanswerable trap questions
    └── run_eval.py            # Automated accuracy & latency benchmark (Write Yourself!)`,
    buildPlan: [
      {
        part: "PDF chunking strategy, vector retrieval ranking, cosine similarity logic & evaluation harness",
        mode: "self",
        detail: "Write Yourself! Understanding WHY chunk size, top-k, and eval metrics change answer quality is what gets you hired as an AI Engineer."
      },
      {
        part: "FastAPI boilerplate, simple HTML/CSS chat frontend & PDF text extraction wrapper",
        mode: "ai",
        detail: "You can use code generated by AI for the chat UI and FastAPI wiring—read and test every endpoint yourself."
      }
    ],
    githubChecklist: [
      "Evaluation Results Table right inside README.md (comparing e.g. chunk_size=300 vs 600, Recall@3, avg latency ms)",
      "Refusal test proof: showing the bot refuses 'What is the capital of Mars?' when it's not in the uploaded DBMS PDF",
      "Dockerized setup + no API keys committed"
    ],
    linkedinTemplate: `Completed Phase 2 (AI/ML & Applied GenAI) of my CSE Marathon! 🤖📊
Instead of building another unverified 'ChatGPT wrapper', I engineered an Evaluated Multi-Doc Study Copilot (RAG + Benchmarks).

What makes it engineering (not just an API call):
✅ Smart PDF chunking with page-level metadata & citations
✅ Semantic vector search + refusal guardrails for out-of-context questions
✅ Automated Evaluation Harness (15 golden Q&As + 5 hallucination traps) measuring Retrieval Recall@3 & p95 latency
✅ Packaged in Docker via FastAPI

Key learning: If you can't measure your AI system's accuracy, you can't improve it.
GitHub: [Link] #AppliedAI #MachineLearning #RAG #GenAI #Python #BTechCSE`
  },
  practice: {
    quiz: [
      {
        question: "You train a cancer-detection ML model on a dataset where 98% of patients are healthy and 2% have cancer. Your model gets 98% accuracy! Should you deploy it?",
        options: [
          "Yes, 98% accuracy is amazing!",
          "No! A dummy model that ALWAYS predicts 'Healthy' gets 98% accuracy while missing 100% of cancer patients (0% Recall).",
          "Yes, as long as you used Deep Learning",
          "Only if you remove the test set"
        ],
        answerIndex: 1,
        explanation:
          "On imbalanced datasets (fraud, disease, spam), accuracy is misleading. You MUST check Precision, Recall, F1-Score, and Confusion Matrix."
      },
      {
        question: "In an ML pipeline, you normalize all feature columns (`StandardScaler().fit_transform(X)`) BEFORE calling `train_test_split`. What went wrong?",
        options: [
          "Nothing, that's cleaner",
          "Data Leakage — test set mean/std leaked into training, making test scores artificially optimistic",
          "It deletes half the rows",
          "Python raises a syntax error"
        ],
        answerIndex: 1,
        explanation:
          "Always split first! Fit scalers/imputers ONLY on `X_train`, then call `.transform()` on `X_test`."
      },
      {
        question: "Your RAG chatbot keeps answering 'I couldn't find that' even though the answer IS inside the uploaded PDF on page 14. What is the FIRST component you should debug?",
        options: [
          "Buy a more expensive GPU",
          "Check Retrieval (did top-k vector search actually return the chunk from page 14?)",
          "Change CSS colors",
          "Switch from Python to C++"
        ],
        answerIndex: 1,
        explanation:
          "80% of RAG failures are RETRIEVAL failures (bad chunking, too small top-k, or keyword mismatch)—not the LLM! Inspect retrieved chunks before blaming the LLM."
      },
      {
        question: "What is the main purpose of Cosine Similarity in embeddings?",
        options: [
          "Compressing PNG images",
          "Measuring how close the angle/direction (meaning) of two embedding vectors is",
          "Encrypting passwords",
          "Sorting SQL tables faster"
        ],
        answerIndex: 1,
        explanation:
          "Embeddings map text/images into high-dimensional vectors. Cosine similarity near 1.0 means very similar meaning; near 0 means unrelated."
      }
    ],
    exercises: [
      {
        title: "Exercise 1: Spot & Fix Data Leakage",
        mode: "self",
        prompt:
          "Write a short scikit-learn `Pipeline([('scaler', StandardScaler()), ('model', LogisticRegression())])` and explain in a comment why `Pipeline` automatically prevents scaling data leakage during cross-validation.",
        hint: "During `cross_val_score`, `Pipeline` fits the scaler ONLY inside each training fold and transforms the validation fold separately.",
        solution:
          "Using `sklearn.pipeline.Pipeline` is the cleanest industry habit to guarantee zero preprocessing leakage."
      },
      {
        title: "Exercise 2: Build a Mini Cosine Similarity Search From Scratch",
        mode: "self",
        prompt:
          "Without using FAISS or Chroma, write a Python function using NumPy (`np.dot` and `np.linalg.norm`) that takes a query vector and a matrix of 5 document vectors and returns the index of the top-2 most similar documents.",
        hint: "Cosine similarity = `np.dot(a, b) / (np.linalg.norm(a) * np.linalg.norm(b))`.",
        solution:
          "Writing vector similarity in 5 lines of NumPy demystifies vector databases forever—FAISS/pgvector are simply fast, indexed versions of this exact math!"
      },
      {
        title: "Exercise 3: Synthetic Golden Eval Dataset",
        mode: "ai",
        prompt:
          "You can use AI to help generate 15 realistic Q&A test pairs from a 5-page OS/DBMS note—then manually verify every single pair to make sure the answers truly exist in the text and add 5 'unanswerable' trap questions yourself.",
        hint: "Ask AI to output JSON `[{'question': ..., 'expected_page': ..., 'key_fact': ...}]`.",
        solution:
          "AI is great at drafting test cases, while YOU design the tricky edge/refusal traps and verify ground truth."
      }
    ]
  },
  checklist: [
    { id: "p2-1", text: "Watched 3Blue1Brown Linear Algebra & Neural Networks visual playlists" },
    { id: "p2-2", text: "Completed Pandas data cleaning + train/test split without data leakage" },
    { id: "p2-3", text: "Trained & evaluated a Classical ML model using Precision, Recall & F1" },
    { id: "p2-4", text: "Understood Embeddings, Cosine Similarity, Chunking & RAG architecture" },
    { id: "p2-5", text: "Built Evaluated Multi-Doc Study Copilot with benchmark metrics & Docker" },
    { id: "p2-6", text: "Pushed Phase 2 Project to GitHub with eval table & posted on LinkedIn" },
    { id: "p2-7", text: "Completed all Phase 2 Practice Lab quizzes and exercises" }
  ]
};
