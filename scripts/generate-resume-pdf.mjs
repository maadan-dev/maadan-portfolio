import fs from 'fs';
import path from 'path';
import puppeteer from 'puppeteer';

const OUTPUT_PDF = path.join(process.cwd(), 'public', 'resume', 'Yekeen_Maadan_Resume.pdf');

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<title>Yekeen Maadan — AI &amp; Backend Engineer</title>
<style>
  @page {
    size: Letter;
    margin: 0.34in 0.42in 0.32in 0.42in;
  }

  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  body {
    font-family: 'Segoe UI', 'Helvetica Neue', Arial, sans-serif;
    color: #18181b;
    background: #ffffff;
    font-size: 8.85pt;
    line-height: 1.28;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }

  a {
    color: #1e40af;
    text-decoration: none;
  }

  code {
    font-family: 'Consolas', 'Courier New', monospace;
    font-size: 8.2pt;
    color: #0f172a;
  }

  /* Header */
  .header {
    margin-bottom: 7px;
    padding-bottom: 6px;
    border-bottom: 1.5px solid #18181b;
  }

  .name {
    font-size: 19pt;
    font-weight: 700;
    letter-spacing: -0.02em;
    color: #09090b;
    line-height: 1.05;
  }

  .headline {
    font-size: 9.8pt;
    font-weight: 600;
    color: #1d4ed8;
    margin-top: 2px;
  }

  .contact-row {
    font-size: 8.4pt;
    color: #3f3f46;
    margin-top: 3px;
  }

  .contact-row a {
    color: #27272a;
  }

  .sep {
    margin: 0 5px;
    color: #a1a1aa;
  }

  /* Sections */
  section {
    margin-top: 7.5px;
  }

  h2 {
    font-size: 8.9pt;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: #1e3a8a;
    border-bottom: 1px solid #d4d4d8;
    padding-bottom: 2px;
    margin-bottom: 4.5px;
  }

  .summary {
    color: #27272a;
  }

  /* Skills */
  .skills-grid {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .skill-row {
    font-size: 8.2pt;
    color: #27272a;
  }

  .skill-label {
    font-weight: 700;
    color: #09090b;
  }

  /* Entries */
  .entry {
    margin-bottom: 5.5px;
  }

  .entry:last-child {
    margin-bottom: 0;
  }

  .entry-head {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 8px;
  }

  .entry-title {
    font-size: 9.15pt;
    font-weight: 700;
    color: #09090b;
  }

  .entry-sub {
    font-size: 8.4pt;
    color: #52525b;
    font-style: italic;
  }

  .entry-meta {
    font-size: 8.2pt;
    color: #52525b;
    white-space: nowrap;
  }

  .entry-links {
    font-size: 8.1pt;
    color: #1e40af;
    white-space: nowrap;
  }

  ul {
    margin-top: 2px;
    padding-left: 14px;
  }

  li {
    margin-bottom: 1.8px;
    color: #27272a;
  }

  li:last-child {
    margin-bottom: 0;
  }

  li strong {
    color: #09090b;
    font-weight: 600;
  }

  .edu-cert-row {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 8px;
    margin-bottom: 2.5px;
  }

  .cert-list {
    margin-top: 2px;
    padding-left: 14px;
  }
</style>
</head>
<body>
  <header class="header">
    <div class="name">Yekeen Maadan</div>
    <div class="headline">AI &amp; Backend Engineer | Python, LLM Systems &amp; Mathematics</div>
    <div class="contact-row">
      Lagos, Nigeria
      <span class="sep">&middot;</span>
      <a href="mailto:maadan.dev@gmail.com">maadan.dev@gmail.com</a>
      <span class="sep">&middot;</span>
      <a href="https://www.maadan.dev">maadan.dev</a>
      <span class="sep">&middot;</span>
      <a href="https://github.com/maadan-dev">github.com/maadan-dev</a>
      <span class="sep">&middot;</span>
      <a href="https://www.linkedin.com/in/abdulyekeenmaadan">linkedin.com/in/abdulyekeenmaadan</a>
    </div>
  </header>

  <section>
    <h2>Summary</h2>
    <p class="summary">
      AI &amp; Backend Engineer with a B.Sc. in Mathematics (FUNAAB), building Python backends, from-scratch ML fundamentals, and reliable LLM pipelines. Learn2Earn AI Engineering Fellow (Cohort 2, Ikeja, Lagos) with commercial shipping across Nigeria and Canada.
    </p>
  </section>

  <section>
    <h2>Technical Skills</h2>
    <div class="skills-grid">
      <div class="skill-row"><span class="skill-label">Core Engineering:</span> Python, NumPy, FastAPI, SQL / SQLite, Pydantic, Pytest, REST APIs, Git &amp; GitHub Actions</div>
      <div class="skill-row"><span class="skill-label">AI &amp; LLM Systems:</span> Tool-Calling Agents, Structured Outputs, Embeddings &amp; Cosine Retrieval, RAG Architecture, Prompt Engineering, LLM Evaluation, Groq / Gemini APIs</div>
      <div class="skill-row"><span class="skill-label">Working Familiarity / Delivery:</span> Go (net/http &amp; testing), JavaScript / TypeScript, React / Next.js, Shopify Liquid &amp; Admin GraphQL, Supabase</div>
    </div>
  </section>

  <section>
    <h2>Projects</h2>

    <div class="entry">
      <div class="entry-head">
        <div>
          <span class="entry-title">AI Engineering Lab &amp; Math Playground</span>
          <span class="entry-sub"> — Open-Source AI Lab (30/30 Pytest)</span>
        </div>
        <div class="entry-links">
          <a href="https://maadan-dev.github.io/ai-engineering-lab/playground.html">Live Playground</a>
          <span class="sep">|</span>
          <a href="https://github.com/maadan-dev/ai-engineering-lab">github.com/maadan-dev/ai-engineering-lab</a>
        </div>
      </div>
      <ul>
        <li><strong>Lab 01 (20/20 pytest):</strong> Implemented cosine similarity, numerically stable softmax, Log-Sum-Exp cross-entropy, and a scalar autograd DAG + XOR MLP in pure NumPy/Python, paired with an interactive in-browser Math Playground.</li>
        <li><strong>Lab 02 (10/10 pytest):</strong> Built a zero-framework pure-Python ReAct tool-calling agent with Pydantic validation, an <code>ast</code>-whitelisted calculator blocking prompt-injection code execution, JSON tracing, 8 offline HTTP/LLM drills, and a verified live Groq (<code>openai/gpt-oss-120b</code>) CLI run.</li>
        <li>Engineered a 6-lab self-testing curriculum, 68-problem DSA spaced-repetition gym, and private GitHub Gist auto-sync tracker.</li>
      </ul>
    </div>

    <div class="entry">
      <div class="entry-head">
        <div>
          <span class="entry-title">NextRole NG</span>
          <span class="entry-sub"> — Anti-Hallucination LLM CV Platform</span>
        </div>
        <div class="entry-links">
          <a href="https://nextroleng.tech">nextroleng.tech</a>
          <span class="sep">|</span>
          <a href="https://github.com/maadan-dev/nextrole-ng">github.com/maadan-dev/nextrole-ng</a>
        </div>
      </div>
      <ul>
        <li>Architected a deterministic two-stage Groq LLM pipeline (<code>temperature: 0.0</code>, JSON mode) separating structured <code>CVFacts</code> extraction from role-constrained rewrites across 10 Nigerian hiring modules to eliminate fabricated skills.</li>
        <li>Built a Go <code>net/http</code> backend with native PDF/DOCX text &amp; hyperlink extraction, SSE streaming, 24-hour SHA-256 Supabase caching, and context-aware Groq retries (~15s analyses; tried by ~30 users).</li>
        <li>Expanded offline Go test coverage to <strong>~87%</strong> across handlers, extraction, pipeline parsing, and concurrency guards; fixed OOXML hyperlink recovery, PDF readability validation, and degraded cache poisoning.</li>
        <li>Configured Linux GitHub Actions CI enforcing <code>gofmt</code>, <code>go vet</code>, <code>go test -race</code>, and coverage reporting on every push and PR.</li>
      </ul>
    </div>

    <div class="entry">
      <div class="entry-head">
        <div>
          <span class="entry-title">Invoice REST API &amp; Python Series</span>
          <span class="entry-sub"> — FastAPI &amp; Python</span>
        </div>
        <div class="entry-links">
          <a href="https://invoice-api.maadan.dev/docs">invoice-api.maadan.dev/docs</a>
          <span class="sep">|</span>
          <a href="https://github.com/maadan-dev/python-project-series">github.com/maadan-dev/python-project-series</a>
        </div>
      </div>
      <ul>
        <li>Built and deployed a FastAPI invoice REST API with Pydantic validation, relational SQLite (<code>PRAGMA foreign_keys = ON</code>, <code>CHECK</code> constraints), and on-demand in-memory ReportLab PDF streaming.</li>
        <li>Completed 5 progressive independent Python builds (CLI persistence, Groq study-planner agent, OOP ReportLab engine, recursive-backtracking Sudoku GUI, FastAPI API) plus <strong>Python Dojo</strong> (80 algorithmic drills with tests and a timed arena).</li>
      </ul>
    </div>
  </section>

  <section>
    <h2>Experience</h2>

    <div class="entry">
      <div class="entry-head">
        <div>
          <span class="entry-title">AI Engineering Fellow</span>
          <span class="entry-sub"> — Talent Nation (Learn2Earn, Cohort 2) | Ikeja, Lagos</span>
        </div>
        <div class="entry-meta">July 2026 – Present</div>
      </div>
      <ul>
        <li>Selected from ~50,000 applicants for the 24-month fellowship after completing the 30-day peer-only Go/Unix Piscine (100% quest completion, 85% final checkpoint).</li>
        <li>Contributed test cases, README specs, starter stubs, and PR reviews for weekly drills; taught closures/decorators to peers and presented the team's Habit Tracker architecture.</li>
      </ul>
    </div>

    <div class="entry">
      <div class="entry-head">
        <div>
          <span class="entry-title">Freelance Software Developer</span>
          <span class="entry-sub"> — Independent | Nigeria &amp; Canada</span>
        </div>
        <div class="entry-meta">2023 – Present</div>
      </div>
      <ul>
        <li><strong>TESO Fashion House (<a href="https://tesofashionhouse.com">tesofashionhouse.com</a>):</strong> Redesigned live Canadian boutique on Shopify Dawn 16.1.1 (custom Liquid editorial sections, PDP vertical thumbnail gallery, Quick View/Add) and built automated Python + Shopify CLI Admin GraphQL pipelines to clean, group, and publish 120+ SKUs.</li>
        <li><strong>Davidorlah Nigeria Limited (<a href="https://tools.maadan.dev/davidorlah">tools.maadan.dev/davidorlah</a>, <a href="https://segunalabi.me">segunalabi.me</a>):</strong> Built a client-side legal PDF generator (Deeds of Assignment &amp; Farm Agreements) solving Naira (₦) glyph &amp; ligature bugs, plus the CEO's executive portfolio.</li>
        <li>Delivered responsive production websites for <strong>ATEKER Luxury Safaris</strong> (<a href="https://ensiisafaris.ca">ensiisafaris.ca</a>) and Jaytee Fayemi Foundation.</li>
      </ul>
    </div>

    <div class="entry">
      <div class="entry-head">
        <div>
          <span class="entry-title">Mathematics &amp; Further Mathematics Teacher (NYSC)</span>
          <span class="entry-sub"> — Royal Brook High School</span>
        </div>
        <div class="entry-meta">January 2025 – December 2025</div>
      </div>
      <ul>
        <li>Taught Mathematics and Further Mathematics and led structured problem-solving sessions for senior secondary classes.</li>
      </ul>
    </div>
  </section>

  <section>
    <h2>Education &amp; Certifications</h2>
    <div class="edu-cert-row">
      <div>
        <span class="entry-title">B.Sc. Mathematics</span>
        <span class="entry-sub"> — Federal University of Agriculture, Abeokuta (FUNAAB)</span>
      </div>
      <div class="entry-meta">2019 – 2024</div>
    </div>
    <ul class="cert-list">
      <li><strong>Hugging Face</strong> — AI Agents Unit 1: Fundamentals of Agents (100%) &amp; LLM Unit 1: Fundamentals of LLMs (100%) (Dec 2026)</li>
      <li><strong>freeCodeCamp</strong> — Python Developer Certification (August 2026) &middot; Responsive Web Design (June 2022)</li>
    </ul>
  </section>
</body>
</html>
`;

async function generate() {
  const browser = await puppeteer.launch({ headless: true });
  const page = await browser.newPage();
  await page.setContent(html, { waitUntil: 'load' });

  const heightPx = await page.evaluate(() => document.body.scrollHeight);
  console.log('Rendered HTML body scrollHeight (px):', heightPx);

  fs.mkdirSync(path.dirname(OUTPUT_PDF), { recursive: true });
  await page.pdf({
    path: OUTPUT_PDF,
    format: 'Letter',
    printBackground: true,
    preferCSSPageSize: true,
  });

  await browser.close();
  console.log('Generated PDF:', OUTPUT_PDF);
}

generate().catch((err) => {
  console.error(err);
  process.exit(1);
});
