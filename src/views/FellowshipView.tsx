"use client";

import Image from "next/image";
import Link from "next/link";
import {
  projects,
  projectUrl,
  REPO_URL,
  fellowshipIntro,
  independentNotice,
  companionLabs,
  recurringTheme,
  nowBuilding,
} from "../data/fellowship";

export function FellowshipView() {
  const visibleProjects = projects.filter((project) => !project.draft);

  return (
    <div className="min-h-screen pt-24 sm:pt-28 pb-20 bg-background">
      {/* ── Split Hero: Tall Mobile Height, Bottom-Left Corner Text & Fading Photo ── */}
      <section className="relative w-full border-b border-border/50 overflow-hidden min-h-[72vh] sm:min-h-[44vh] flex flex-col justify-end mb-12 sm:mb-16">
        {/* Right-anchored fading photo backdrop: tall on mobile with head in upper half */}
        <div className="absolute inset-0 sm:left-auto sm:right-0 sm:w-[50%] lg:w-[46%] h-full z-0 overflow-hidden pointer-events-none">
          <Image
            src="/images/fellowship-working.webp"
            alt="Yekeen Maadan working at the NVP Tech Room during the Learn2Earn AI Engineering Fellowship"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 750px"
            className="object-cover object-[center_12%] sm:object-[center_25%] opacity-55 sm:opacity-40 filter contrast-[112%]"
          />

          {/* Seamless multi-directional fade: top half clear photo, lower half fades into #050505 */}
          <div
            className="absolute inset-0"
            style={{
              background: `
                linear-gradient(
                  to right,
                  #050505 0%,
                  rgba(5, 5, 5, 0.98) 22%,
                  rgba(5, 5, 5, 0.65) 55%,
                  rgba(5, 5, 5, 0.25) 85%,
                  rgba(5, 5, 5, 0.65) 100%
                ),
                linear-gradient(
                  to bottom,
                  rgba(5, 5, 5, 0.4) 0%,
                  transparent 18%,
                  rgba(5, 5, 5, 0.5) 45%,
                  rgba(5, 5, 5, 0.95) 65%,
                  #050505 85%,
                  #050505 100%
                )
              `,
            }}
          />
        </div>

        {/* Hero Content Container — Tucked into Lower Bottom-Left Corner */}
        <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-24 sm:pt-36 pb-6 sm:pb-10 relative z-10 w-full flex flex-col justify-end">
          <div className="w-full max-w-[310px] sm:max-w-xl self-start text-left">
            {/* Kicker */}
            <div className="flex items-center gap-2.5 sm:gap-3 mb-2 sm:mb-3 flex-wrap">
              <span className="font-mono text-[11px] sm:text-xs uppercase tracking-widest text-accent flex items-center gap-1.5">
                <span>&gt;_</span> INDEPENDENT ENGINEERING LABS
              </span>
              <span className="h-px w-4 sm:w-6 bg-border/80 hidden sm:inline-block" />
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] sm:text-[11px] text-text-secondary/70 uppercase tracking-wider">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                SELF-DIRECTED
              </span>
            </div>

            {/* Title: Bebas Neue with Accent Series */}
            <h1 className="font-bebas text-3xl sm:text-5xl md:text-6xl tracking-tight text-text-primary leading-[0.95] uppercase mb-2.5 sm:mb-4">
              Independent Python &amp; AI Builds — <span className="text-accent">Project Series</span>
            </h1>

            {/* Introductory description */}
            <p className="font-sans text-xs sm:text-base text-text-secondary font-light max-w-[300px] sm:max-w-xl leading-relaxed mb-4 sm:mb-6">
              {fellowshipIntro}
            </p>

            {/* Metrics Bar & GitHub CTA — Compact corner arrangement */}
            <div className="flex flex-wrap items-center gap-2 sm:gap-3 pt-3 sm:pt-4 border-t border-border/50 max-w-[310px] sm:max-w-none">
              <div className="bg-surface/80 border border-border/80 px-2 py-0.5 sm:px-3 sm:py-1.5 rounded-lg flex items-center gap-1 sm:gap-2">
                <span className="font-bebas text-base sm:text-lg text-accent leading-none">
                  {String(visibleProjects.length).padStart(2, "0")}
                </span>
                <span className="font-mono text-[9px] sm:text-[10px] text-text-secondary uppercase tracking-wider">
                  Builds
                </span>
              </div>
              <div className="bg-surface/80 border border-border/80 px-2 py-0.5 sm:px-3 sm:py-1.5 rounded-lg flex items-center gap-1 sm:gap-2">
                <span className="font-bebas text-base sm:text-lg text-text-primary leading-none">01</span>
                <span className="font-mono text-[9px] sm:text-[10px] text-text-secondary uppercase tracking-wider">
                  Repo
                </span>
              </div>
              <div className="bg-surface/80 border border-border/80 px-2 py-0.5 sm:px-3 sm:py-1.5 rounded-lg flex items-center gap-1 sm:gap-2">
                <span className="font-bebas text-base sm:text-lg text-text-primary leading-none">
                  {String(visibleProjects.filter((p) => Boolean(p.live)).length).padStart(2, "0")}
                </span>
                <span className="font-mono text-[9px] sm:text-[10px] text-text-secondary uppercase tracking-wider">
                  Live
                </span>
              </div>

              <a
                href={REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1 sm:px-4 sm:py-2 rounded-full bg-surface-hover/80 hover:bg-accent/15 border border-border hover:border-accent/40 text-text-primary hover:text-accent font-mono text-[10px] sm:text-xs uppercase tracking-widest transition-all duration-300 ml-0 sm:ml-auto"
              >
                <span>&lt;/&gt;</span>
                <span>python-project-series</span>
                <span>↗</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Main Content: Clean, Minimal Editorial List ── */}
      <div className="max-w-3xl mx-auto px-5 md:px-8">
        {/* Independent Work Framing Callout */}
        <div className="mb-10 p-4 rounded-xl bg-surface/50 border border-border/70">
          <p className="font-mono text-xs text-text-secondary leading-relaxed m-0">
            {independentNotice}
          </p>
        </div>

        {/* Independent Companion Labs */}
        <section aria-labelledby="companion-labs" className="mb-12">
          <h2
            id="companion-labs"
            className="font-mono text-xs tracking-widest uppercase text-accent mb-4"
          >
            Independent Companion Repositories
          </h2>
          <div className="grid grid-cols-1 gap-4">
            {companionLabs.map((lab) => (
              <div
                key={lab.title}
                className="p-5 rounded-xl bg-surface/40 border border-border/70 flex flex-col gap-2.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-bebas text-2xl tracking-wide text-text-primary m-0 leading-none">
                    {lab.title}
                  </h3>
                  <span className="font-mono text-[10px] tracking-wider uppercase text-text-secondary/75 border border-border/70 rounded-full px-2.5 py-0.5 bg-background/60">
                    {lab.badge}
                  </span>
                </div>
                <p className="font-sans text-sm text-text-secondary leading-relaxed font-light m-0">
                  {lab.summary}
                </p>
                <div className="flex flex-wrap items-center gap-5 pt-1">
                  {lab.liveUrl && (
                    <a
                      href={lab.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-xs uppercase tracking-widest text-emerald-400 hover:text-white border-b border-emerald-400/40 hover:border-white pb-0.5 transition-colors inline-flex items-center gap-1.5"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      {lab.liveLabel || "Try Live"} ↗
                    </a>
                  )}
                  {lab.blogUrl && (
                    <Link
                      href={lab.blogUrl}
                      className="font-mono text-xs uppercase tracking-widest text-accent hover:text-white border-b border-accent/40 hover:border-white pb-0.5 transition-colors"
                    >
                      {lab.blogLabel || "Blog Write-up"} →
                    </Link>
                  )}
                  {lab.extraUrl && (
                    <a
                      href={lab.extraUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-xs uppercase tracking-widest text-text-primary/80 hover:text-accent border-b border-border hover:border-accent pb-0.5 transition-colors"
                    >
                      {lab.extraLabel || "Benchmark Report"} ↗
                    </a>
                  )}
                  <a
                    href={lab.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-xs uppercase tracking-widest text-accent hover:text-white border-b border-accent/40 hover:border-white pb-0.5 transition-colors"
                  >
                    View Repository ↗
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Project List */}
        <h2 className="font-mono text-xs tracking-widest uppercase text-text-secondary/70 mb-4">
          python-project-series (01 – 05)
        </h2>
        <ol className="list-none p-0 m-0" aria-label="Independent Python projects">
          {visibleProjects.map((project) => (
            <li
              key={project.slug}
              className="border-t border-border/50 py-8 sm:py-10"
            >
              {/* Number + Title + Badge */}
              <div className="flex items-baseline gap-3 sm:gap-4 mb-2 flex-wrap">
                <span className="font-mono text-xs tracking-widest text-accent uppercase shrink-0 font-medium">
                  {project.number}
                </span>

                <h2 className="font-bebas text-2xl sm:text-3xl tracking-wide text-text-primary m-0 leading-none">
                  {project.title}
                </h2>

                <span className="font-mono text-[11px] tracking-wider uppercase text-text-secondary/70 border border-border/70 rounded-full px-2.5 py-0.5 shrink-0 bg-surface/40">
                  {project.type}
                </span>
              </div>

              {/* Concept */}
              <p className="font-sans text-sm sm:text-base text-text-secondary leading-relaxed my-3 font-light">
                <span className="font-mono text-xs font-semibold text-text-primary/70 uppercase tracking-widest mr-2">
                  Concept:
                </span>
                {project.concept}
              </p>

              {/* What Broke */}
              <div className="my-4">
                <h3 className="font-mono text-xs tracking-widest uppercase text-text-secondary/60 mb-2 font-semibold">
                  What broke:
                </h3>
                <ul className="list-none p-0 mb-6 flex flex-col gap-1.5">
                  {project.broke.map((item, i) => (
                    <li
                      key={i}
                      className="font-mono text-xs sm:text-[13px] text-text-secondary/85 leading-snug pl-4 relative"
                    >
                      <span
                        className="absolute left-0 text-text-secondary/40 select-none"
                        aria-hidden="true"
                      >
                        –
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Links */}
              <div className="flex flex-wrap items-center gap-4 sm:gap-6">
                <a
                  href={projectUrl(project.slug)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs uppercase tracking-widest text-accent hover:text-white border-b border-accent/40 hover:border-white pb-0.5 transition-colors inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-xs"
                >
                  Read the writeup ↗
                </a>
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-xs uppercase tracking-widest text-emerald-400 hover:text-white border-b border-emerald-400/40 hover:border-white pb-0.5 transition-colors inline-flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-xs"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Try the live API ↗
                  </a>
                )}
              </div>
            </li>
          ))}
        </ol>

        {/* Recurring Theme — Clean, Simple Section */}
        <section
          aria-labelledby="recurring-theme"
          className="border-t border-border/50 pt-8 sm:pt-10 mt-2"
        >
          <h2
            id="recurring-theme"
            className="font-bebas text-xl sm:text-2xl tracking-wide text-text-primary/90 mb-3"
          >
            The recurring theme
          </h2>
          <p className="font-sans text-sm sm:text-base text-text-secondary leading-relaxed m-0 font-light">
            {recurringTheme}
          </p>
        </section>

        {/* Now Building */}
        <p className="font-mono text-xs sm:text-sm text-text-secondary/50 tracking-wider mt-8 sm:mt-12 mb-0">
          Now building — <span className="text-text-primary/80">{nowBuilding}</span>
        </p>
      </div>
    </div>
  );
}
