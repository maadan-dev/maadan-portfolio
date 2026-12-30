export interface ResumeProject {
  title: string;
  subtitle: string;
  role: string;
  link?: string;
  linkDisplay?: string;
  secondaryLink?: { label: string; href: string };
  extraLinks?: Array<{ label: string; href: string }>;
  github?: string;
  githubDisplay?: string;
  caseStudy?: string;
  tech: string[];
  category: string;
  tags: string[];
  bullets: string[];
}

export interface ResumeExperience {
  role: string;
  company: string;
  location?: string;
  duration: string;
  tags: string[];
  category: string;
  bullets: string[];
}

export interface ResumeEducation {
  degree: string;
  institution: string;
  duration: string;
  tags: string[];
  category: string;
  description: string;
}

export interface ResumeCertification {
  name: string;
  issuer: string;
  date: string;
  category: string;
}

export const RESUME_IDENTITY = {
  name: "Yekeen Maadan",
  role: "AI & Backend Engineer",
  headline: "AI & Backend Engineer | Python, LLM Systems & Mathematics",
  location: "Lagos, Nigeria",
  email: "maadan.dev@gmail.com",
  website: "https://www.maadan.dev",
  websiteDisplay: "maadan.dev",
  github: "https://github.com/maadan-dev",
  githubDisplay: "github.com/maadan-dev",
  linkedin: "https://www.linkedin.com/in/abdulyekeenmaadan",
  linkedinDisplay: "linkedin.com/in/abdulyekeenmaadan",
  twitter: "https://x.com/maadan_dev",
  lastUpdated: "December 2026",
};

export const RESUME_SUMMARY =
  "AI & Backend Engineer with a B.Sc. in Mathematics (FUNAAB), building Python backends, from-scratch ML fundamentals, and reliable LLM pipelines. Learn2Earn AI Engineering Fellow (Cohort 2, Ikeja, Lagos) with commercial shipping across Nigeria and Canada.";

export const RESUME_SKILLS = [
  {
    title: "Core Engineering",
    category: "backend",
    skills: ["Python", "NumPy", "FastAPI", "SQL / SQLite", "Pydantic", "Pytest", "REST APIs", "Git & GitHub Actions"],
  },
  {
    title: "AI & LLM Systems",
    category: "ai",
    skills: ["Hybrid RAG (FAISS, BM25, RRF, Reranking)", "Retrieval Evaluation (Recall@K, MRR)", "Tool-Calling Agents", "Structured Outputs", "Prompt Engineering", "Groq / Gemini APIs"],
  },
  {
    title: "Working Familiarity / Delivery",
    category: "delivery",
    skills: ["Go (net/http & testing)", "JavaScript / TypeScript", "React / Next.js", "Shopify Liquid & Admin GraphQL", "Supabase"],
  },
];

export const RESUME_PROJECTS: ResumeProject[] = [
  {
    title: "AI Engineering Lab",
    subtitle: "Independent Personal Project — 3 Completed Labs (38/38 Pytest in GitHub Actions CI) & Studio Workbench UI",
    role: "Creator · Independent Personal Project",
    link: "https://maadan-dev.github.io/ai-engineering-lab/",
    linkDisplay: "Studio Workbench",
    secondaryLink: {
      label: "Lab 03 Benchmark",
      href: "https://github.com/maadan-dev/ai-engineering-lab/blob/main/labs/03-hybrid-rag-eval/benchmark_report.md",
    },
    extraLinks: [
      {
        label: "Blog Write-up",
        href: "/blog/where-hybrid-search-lost",
      },
      {
        label: "Math Playground",
        href: "https://maadan-dev.github.io/ai-engineering-lab/playground.html",
      },
    ],
    github: "https://github.com/maadan-dev/ai-engineering-lab",
    githubDisplay: "github.com/maadan-dev/ai-engineering-lab",
    tech: ["Python", "NumPy", "FAISS", "BM25 / RRF", "Pydantic", "Pytest", "Groq API"],
    category: "ai backend",
    tags: ["python", "numpy", "pydantic", "pytest", "autograd", "llm-systems", "groq-api", "mathematics", "git-github-actions"],
    bullets: [
      "Lab 01 & Lab 02: Built pure-NumPy cosine similarity, numerically stable softmax/cross-entropy, scalar autograd engine, and XOR MLP, plus a pure-Python ReAct tool-calling agent (AST-sandboxed calculator, Pydantic schema validation, JSON tracing, live Groq API CLI).",
      "Lab 03 — Hybrid RAG & Retrieval Eval Harness: Built section-first overlap chunking (ingest.py), pure-Python RRF + 4-mode HybridRetriever (retriever.py), and slice-based Recall@5 / MRR@5 / latency evals (evaluate.py) benchmarking BAAI/bge-small-en-v1.5 ONNX + faiss-cpu, rank-bm25, RRF hybrid, and Xenova/ms-marco-MiniLM-L-6-v2 reranking across 16 docs (43 chunks) and 28 labeled queries (exact_code, semantic, multi_hop, unanswerable).",
      "Measured retrieval trade-offs: hybrid boosted exact_code Recall@5 from 0.875 → 1.000 (rescuing FIN-03 where dense scored 0.00) at 19.8 ms p50 while revealing 50/50 RRF lowered semantic MRR@5 (0.950 → 0.675); hybrid_rerank achieved 1.000 Recall@5 and 0.951 MRR@5 overall at 1,578.9 ms p50 (~80× CPU latency, showing why reranking needs a GPU or smaller candidate pool).",
      "Live Studio Workbench UI: 68-problem spaced-repetition DSA Gym, 30-question AI Interview Defense Arena, interactive Math Visual Playground, and zero-backend GitHub Gist auto-sync (38/38 offline pytest verified in GitHub Actions CI).",
    ],
  },
  {
    title: "Company Policy RAG",
    subtitle: "Source-Grounded FastAPI Q&A Service with Verbatim Citation Verification (93.3% Eval)",
    role: "Applied RAG & Evaluation · Technical Assessment Build",
    link: "https://github.com/maadan-dev/company-policy-rag",
    linkDisplay: "github.com/maadan-dev/company-policy-rag",
    github: "https://github.com/maadan-dev/company-policy-rag",
    githubDisplay: "github.com/maadan-dev/company-policy-rag",
    tech: ["Python", "FastAPI", "FastEmbed", "NumPy", "Pydantic", "Groq API"],
    category: "ai backend",
    tags: ["python", "fastapi", "numpy", "pydantic", "rag", "llm-systems", "groq-api", "rest-apis"],
    bullets: [
      "Engineered a source-grounded FastAPI RAG endpoint (POST /ask) with section-based Markdown chunking (10 policy documents -> 48 doc_id#section units) and local ONNX BAAI/bge-small-en-v1.5 asymmetric embeddings (FastEmbed).",
      "Ran a retrieval ablation from top_k = 5 to top_k = 8 to recover phrasing-mismatch and cross-document sections, reaching 100% section recall across all 12 answerable benchmark queries.",
      "Implemented two-layer refusal enforcement and post-generation verbatim quote verification (app/validation.py) with strict JSON schema generation (temperature = 0), achieving 14/15 (93.3%) fully correct in results.csv with 0 hallucinations and transparent HTTP 500 error handling.",
    ],
  },
  {
    title: "NextRole NG",
    subtitle: "Two-Stage Anti-Hallucination LLM Pipeline for Nigerian CV Optimization",
    role: "Backend & LLM Systems Engineer",
    link: "https://nextroleng.tech",
    linkDisplay: "nextroleng.tech",
    github: "https://github.com/maadan-dev/nextrole-ng",
    githubDisplay: "github.com/maadan-dev/nextrole-ng",
    caseStudy: "/projects/nextrole-ng",
    tech: ["Go", "Groq API", "SSE Streaming", "Supabase", "GitHub Actions", "React"],
    category: "ai backend delivery",
    tags: ["go", "groq-api", "gemini-api", "supabase", "react", "typescript", "git-github-actions"],
    bullets: [
      "Architected a deterministic two-stage Groq LLM pipeline (temperature 0.0, JSON mode) separating structured CVFacts extraction from role-constrained rewrites across 10 Nigerian hiring modules to prevent fabricated skills.",
      "Built a Go net/http backend with native PDF/DOCX text & hyperlink extraction, SSE streaming, 24-hour SHA-256 Supabase caching, and context-aware Groq retries (~15s analyses; tried by ~30 users).",
      "Expanded offline Go module test coverage to ~87% across handlers, extraction, pipeline parsing, and concurrency guards; fixed OOXML hyperlink recovery, PDF readability validation, and degraded cache poisoning.",
      "Configured Linux GitHub Actions CI enforcing gofmt, go vet, go test -race, and coverage reporting on every push and pull request.",
    ],
  },
  {
    title: "Invoice REST API & Python Project Series",
    subtitle: "Deployed FastAPI + SQLite Service & Independent Python Engineering Builds",
    role: "Backend Engineer · FastAPI",
    link: "https://invoice-api.maadan.dev/docs",
    linkDisplay: "invoice-api.maadan.dev/docs",
    github: "https://github.com/maadan-dev/python-project-series",
    githubDisplay: "github.com/maadan-dev/python-project-series",
    tech: ["Python", "FastAPI", "Pydantic", "SQLite", "ReportLab", "REST APIs"],
    category: "backend ai",
    tags: ["python", "fastapi", "pydantic", "sqlite", "rest-apis"],
    bullets: [
      "Built and deployed a FastAPI invoice REST API with Pydantic validation, relational SQLite (PRAGMA foreign_keys = ON, CHECK constraints), and on-demand in-memory ReportLab PDF streaming.",
      "Completed 5 progressive independent Python builds (CLI persistence, Groq study-planner agent, OOP ReportLab invoice engine, recursive-backtracking Sudoku GUI, FastAPI service) plus Python Dojo (80 algorithmic drills with test suites and a timed assessment arena).",
    ],
  },
];

export const RESUME_EXPERIENCE: ResumeExperience[] = [
  {
    role: "AI Engineering Fellow",
    company: "Talent Nation — Learn2Earn, Cohort 2",
    location: "Ikeja, Lagos",
    duration: "July 2026 – Present",
    tags: ["learn2earn", "python", "go", "groq-api", "pytest"],
    category: "ai backend",
    bullets: [
      "Selected from ~50,000 applicants for the 24-month fellowship after completing the 30-day peer-only Go/Unix systems Piscine (100% quest completion, 85% final checkpoint).",
      "Contributed test cases, README specifications, starter stubs, and pull-request reviews for weekly engineering drills; taught closures and decorators to peers and presented the team's Habit Tracker architecture.",
    ],
  },
  {
    role: "Freelance Software Developer",
    company: "Independent · Nigeria & Canada",
    duration: "2023 – Present",
    tags: ["python", "shopify", "nextjs", "react", "typescript", "javascript"],
    category: "delivery backend",
    bullets: [
      "TESO Fashion House (tesofashionhouse.com): Redesigned live Canadian boutique on Shopify Dawn 16.1.1 (custom Liquid editorial sections, PDP vertical thumbnail gallery, Quick View/Quick Add) and built automated Python + Shopify CLI Admin GraphQL pipelines to clean, group, and publish 120+ SKUs.",
      "Davidorlah Nigeria Limited (tools.maadan.dev/davidorlah, segunalabi.me): Built a client-side legal PDF generator (Deeds of Assignment & Farm Agreements) solving Naira (₦) glyph & ligature rendering bugs, plus the CEO's executive portfolio and domain setup.",
      "Delivered responsive production web projects for ATEKER Luxury Safaris (ensiisafaris.ca) and Jaytee Fayemi Foundation.",
    ],
  },
  {
    role: "Mathematics & Further Mathematics Teacher (NYSC)",
    company: "Royal Brook High School",
    duration: "January 2025 – December 2025",
    tags: ["mathematics"],
    category: "backend ai",
    bullets: [
      "Delivered Mathematics and Further Mathematics lessons and guided structured problem-solving sessions for senior secondary classes.",
    ],
  },
];

export const RESUME_EDUCATION: ResumeEducation[] = [
  {
    degree: "B.Sc. Mathematics",
    institution: "Federal University of Agriculture, Abeokuta (FUNAAB)",
    duration: "2019 – 2024",
    tags: ["mathematics", "numpy"],
    category: "ai backend",
    description:
      "Quantitative foundation in linear algebra, calculus, probability, and proof-driven problem decomposition applied directly to ML math and backend systems.",
  },
];

export const RESUME_CERTIFICATIONS: ResumeCertification[] = [
  {
    name: "AI Agents Course: Unit 1 — Fundamentals of Agents (100%)",
    issuer: "Hugging Face",
    date: "December 2026",
    category: "ai",
  },
  {
    name: "LLM Course: Unit 1 — Fundamentals of LLMs (100%)",
    issuer: "Hugging Face",
    date: "December 2026",
    category: "ai",
  },
  {
    name: "Python Developer Certification",
    issuer: "freeCodeCamp",
    date: "August 2026",
    category: "backend",
  },
  {
    name: "Responsive Web Design",
    issuer: "freeCodeCamp",
    date: "June 2022",
    category: "delivery",
  },
];
