"use client";

import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Code2, Cpu, GitBranch, Layers, ShieldCheck, Terminal } from "lucide-react";
import { nextRoleCaseStudy } from "@/data/case-studies/nextrole-ng";

export function NextRoleCaseStudyView() {
  const cs = nextRoleCaseStudy;

  return (
    <main className="min-h-screen pt-28 sm:pt-32 pb-24 bg-background text-text-primary">
      <div className="max-w-4xl mx-auto px-5 sm:px-8">
        {/* Back link */}
        <Link
          href="/#case-studies"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-text-secondary hover:text-text-primary transition-colors mb-10 group"
        >
          <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
          Back to Selected Work
        </Link>

        {/* Hero Header */}
        <header className="pb-10 border-b border-border/60">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="font-mono text-[11px] uppercase tracking-widest text-accent">
              &gt;_ Engineering Case Study
            </span>
            <span className="h-px w-5 bg-border/80 hidden sm:inline-block" />
            <span className="font-mono text-[11px] uppercase tracking-wider text-text-secondary/70">
              {cs.status}
            </span>
          </div>

          <h1 className="font-bebas text-5xl sm:text-7xl md:text-8xl tracking-tight text-text-primary leading-[0.92] uppercase mb-4">
            {cs.title}
          </h1>

          <p className="font-sans text-base sm:text-lg text-text-secondary leading-relaxed font-light max-w-2xl mb-8">
            {cs.subtitle}
          </p>

          {/* Action Links */}
          <div className="flex flex-wrap items-center gap-3 mb-8">
            <a
              href={cs.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-text-primary text-background font-mono text-xs uppercase tracking-widest hover:opacity-90 transition-opacity"
            >
              <span>Live Product</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href={cs.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface border border-border hover:border-accent/50 text-text-primary hover:text-accent font-mono text-xs uppercase tracking-widest transition-colors"
            >
              <Code2 className="w-3.5 h-3.5" />
              <span>GitHub Repository</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Key Facts Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {cs.highlights.map((item) => (
              <div
                key={item.label}
                className="bg-surface/40 border border-border/70 rounded-xl px-4 py-3"
              >
                <div className="font-bebas text-2xl sm:text-3xl text-accent leading-none mb-1">
                  {item.value}
                </div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-text-secondary/75">
                  {item.label}
                </div>
              </div>
            ))}
          </div>

          {/* Tech Stack */}
          <div className="flex flex-wrap gap-2 mt-6">
            {cs.stack.map((tech) => (
              <span
                key={tech}
                className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-surface/50 border border-border/60 text-text-secondary"
              >
                {tech}
              </span>
            ))}
          </div>
        </header>

        {/* Body Sections */}
        <div className="flex flex-col gap-16 mt-14">
          {/* 1. Product Overview */}
          <section aria-labelledby="overview">
            <SectionHeading id="overview" index="01" title="Product Overview" />
            <div className="space-y-4 text-sm sm:text-base text-text-secondary leading-relaxed font-light">
              <p>
                NextRole NG is an AI-powered CV analysis and optimization platform built for the
                Nigerian job market. Many graduates and early-career applicants send a single
                generic CV to very different roles — from graduate trainee programs and banking
                tracks to tech, admin, and commercial positions — while global CV tools rarely
                account for local hiring conventions such as NYSC positioning, HND/2:1 degree
                filters, or Nigerian professional bodies (ICAN, ACCA, NSE, CIPM).
              </p>
              <p>
                The product lets users upload a PDF or DOCX CV (or paste plain text), add a target
                job description and role category, and receive structured feedback: an ATS
                readability check, keyword matching, risk flags, a tailored summary, and rewritten
                Action-Project-Result (APR) bullet points with an inline editor and downloadable
                ATS-readable PDF.
              </p>
              <p>
                Approximately 30 people have tried the tool. Active product development is currently
                paused while I focus on the Learn2Earn AI Engineering Fellowship, though I have
                continued hardening the Go backend with automated tests and CI.
              </p>
            </div>
          </section>

          {/* 2. Architecture */}
          <section aria-labelledby="architecture">
            <SectionHeading id="architecture" index="02" title="System Architecture" />
            <p className="text-sm sm:text-base text-text-secondary leading-relaxed font-light mb-6">
              The system separates a React 19 + TypeScript single-page application (deployed on
              Vercel) from a modular Go <code className="font-mono text-xs text-text-primary">net/http</code>{" "}
              backend (configured for Render), backed by Supabase for persistence and caching, and
              the Groq API for LLM inference.
            </p>

            {/* Visual Flow Diagram */}
            <div className="bg-surface/35 border border-border/80 rounded-2xl p-5 sm:p-6">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-accent mb-5">
                <Layers className="w-3.5 h-3.5" />
                <span>Request &amp; Two-Stage Pipeline Flow</span>
              </div>
              <ol className="grid grid-cols-1 md:grid-cols-2 gap-4 list-none p-0 m-0">
                {cs.architectureStages.map((stage) => (
                  <li
                    key={stage.step}
                    className="bg-background/70 border border-border/60 rounded-xl p-4 flex flex-col gap-1.5"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-[11px] text-accent font-semibold">
                        {stage.step}
                      </span>
                      <span className="font-display text-sm font-semibold text-text-primary">
                        {stage.label}
                      </span>
                    </div>
                    <p className="text-xs sm:text-[13px] text-text-secondary leading-relaxed font-light m-0">
                      {stage.detail}
                    </p>
                  </li>
                ))}
              </ol>
            </div>

            <p className="text-xs sm:text-sm text-text-secondary/80 leading-relaxed font-light mt-4">
              Backend responsibilities are split across focused Go files in{" "}
              <code className="font-mono text-xs text-text-primary">server/</code>:{" "}
              <code className="font-mono text-xs text-text-primary">main.go</code> (routing &amp;
              graceful shutdown),{" "}
              <code className="font-mono text-xs text-text-primary">process.go</code>{" "}
              (orchestration, rate limiting, caching, SSE),{" "}
              <code className="font-mono text-xs text-text-primary">analyzer.go</code> (two-stage
              pipeline),{" "}
              <code className="font-mono text-xs text-text-primary">groq.go</code> (API client &amp;
              retries),{" "}
              <code className="font-mono text-xs text-text-primary">extract.go</code> (PDF/DOCX
              parsing),{" "}
              <code className="font-mono text-xs text-text-primary">role_modules.go</code>,{" "}
              <code className="font-mono text-xs text-text-primary">results.go</code>,{" "}
              <code className="font-mono text-xs text-text-primary">share.go</code>,{" "}
              <code className="font-mono text-xs text-text-primary">usage.go</code>, and{" "}
              <code className="font-mono text-xs text-text-primary">admin.go</code>.
            </p>
          </section>

          {/* 3. AI Engineering */}
          <section aria-labelledby="ai-engineering">
            <SectionHeading id="ai-engineering" index="03" title="AI Engineering" />
            <div className="space-y-4 text-sm sm:text-base text-text-secondary leading-relaxed font-light">
              <p>
                Rather than asking an LLM to read a raw CV and rewrite it in a single pass, the
                backend runs a deterministic (<code className="font-mono text-xs text-text-primary">temperature: 0.0</code>)
                two-stage pipeline on Groq (<code className="font-mono text-xs text-text-primary">openai/gpt-oss-120b</code>{" "}
                by default, configurable via <code className="font-mono text-xs text-text-primary">GROQ_MODEL</code>),
                migrated from an earlier Gemini API integration.
              </p>
              <ul className="space-y-2.5 pl-0 list-none">
                {[
                  "Structured JSON responses: Both stages request JSON object output and defensively strip markdown fences, isolate JSON braces, and unwrap array responses before Go struct unmarshaling.",
                  "Hallucination constraints: Stage 1 isolates untrusted input inside <user_cv_content> and <user_jd_content> tags to mitigate prompt injection and extracts raw facts only. Stage 2 enforces role-boundary isolation (never blending tools or duties across concurrent roles), forbids fabricated metrics, and deduplicates missing vs. matched keywords to prevent contradictory prompt instructions.",
                  "Context reduction: Stage 2 receives the structured facts from Stage 1 plus the job description truncated to 150 words, reducing redundant prompt tokens since keyword signals were already extracted.",
                  "24-hour caching: Requests are hashed with SHA-256 over the extracted CV text, job description, and target role, then cached in Supabase for 24 hours. Degraded or incomplete responses are never served from cache.",
                ].map((point) => (
                  <li key={point} className="flex gap-3 text-sm text-text-secondary">
                    <Cpu className="w-4 h-4 text-accent shrink-0 mt-1" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              {/* 10 Role Modules */}
              <div className="bg-surface/35 border border-border/70 rounded-xl p-5 mt-6">
                <h3 className="font-mono text-xs uppercase tracking-widest text-text-primary mb-3">
                  10 Role-Specific Prompt Modules (server/role_modules.go)
                </h3>
                <div className="flex flex-wrap gap-2">
                  {cs.roleCategories.map((cat) => (
                    <span
                      key={cat}
                      className="font-mono text-[11px] px-2.5 py-1 rounded-lg bg-background/80 border border-border/60 text-text-secondary"
                    >
                      {cat}
                    </span>
                  ))}
                </div>
                <p className="text-xs text-text-secondary/75 mt-3 mb-0">
                  Each module encodes target summary formulas, Nigerian corporate eligibility checks
                  (e.g., 2:1 / HND Upper Credit rules, NYSC framing), and domain-relevant keywords,
                  falling back to a general professional module when no specific category is chosen.
                </p>
              </div>
            </div>
          </section>

          {/* 4. Backend Engineering */}
          <section aria-labelledby="backend-engineering">
            <SectionHeading id="backend-engineering" index="04" title="Backend Engineering" />
            <div className="space-y-4 text-sm sm:text-base text-text-secondary leading-relaxed font-light mb-6">
              <p>
                The backend is written with Go&apos;s standard{" "}
                <code className="font-mono text-xs text-text-primary">net/http</code> package with
                minimal external dependencies. Uploaded CVs are parsed in memory (5 MB upload cap):
                PDFs are extracted via{" "}
                <code className="font-mono text-xs text-text-primary">dslipak/pdf</code>, and DOCX
                files are unpacked directly with{" "}
                <code className="font-mono text-xs text-text-primary">archive/zip</code> and XML
                stripping — including parsing{" "}
                <code className="font-mono text-xs text-text-primary">word/_rels/document.xml.rels</code>{" "}
                to recover embedded LinkedIn and GitHub hyperlinks. A readability check rejects
                scanned or low-alphanumeric files before making any LLM call.
              </p>
              <p>
                For responsiveness and stability,{" "}
                <code className="font-mono text-xs text-text-primary">/process</code> streams
                Server-Sent Events (<code className="font-mono text-xs text-text-primary">phase1_complete</code>,{" "}
                <code className="font-mono text-xs text-text-primary">phase2_complete</code>,{" "}
                <code className="font-mono text-xs text-text-primary">done</code>) with 15-second
                keep-alive heartbeats, bounds concurrent executions via a 20-slot channel semaphore,
                enforces IP and per-user usage limits via Supabase, and supports permanent saved
                results with optional transactional email delivery through Resend.
              </p>
            </div>

            {/* Endpoints Table */}
            <div className="overflow-x-auto bg-surface/30 border border-border/70 rounded-xl">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-border/70 font-mono text-[10px] uppercase tracking-widest text-text-secondary/70">
                    <th className="py-3 px-4">Method</th>
                    <th className="py-3 px-4">Endpoint</th>
                    <th className="py-3 px-4">Responsibility</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/40 text-xs sm:text-sm">
                  {cs.endpoints.map((ep) => (
                    <tr key={ep.path}>
                      <td className="py-3 px-4 font-mono text-accent whitespace-nowrap">
                        {ep.method}
                      </td>
                      <td className="py-3 px-4 font-mono text-text-primary whitespace-nowrap">
                        {ep.path}
                      </td>
                      <td className="py-3 px-4 text-text-secondary font-light">{ep.purpose}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 5. Engineering Reliability */}
          <section aria-labelledby="reliability">
            <SectionHeading id="reliability" index="05" title="Engineering Reliability & Testing" />
            <div className="space-y-4 text-sm sm:text-base text-text-secondary leading-relaxed font-light">
              <p>
                To make backend changes safe without spending live API credits or hitting Supabase
                during test runs, the Go server has an offline automated test suite built purely
                with Go&apos;s standard{" "}
                <code className="font-mono text-xs text-text-primary">testing</code> and{" "}
                <code className="font-mono text-xs text-text-primary">net/http/httptest</code>{" "}
                packages across 10 test files (<code className="font-mono text-xs text-text-primary">admin_test.go</code>,{" "}
                <code className="font-mono text-xs text-text-primary">analyzer_test.go</code>,{" "}
                <code className="font-mono text-xs text-text-primary">analyzer_helpers_test.go</code>,{" "}
                <code className="font-mono text-xs text-text-primary">extract_test.go</code>,{" "}
                <code className="font-mono text-xs text-text-primary">groq_test.go</code>,{" "}
                <code className="font-mono text-xs text-text-primary">process_test.go</code>,{" "}
                <code className="font-mono text-xs text-text-primary">results_test.go</code>,{" "}
                <code className="font-mono text-xs text-text-primary">share_test.go</code>,{" "}
                <code className="font-mono text-xs text-text-primary">usage_test.go</code>, and{" "}
                <code className="font-mono text-xs text-text-primary">utils_test.go</code>).
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {[
                  {
                    title: "~87% Statement Coverage",
                    body: "Covers CV extraction, Groq retry/backoff handling, two-stage analysis parsing, SSE streaming, cache bypasses, usage/waitlist flows, saved results, OG image rendering, and admin auth.",
                  },
                  {
                    title: "Concurrency & Race Safety",
                    body: "Tests concurrent rate-limiting, admin login lockouts, and SSE heartbeat synchronization under Go's race detector.",
                  },
                  {
                    title: "Regression & Edge Cases",
                    body: "Verifies malformed JSON unwrapping, DOCX relationship link extraction, graceful Stage 2 degradation, and credit preservation when inference fails.",
                  },
                  {
                    title: "Honest Scope Boundaries",
                    body: "This suite validates deterministic backend contracts and error paths — it is not a formal offline LLM quality benchmark or production load test.",
                  },
                ].map((card) => (
                  <div
                    key={card.title}
                    className="bg-surface/35 border border-border/70 rounded-xl p-4"
                  >
                    <div className="flex items-center gap-2 mb-1.5">
                      <ShieldCheck className="w-4 h-4 text-accent shrink-0" />
                      <h3 className="font-display text-sm font-semibold text-text-primary m-0">
                        {card.title}
                      </h3>
                    </div>
                    <p className="text-xs sm:text-[13px] text-text-secondary leading-relaxed font-light m-0">
                      {card.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 6. CI/CD */}
          <section aria-labelledby="cicd">
            <SectionHeading id="cicd" index="06" title="CI/CD Pipeline" />
            <p className="text-sm sm:text-base text-text-secondary leading-relaxed font-light mb-5">
              A GitHub Actions workflow (
              <code className="font-mono text-xs text-text-primary">.github/workflows/go-ci.yml</code>
              ) runs on <code className="font-mono text-xs text-text-primary">ubuntu-latest</code>{" "}
              for every push and pull request, and has passed on the Linux runner.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
              {cs.ciSteps.map((step) => (
                <div
                  key={step.name}
                  className="bg-surface/30 border border-border/60 rounded-xl p-4 flex flex-col gap-1.5"
                >
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span className="font-display text-sm font-semibold text-text-primary">
                      {step.name}
                    </span>
                  </div>
                  <code className="font-mono text-[11px] text-accent break-all">
                    {step.command}
                  </code>
                  <p className="text-xs text-text-secondary/80 font-light m-0">{step.purpose}</p>
                </div>
              ))}
            </div>

            <div className="bg-zinc-950 border border-border/80 rounded-xl overflow-hidden">
              <div className="px-4 py-2 border-b border-border/70 flex items-center gap-2 font-mono text-[11px] text-text-secondary/70 bg-surface/40">
                <GitBranch className="w-3.5 h-3.5 text-accent" />
                <span>.github/workflows/go-ci.yml</span>
              </div>
              <pre className="p-4 overflow-x-auto text-xs font-mono text-zinc-300 leading-relaxed m-0">
                <code>{cs.ciSnippet}</code>
              </pre>
            </div>
          </section>

          {/* 7. Engineering Decisions & Challenges */}
          <section aria-labelledby="decisions">
            <SectionHeading id="decisions" index="07" title="Engineering Decisions & Challenges" />
            <div className="flex flex-col gap-5">
              {cs.decisions.map((item) => (
                <article
                  key={item.title}
                  className="bg-surface/35 border border-border/70 rounded-xl p-5 sm:p-6"
                >
                  <h3 className="font-display text-base sm:text-lg font-semibold text-text-primary mb-3">
                    {item.title}
                  </h3>
                  <dl className="grid grid-cols-1 gap-2.5 text-xs sm:text-sm m-0">
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-widest text-rose-400/90 inline mr-2">
                        Problem:
                      </dt>
                      <dd className="inline text-text-secondary font-light m-0">
                        {item.problem}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-widest text-emerald-400/90 inline mr-2">
                        Solution:
                      </dt>
                      <dd className="inline text-text-secondary font-light m-0">
                        {item.solution}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-widest text-accent inline mr-2">
                        Trade-off:
                      </dt>
                      <dd className="inline text-text-secondary font-light m-0">
                        {item.tradeoff}
                      </dd>
                    </div>
                  </dl>
                </article>
              ))}
            </div>
          </section>

          {/* 8. Development Process */}
          <section aria-labelledby="process">
            <SectionHeading id="process" index="08" title="My Development Process" />
            <div className="bg-surface/35 border border-border/70 rounded-2xl p-6 space-y-4 text-sm sm:text-base text-text-secondary leading-relaxed font-light">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-accent">
                <Terminal className="w-3.5 h-3.5" />
                <span>How This Was Built</span>
              </div>
              <p className="m-0">
                AI coding tools assisted with implementation across both the Go backend and the
                React/TypeScript frontend — I did not hand-write every line from scratch. My role
                centered on the engineering decisions that determine whether a system actually works
                in practice:
              </p>
              <ul className="space-y-2 pl-5 list-disc text-sm text-text-secondary m-0">
                <li>
                  Defining the system architecture — splitting the pipeline into two stages,
                  choosing SSE streaming, designing the 24-hour cache key, and structuring the
                  modular Go server.
                </li>
                <li>
                  Directing implementation step by step — specifying Nigerian HR rules for the 10
                  role modules, migration from Gemini to Groq, and saved-result persistence.
                </li>
                <li>
                  Reviewing generated changes critically — spotting issues like contradictory
                  matched/missing keywords, degraded cache poisoning, missing OOXML hyperlinks, and
                  SSE writer concurrency.
                </li>
                <li>
                  Testing and validating behavior end to end — running the offline Go test suite,
                  enforcing <code className="font-mono text-xs text-text-primary">-race</code>{" "}
                  checks in GitHub Actions, and verifying live user flows before shipping.
                </li>
              </ul>
            </div>
          </section>
        </div>

        {/* Footer CTA */}
        <footer className="mt-16 pt-10 border-t border-border/60 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={cs.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs uppercase tracking-widest text-accent hover:text-text-primary transition-colors inline-flex items-center gap-1.5"
            >
              <span>Visit nextroleng.tech</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <span className="text-border">·</span>
            <a
              href={cs.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs uppercase tracking-widest text-text-secondary hover:text-text-primary transition-colors inline-flex items-center gap-1.5"
            >
              <span>Source on GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <span className="text-border">·</span>
            <Link
              href={cs.relatedPostUrl}
              className="font-mono text-xs uppercase tracking-widest text-text-secondary hover:text-text-primary transition-colors"
            >
              Read Pipeline Write-up →
            </Link>
          </div>

          <Link
            href="/#case-studies"
            className="font-mono text-xs uppercase tracking-widest text-text-secondary hover:text-text-primary transition-colors"
          >
            ← Back to Work
          </Link>
        </footer>
      </div>
    </main>
  );
}

function SectionHeading({
  id,
  index,
  title,
}: {
  id: string;
  index: string;
  title: string;
}) {
  return (
    <div className="flex items-baseline gap-3 mb-5">
      <span className="font-mono text-xs tracking-widest text-accent uppercase">{index}</span>
      <h2
        id={id}
        className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-text-primary m-0"
      >
        {title}
      </h2>
    </div>
  );
}
