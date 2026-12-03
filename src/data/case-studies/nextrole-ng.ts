export interface ArchitectureStage {
  step: string;
  label: string;
  detail: string;
}

export interface EndpointItem {
  method: string;
  path: string;
  purpose: string;
}

export interface DecisionItem {
  title: string;
  problem: string;
  solution: string;
  tradeoff: string;
}

export interface CiStep {
  name: string;
  command: string;
  purpose: string;
}

export const nextRoleCaseStudy = {
  slug: "nextrole-ng",
  title: "NextRole NG",
  subtitle:
    "Engineering case study of an AI-powered CV analysis and optimization platform built for the Nigerian job market.",
  liveUrl: "https://nextroleng.tech",
  repoUrl: "https://github.com/maadan-dev/nextrole-ng",
  relatedPostUrl: "/blog/hallucination-architecture",
  status: "Paused during Learn2Earn Fellowship",
  reach: "~30 people tried the tool",
  stack: [
    "Go (net/http)",
    "React 19",
    "TypeScript",
    "Tailwind CSS",
    "Groq API",
    "Supabase",
    "GitHub Actions",
  ],
  highlights: [
    { label: "Users Tried", value: "~30" },
    { label: "Role Modules", value: "10" },
    { label: "Go Coverage", value: "~87%" },
    { label: "CI Runner", value: "Linux" },
  ],
  architectureStages: [
    {
      step: "01",
      label: "Client Input",
      detail:
        "React + TypeScript SPA (Vercel) uploads PDF/DOCX or pasted CV text with a job description and target role.",
    },
    {
      step: "02",
      label: "Go Ingestion & Guards",
      detail:
        "net/http server enforces CORS, IP rate limits, usage credits, a 20-slot concurrency semaphore, and 5 MB upload limits.",
    },
    {
      step: "03",
      label: "Native Extraction & Cache",
      detail:
        "Extracts text and embedded LinkedIn/GitHub URLs locally from PDF or DOCX, validates readability, and checks a 24-hour SHA-256 Supabase cache.",
    },
    {
      step: "04",
      label: "Stage 1 — Fact Extraction",
      detail:
        "Groq API (temperature 0.0, JSON mode) extracts structured CV facts, keywords, and ATS readability, then streams phase1_complete over SSE.",
    },
    {
      step: "05",
      label: "Stage 2 — Strategy & Rewrites",
      detail:
        "Injects the matching Nigerian role module plus a 150-word truncated JD to generate positioning strategy, risk flags, and APR bullet rewrites.",
    },
    {
      step: "06",
      label: "Output & Persistence",
      detail:
        "Streams phase2_complete to the dashboard for inline editing, ATS-readable PDF export, permanent saved links, and optional Resend email delivery.",
    },
  ] satisfies ArchitectureStage[],
  roleCategories: [
    "Sales & Business Development",
    "Technology & Engineering",
    "Admin & Operations",
    "Graduate Trainee",
    "Customer Service",
    "Marketing & Digital",
    "Finance & Accounting",
    "Human Resources",
    "Project Management",
    "Data Analysis & BI",
  ],
  endpoints: [
    {
      method: "POST",
      path: "/process",
      purpose:
        "Parses PDF/DOCX/text, checks rate limits & 24h cache, runs the two-stage Groq pipeline, and streams SSE events.",
    },
    {
      method: "GET / POST",
      path: "/usage",
      purpose:
        "Tracks per-browser-UUID usage credits and referral bonuses via Supabase.",
    },
    {
      method: "POST",
      path: "/save-results",
      purpose:
        "Persists analysis reports under a shareable token with per-user rate limiting and optional Resend email delivery.",
    },
    {
      method: "GET",
      path: "/saved-results",
      purpose: "Retrieves a previously saved analysis report by token.",
    },
    {
      method: "POST / GET",
      path: "/share · /v/ · /share-image",
      purpose:
        "Creates temporary share links and renders dynamic Open Graph score cards for social previews.",
    },
    {
      method: "POST / GET",
      path: "/admin/*",
      purpose:
        "Constant-time password login, 24h session tokens, login lockout, user credit grants, analytics, and live log inspection.",
    },
  ] satisfies EndpointItem[],
  ciSteps: [
    {
      name: "Formatting",
      command: "gofmt -l .",
      purpose: "Fails the build if any Go source file is unformatted.",
    },
    {
      name: "Unit & Handler Tests",
      command: "go test -count=1 ./...",
      purpose:
        "Runs the offline suite across 10 test files with test caching disabled.",
    },
    {
      name: "Race Detection",
      command: "CGO_ENABLED=1 go test -race -count=1 ./...",
      purpose:
        "Verifies mutex-protected rate limiters, SSE writes, and admin sessions under concurrent load.",
    },
    {
      name: "Static Analysis",
      command: "go vet ./...",
      purpose: "Catches suspicious Go constructs and formatting/API mismatches.",
    },
    {
      name: "Coverage Reporting",
      command: "go test -coverprofile=/tmp/coverage.out ./... && go tool cover -func=/tmp/coverage.out",
      purpose:
        "Reports function-level and total Go module statement coverage (~87%).",
    },
  ] satisfies CiStep[],
  decisions: [
    {
      title: "Two-stage LLM pipeline over single-shot rewriting",
      problem:
        "Single-prompt CV rewriting frequently blended duties across overlapping roles, invented metrics, or ignored Nigerian hiring conventions like NYSC and HND/2:1 filters.",
      solution:
        "Split inference into Stage 1 (strict JSON fact extraction with prompt-injection delimiters) and Stage 2 (role-specific strategy and APR rewrites constrained to extracted facts).",
      tradeoff:
        "Adds a second model round-trip, which is mitigated by streaming Stage 1 results immediately over SSE so users see extracted facts while Stage 2 runs.",
    },
    {
      title: "Migrating model inference from Gemini to Groq",
      problem:
        "Initial integration used the Gemini API, then later moved to Groq; when an earlier Groq model (Llama 3.3) was decommissioned, inference needed a clean swap without rewriting handlers.",
      solution:
        "Isolated inference behind a small Groq client (groq.go) configurable via GROQ_MODEL (defaulting to openai/gpt-oss-120b) with context-aware retry backoff and JSON-mode enforcement.",
      tradeoff:
        "Moving away from multimodal Gemini PDF ingestion meant relying on native Go PDF/DOCX text extraction, so scanned image-only PDFs now prompt users to paste plain text.",
    },
    {
      title: "Preventing degraded cache poisoning and unfair credit deductions",
      problem:
        "If Stage 2 failed or returned incomplete JSON, caching the degraded response would serve broken output for 24 hours and deduct a user's limited free credit.",
      solution:
        "Added cache-read and cache-write guards that bypass degraded or zero-score records and only persist complete analyses with valid match scores and bullet rewrites.",
      tradeoff:
        "Users hitting a degraded Stage 2 trigger a fresh run on retry instead of a fast cache hit, trading a small amount of extra inference cost for output reliability.",
    },
    {
      title: "Context reduction and keyword deduplication between stages",
      problem:
        "Passing the entire raw job description into Stage 2 inflated token usage, and overlapping matched/missing keywords gave Stage 2 contradictory instructions ('include this' and 'never write this').",
      solution:
        "Truncated the job description to 150 words in Stage 2 (since Stage 1 already extracted keyword signals) and deduplicated missing keywords against matched keywords before building the prompt.",
      tradeoff:
        "Very long job descriptions lose tail-end prose in Stage 2, relying on Stage 1's keyword extraction to surface critical requirements.",
    },
    {
      title: "Recovering hidden links from PDF and DOCX files",
      problem:
        "Standard plain-text extractors dropped clickable LinkedIn and GitHub hyperlinks embedded in PDF annotations and OOXML Word relationship files, causing false 'missing profile' risk flags.",
      solution:
        "Scanned raw PDF buffers for profile URLs and parsed word/_rels/document.xml.rels inside DOCX ZIP archives to recover referenced external hyperlinks.",
      tradeoff:
        "Adds custom ZIP/XML parsing code to maintain, covered by dedicated regression tests in extract_test.go.",
    },
    {
      title: "Mutex protection for SSE heartbeats and concurrent rate limiters",
      problem:
        "Long-running LLM requests needed 15-second SSE keep-alive heartbeats to avoid proxy timeouts, creating potential concurrent writes to http.ResponseWriter alongside handler events; in-memory rate limiters also risked race conditions.",
      solution:
        "Guarded SSE writes with sseWriteMu, protected login-attempt and save-results rate limiters with dedicated mutexes, and verified them under Go's -race detector.",
      tradeoff:
        "In-memory lockouts and save throttles are per-instance rather than globally distributed, which is sufficient for the current single-instance deployment.",
    },
  ] satisfies DecisionItem[],
  ciSnippet: `name: Go Backend CI
on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    defaults:
      run:
        working-directory: server
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-go@v7
        with:
          go-version-file: server/go.mod
      - run: test -z "$(gofmt -l .)"
      - run: go test -count=1 ./...
      - run: CGO_ENABLED=1 go test -race -count=1 ./...
      - run: go vet ./...
      - run: go test -coverprofile=/tmp/coverage.out ./... && go tool cover -func=/tmp/coverage.out`,
};
