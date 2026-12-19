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
};

export const REPO_URL = "https://github.com/maadan-dev/python-project-series";

export const projectUrl = (slug: string) => `${REPO_URL}/tree/HEAD/${slug}`;

export const fellowshipIntro =
  "An independent, self-directed five-project Python engineering series built outside official Learn2Earn coursework — progressing from CLI state management to a deployed FastAPI & SQLite REST API. Each build documents implementation details, real failure modes, and lessons learned.";

export const independentNotice =
  "Independent Work Note: python-project-series, python-dojo, and ai-engineering-lab are independent, self-directed open-source repositories conceived and built on my own time — separate from official Learn2Earn Fellowship coursework.";

export const companionLabs: CompanionLab[] = [
  {
    title: "AI Engineering Lab & Math Playground",
    badge: "Independent Open-Source Lab · 30/30 Pytest",
    summary:
      "Lab 01 (20/20 pytest): pure NumPy/Python cosine similarity, stable softmax, Log-Sum-Exp, and scalar autograd DAG + XOR MLP with live in-browser Math Playground. Lab 02 (10/10 pytest): zero-framework pure-Python ReAct tool-calling agent with Pydantic schemas, AST-safe calculator blocking prompt-injection execution, JSON execution tracing, live Groq (openai/gpt-oss-120b) CLI run, and 8 offline HTTP/LLM drills (02b-http-api-drills) — paired with a 6-lab curriculum, 68-problem DSA gym, and private GitHub Gist auto-sync tracker.",
    repoUrl: "https://github.com/maadan-dev/ai-engineering-lab",
    liveUrl: "https://maadan-dev.github.io/ai-engineering-lab/playground.html",
    liveLabel: "Open Math Playground",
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

export const nowBuilding = "AI Engineering Lab — Labs 03–06 (Hybrid RAG & Evaluation Harness)";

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
