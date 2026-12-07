export const links = [
  ["GitHub", "https://github.com/tusharsingh3199", "https://cdn.simpleicons.org/github/FFFFFF"],
  ["LinkedIn", "https://www.linkedin.com/in/tushar-singh-97526a379/", "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linkedin/linkedin-original.svg"],
  ["LeetCode", "https://leetcode.com/tusharsingh3199", "https://cdn.simpleicons.org/leetcode/FFFFFF"],
  ["Kaggle", "https://www.kaggle.com/tusharsingh3199", "https://cdn.simpleicons.org/kaggle/FFFFFF"],
  ["YouTube", "https://youtube.com/@tusharsingh3282", "https://cdn.simpleicons.org/youtube/FFFFFF"],
];
export const email = "tusharsingh1346@gmail.com";
export const phone = "+919315611886";
export const location = "Delhi, India";

export const stack = [
  {
    category: "Languages",
    items: [
      { name: "Python", icon: "python", mark: "Py" },
      { name: "C++", icon: "cplusplus", mark: "C++" },
      { name: "Java", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg", mark: "J" },
      { name: "JavaScript", icon: "javascript", mark: "JS" },
      { name: "TypeScript", icon: "typescript", mark: "TS" },
      { name: "SQL", mark: "SQL" },
    ],
  },
  {
    category: "AI & ML",
    items: [
      { name: "PyTorch", icon: "pytorch", mark: "PT" },
      { name: "TensorFlow", icon: "tensorflow", mark: "TF" },
      { name: "Scikit-learn", icon: "scikitlearn", mark: "SK" },
      { name: "LangChain", icon: "langchain", mark: "LC" },
      { name: "LangGraph", mark: "LG" },
      { name: "RAG", mark: "RAG" },
      { name: "LLM Agents", mark: "LLM" },
      { name: "NumPy", icon: "numpy", mark: "NP" },
      { name: "Pandas", icon: "pandas", mark: "PD" },
    ],
  },
  {
    category: "Web & Backend",
    items: [
      { name: "FastAPI", icon: "fastapi", mark: "FA" },
      { name: "React.js", icon: "react", mark: "R" },
      { name: "Node.js", icon: "nodedotjs", mark: "N" },
      { name: "Express.js", icon: "express", mark: "EX" },
      { name: "PostgreSQL", icon: "postgresql", mark: "PG" },
      { name: "MySQL", icon: "mysql", mark: "SQL" },
      { name: "MongoDB", icon: "mongodb", mark: "M" },
      { name: "Redis", icon: "redis", mark: "R" },
      { name: "HTML", icon: "html5", mark: "5" },
      { name: "CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg", mark: "3" },
    ],
  },
  {
    category: "Cloud & DevOps",
    items: [
      { name: "Git", icon: "git", mark: "G" },
      { name: "Linux", icon: "linux", mark: "L" },
      { name: "Bash", icon: "gnubash", mark: "$" },
      { name: "Docker", icon: "docker", mark: "D" },
      { name: "AWS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original.svg", mark: "AWS" },
      { name: "GitHub Actions (CI/CD)", icon: "githubactions", mark: "GH" },
      { name: "Nginx", icon: "nginx", mark: "N" },
      { name: "Kubernetes", icon: "kubernetes", mark: "K8s" },
      { name: "Prometheus", icon: "prometheus", mark: "P" },
      { name: "Grafana", icon: "grafana", mark: "G" },
    ],
  },
];

export const projects = [
  {
    id: "brain-tumor", title: "3D Brain Tumor Segmentation", when: "Jul to Aug 2026",
    repo: "https://github.com/tusharsingh3199/3D-Brain-Tumor-Segmentation",
    blurb: "A 3D segmentation pipeline for BraTS 2019 multi-modal MRI, benchmarking a 3D U-Net against Swin-UNETR with 128×128×128 patch training and sliding-window inference.",
    facts: ["Class-weighted Dice + cross-entropy; whole-tumor Dice of 0.85 for U-Net vs. 0.74 for Swin-UNETR", "Per-class Dice of 0.77 / 0.84 / 0.80 for necrotic core, edema and enhancing tumor", "FastAPI model selection with weights from Hugging Face Hub, plus a Streamlit UI for MRI uploads, overlays and mask downloads"],
    tags: ["Python", "TensorFlow", "3D U-Net", "Swin-UNETR", "FastAPI"],
  },
  {
    id: "rate-limiter", title: "Distributed Rate Limiter", when: "Dec 2026 to Jan 2027",
    repo: "https://github.com/tusharsingh3199/Distributed-Rate-Limiter",
    blurb: "An open-source distributed rate limiter for Python services. It checks per-user, per-IP and global limits together in one atomic Redis Lua script, with middleware, FastAPI integration and an optional authenticated HTTP service.",
    facts: ["Fixed Window, Sliding Window Counter and GCRA algorithms with all-or-nothing quota spending", "Verified under 200 simultaneous requests: exactly 50 pass at a limit of 50", "AWS load test at 1,000 req/s: 0% errors, 1.2 ms median and 21 ms p99 across three runs", "Fail-open/fail-closed policies, circuit breaker, trusted-proxy validation and Prometheus/Grafana observability"],
    tags: ["Python", "Redis", "Lua", "FastAPI", "AWS", "Docker", "Prometheus", "GitHub Actions"],
  },
  {
    id: "neural-flow", title: "Neural Flow Dynamics", when: "Nov 2026 to present",
    repo: "https://github.com/tusharsingh3199/Neural-Flow-Dynamics",
    blurb: "A weather forecasting and disaster decision-support platform organized into six versioned stages: acquire, validate, forecast, assess hazards, plan and approval, with full data provenance.",
    facts: ["Idempotent, source-independent ingestion with provenance-tracked manifests and Alembic migrations", "Feasibility checks for ERA5 and NOAA GFS access/licensing; ClimODE-inspired neural-ODE evaluation planned against GFS and ECMWF AIFS", "FastAPI, React/TypeScript, PostgreSQL and Redis in Docker Compose, checked with pytest, Ruff, mypy and ESLint"],
    tags: ["Python", "FastAPI", "PostGIS", "Docker Compose", "React", "TypeScript"],
  },
  {
    id: "agentic-game", title: "Agentic-GameAI", when: "Oct to Nov 2026",
    repo: "https://github.com/tusharsingh3199/Agentic-Game-AI",
    blurb: "A modular framework where LLM agents play five games of rising difficulty, from FrozenLake to a four-snake Arena. One shared core handles the retrying LLM client, JSONL step logs and the Pygame viewer.",
    facts: ["Sokoban planning with deadlock detection, retries from past failures and an optional BFS hint", "Real-time Breakout agent: pixel-to-state extraction, per-frame reflexes, a background LLM for strategy", "Snake Arena where LLM snakes face algorithmic opponents"],
    tags: ["Python", "LLM APIs", "Gymnasium", "ALE", "gym-sokoban", "Pygame"],
  },
];

export const jobs = [{
  org: "Fiverr", role: "Freelance Software Developer (Unreal Engine, C++)", where: "Remote",
  points: [
    "Completed 9 freelance gigs for 7 international clients, building gameplay mechanics, puzzle games and open-world environments for PC and mobile.",
    "Optimized 3 game projects: improved frame rate from 15 to 45 FPS, cut loading time from 50 to 20 seconds, and reduced memory use by 70%.",
    "Resolved runtime crashes, gameplay bugs and stability issues while managing requirements, implementation, testing and delivery; earned repeat orders and 4.1+ client ratings.",
  ],
}];

export const wins = [
  "Top 10 of 2,000+ teams at Fintechstico (NSUT)",
  "Top 50 of 2,700+ teams at Brainwave (GGSIPU)",
  "Top 50 of 1,500+ teams at AzinHack (GGSIPU)",
  "300+ LeetCode problems solved, contest rating 1400+",
  "i7 Lead at IoSC GGSIPU-EDC, leading a team that builds AI/ML and game projects",
];

export const skills = [
  ["AI & ML", "PyTorch, TensorFlow, Scikit-learn, LangChain, LangGraph, RAG and LLM Agents."],
  ["Web & Backend", "FastAPI, React.js, Node.js, Express.js, SQL and NoSQL databases."],
  ["Cloud & DevOps", "Docker, AWS, GitHub Actions, Nginx, Kubernetes, Prometheus and Grafana."],
];
