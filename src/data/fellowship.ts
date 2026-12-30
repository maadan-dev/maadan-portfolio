export type Project = {
  number: string;
  slug: string; // folder name inside python-project-series
  title: string;
  type: string;
  concept: string; // what this project taught me
  broke: string[]; // what actually broke, one line each
  live?: string; // deployed URL, rendered as Try it live
  draft: boolean; // draft projects are not rendered
};

export type CompanionLab = {
  title: string;
  badge: string;
  summary: string;
  repoUrl: string;
  liveUrl?: string;
  liveLabel?: string;
  extraUrl?: string;
  extraLabel?: string;
  blogUrl?: string;
  blogLabel?: string;
};

export const REPO_URL = "https://github.com/maadan-dev/python-project-series";

export const projectUrl = (slug: string) => `${REPO_URL}/tree/HEAD/${slug}`;

export const fellowshipIntro =
  "An independent, self-directed five-project Python engineering series built outside official Learn2Earn coursework — progressing from CLI state management to a deployed FastAPI & SQLite REST API. Each build documents implementation details, real failure modes, and lessons learned.";

export const independentNotice =
  "Independent Work Note: python-project-series, python-dojo, and ai-engineering-lab are independent, self-directed open-source repositories conceived and built on my own time — separate from official Learn2Earn Fellowship coursework.";

export const companionLabs: CompanionLab[] = [
  {
    title: "AI Engineering Lab",
    badge: "Independent Personal Project · 38/38 Pytest in CI",
    summary:
      "3 completed hands-on labs verified by 38/38 offline pytest in GitHub Actions CI: Lab 01 (NumPy cosine similarity, stable softmax/cross-entropy, scalar autograd engine & XOR MLP), Lab 02 (pure-Python ReAct tool-calling agent with AST-sandboxed calculator, schema validation, JSON tracing & live Groq CLI), and Lab 03 (4-mode Hybrid RAG & slice-based Recall@5/MRR@5/latency eval harness across 16 docs / 43 chunks and 28 queries: hybrid lifted exact_code Recall@5 0.875 → 1.000 at 19.8 ms p50; hybrid_rerank hit 1.000 Recall@5 / 0.951 MRR@5 at 1,578.9 ms p50). Paired with a live Studio Workbench UI featuring a 68-problem DSA Gym, 30-question AI Interview Defense Arena, interactive Math Visual Playground, and zero-backend GitHub Gist auto-sync.",
    repoUrl: "https://github.com/maadan-dev/ai-engineering-lab",
    liveUrl: "https://maadan-dev.github.io/ai-engineering-lab/",
    liveLabel: "Open Studio Workbench",
    extraUrl: "https://github.com/maadan-dev/ai-engineering-lab/blob/main/labs/03-hybrid-rag-eval/benchmark_report.md",
    extraLabel: "Lab 03 Benchmark Report",
    blogUrl: "/blog/where-hybrid-search-lost",
    blogLabel: "Read Benchmark Essay",
  },
  {
    title: "Python Dojo",
    badge: "Independent Practice Repo",
    summary:
      "80 structured algorithmic drills across recursion, Big O complexity, hashing/hash maps, and decorators/closures with three difficulty tiers, test suites, complexity explanations, and a timed assessment arena.",
    repoUrl: "https://github.com/maadan-dev/python-dojo",
  },
];

export const recurringTheme =
  "Across these independent builds, the recurring engineering lessons were state ownership, strict type and schema boundaries, deterministic testing, and catching failure modes before runtime.";

export const nowBuilding = "AI Engineering Lab — Labs 04–06 (PyTorch & MLflow, BPE Tokenizer & Mini-GPT)";

export const projects: Project[] = [
  {
    number: "01",
    slug: "01-contact-book",
    title: "Contact Book",
    type: "CLI",
    concept:
      "Dictionaries, JSON persistence, separating validation from actions, ASSUMES / PROMISES / WILL NOT HANDLE",
    broke: [
      "Assigned load_contacts instead of calling it, which caused a TypeError.",
      "Used f.write() on a dict. It needed json.dump().",
      "contact.json vs contacts.json: no error, just a second file and persistence that looked broken.",
    ],
    draft: false,
  },
  {
    number: "02",
    slug: "02-study-planner",
    title: "Study Planner Agent",
    type: "AI agent (Groq)",
    concept:
      "Calling an LLM API from a CLI, persisting chat history, reading an SDK instead of assuming it",
    broke: [
      "Trailing commas turned strings into tuples, more than once.",
      "Carried Gemini SDK assumptions into Groq and called methods on the wrong objects.",
      "Missing commas between function parameters.",
    ],
    draft: false,
  },
  {
    number: "03",
    slug: "03-invoice-generator",
    title: "Invoice Generator",
    type: "CLI + PDF (ReportLab)",
    concept:
      "Classes that own their state, serializing objects to JSON, generating PDFs",
    broke: [
      "Generated the PDF before the item loop finished, so it had no items.",
      "Kept a separate items list instead of letting Invoice own its state.",
      "Used range(num_of_items + 1) on a string from input(): wrong type and an extra iteration.",
    ],
    draft: false,
  },
  {
    number: "04",
    slug: "04-sudoku-game",
    title: "Sudoku",
    type: "Desktop GUI (Flet)",
    concept:
      "Recursive backtracking, puzzle uniqueness by counting solutions, redrawing the UI from state",
    broke: [
      "Generator produced the same solved grid every game. Found in code review, not by testing.",
      "Cell removal could loop forever when no more cells could be removed safely.",
      "is_board_solved reported false conflicts by comparing each cell against itself.",
    ],
    draft: false,
  },
  {
    number: "05",
    slug: "05-invoice-api",
    title: "Invoice API",
    type: "REST API (FastAPI)",
    concept:
      "Route handlers, Pydantic schema validation, relational SQLite with foreign keys & CHECK constraints, on-demand PDF generation, and live cloud deployment",
    broke: [
      "SQLite ignored foreign keys until explicitly activating 'PRAGMA foreign_keys = ON'.",
      "Pydantic validation raised raw 422 errors until structured schemas matched incoming line items.",
      "In-memory PDF generation required explicit buffer rewinds before returning as a streaming response.",
    ],
    live: "https://invoice-api.maadan.dev/docs",
    draft: false,
  },
];
