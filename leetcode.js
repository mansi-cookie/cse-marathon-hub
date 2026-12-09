window.CSE_LEETCODE = {
  heroTag: "Daily Habit · 1 Question Every Day · 26 Weeks (~180 Questions)",
  title: "LeetCode & DSA Marathon Lab",
  subtitle:
    "Online Assessments (OAs) at almost every good product company and GCC still start with DSA. Doing 1 question daily with the 25-Minute Rule builds unstoppable problem-solving muscle without burning you out.",
  goldenRules: [
    {
      title: "1. Follow Patterns, Never Random Problems",
      body: "Do not click 'Random' on LeetCode. Solve by topic order (Arrays -> Two Pointers -> Sliding Window -> Stack -> Binary Search -> Linked List -> Trees -> Graphs -> DP) so your brain recognizes patterns."
    },
    {
      title: "2. The 25-Minute Rule (Crucial for Beginners)",
      body: "Try honestly on paper for 25–30 minutes. If stuck, watch/read the explanation (NeetCode or Striver), understand WHY the trick works, CLOSE the solution, and code it yourself from scratch."
    },
    {
      title: "3. Self-Code Only — Never Use AI for LeetCode",
      body: "In coding tests and interviews, you cannot ask ChatGPT to solve the DSA problem. Even if it takes 40 minutes on an Easy problem in Week 1, struggle through it—that struggle IS the brain training."
    },
    {
      title: "4. Sunday Re-Solve Rule",
      body: "Every Sunday, pick 2–3 problems you couldn't solve on your own during the week and re-solve them completely from scratch without peeking."
    }
  ],
  stages: [
    {
      id: "lc-s1",
      weeks: "Weeks 1–3",
      topic: "Language Basics, Big-O & Arrays / Hashing",
      why: "80% of beginner OA questions use HashMaps/Sets to turn O(N^2) brute force into O(N).",
      starterProblems: [
        "217. Contains Duplicate (Easy) — HashSet lookup",
        "242. Valid Anagram (Easy) — Frequency array / HashMap",
        "1. Two Sum (Easy) — Complement HashMap",
        "49. Group Anagrams (Medium) — Sorted/frequency key",
        "347. Top K Frequent Elements (Medium) — Bucket sort / Heap"
      ]
    },
    {
      id: "lc-s2",
      weeks: "Weeks 4–6",
      topic: "Two Pointers & Sliding Window",
      why: "Eliminates nested loops on sorted arrays, strings, and subarrays.",
      starterProblems: [
        "125. Valid Palindrome (Easy) — Left/right pointers",
        "121. Best Time to Buy & Sell Stock (Easy) — Track min price",
        "3. Longest Substring Without Repeating Characters (Medium)",
        "11. Container With Most Water (Medium)",
        "424. Longest Repeating Character Replacement (Medium)"
      ]
    },
    {
      id: "lc-s3",
      weeks: "Weeks 7–9",
      topic: "Stack & Binary Search",
      why: "Tests matching/monotonic patterns and O(log N) search on answers.",
      starterProblems: [
        "20. Valid Parentheses (Easy) — Classic Stack",
        "155. Min Stack (Medium) — Auxiliary tracking",
        "704. Binary Search (Easy) — Exact mid boundaries",
        "33. Search in Rotated Sorted Array (Medium)",
        "875. Koko Eating Bananas (Medium) — Binary search on answer"
      ]
    },
    {
      id: "lc-s4",
      weeks: "Weeks 10–12",
      topic: "Linked Lists & Recursion / Backtracking",
      why: "Builds pointer confidence (crucial for C++/Java/Systems) and recursive thinking.",
      starterProblems: [
        "206. Reverse Linked List (Easy) — Iterative + Recursive",
        "21. Merge Two Sorted Lists (Easy)",
        "141. Linked List Cycle (Easy) — Fast & Slow pointers",
        "78. Subsets (Medium) — Pick / Not-pick tree",
        "39. Combination Sum (Medium)"
      ]
    },
    {
      id: "lc-s5",
      weeks: "Weeks 13–17",
      topic: "Trees (DFS/BFS) & Heaps / Priority Queues",
      why: "Most common interview topic at product companies & GCCs.",
      starterProblems: [
        "226. Invert Binary Tree (Easy)",
        "104. Maximum Depth of Binary Tree (Easy)",
        "102. Binary Tree Level Order Traversal (Medium) — BFS Queue",
        "98. Validate Binary Search Tree (Medium)",
        "215. Kth Largest Element in an Array (Medium) — Min Heap"
      ]
    },
    {
      id: "lc-s6",
      weeks: "Weeks 18–22",
      topic: "Graphs (BFS, DFS, Topological Sort)",
      why: "Models networks, dependencies, maps, and social graphs.",
      starterProblems: [
        "200. Number of Islands (Medium) — Grid DFS/BFS",
        "994. Rotting Oranges (Medium) — Multi-source BFS",
        "207. Course Schedule (Medium) — Cycle detection / Kahn's",
        "133. Clone Graph (Medium)"
      ]
    },
    {
      id: "lc-s7",
      weeks: "Weeks 23–26",
      topic: "1D/2D Dynamic Programming & Greedy",
      why: "Turns exponential recursion into clean optimal solutions for top-tier interviews.",
      starterProblems: [
        "70. Climbing Stairs (Easy) — Fibonacci DP",
        "198. House Robber (Medium) — Choice DP",
        "322. Coin Change (Medium) — Unbounded Knapsack",
        "53. Maximum Subarray (Medium) — Kadane's Greedy/DP"
      ]
    }
  ],
  resources: [
    {
      title: "NeetCode Roadmap (Visual Pattern Tree)",
      channel: "NeetCode.io — Free interactive list + video explanations",
      url: "https://neetcode.io/roadmap"
    },
    {
      title: "Striver's A2Z DSA Sheet (Step-by-Step Deep Dive)",
      channel: "takeUforward — Best structured sheet for Indian CSE placements",
      url: "https://takeuforward.org/strivers-a2z-dsa-course/strivers-a2z-dsa-course-sheet-2/"
    }
  ]
};
