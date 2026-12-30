import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import puppeteer from 'puppeteer';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.join(__dirname, '..');

const OUTPUT_PATH = path.join(ROOT, 'public', 'og', 'blog', 'where-hybrid-search-lost.jpg');
const LOGO_PATH = path.join(ROOT, 'public', 'logo_horizontal.png');

const logoBase64 = fs.readFileSync(LOGO_PATH).toString('base64');
const logoDataUri = `data:image/png;base64,${logoBase64}`;

const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@600;700;800&family=Inter:wght@300;400;500;600&family=Geist+Mono:wght@400;500;600&display=swap');

    * { margin: 0; padding: 0; box-sizing: border-box; }

    body {
      width: 1200px;
      height: 630px;
      overflow: hidden;
      background: #030303;
      font-family: 'Inter', sans-serif;
      padding: 30px;
    }

    .frame {
      width: 1140px;
      height: 570px;
      border: 1px solid rgba(255, 255, 255, 0.06);
      border-radius: 28px;
      background: #050506;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      padding: 46px 68px 42px;
      position: relative;
      overflow: hidden;
      box-shadow: inset 0 0 80px rgba(0, 0, 0, 0.85);
    }

    /* Ambient mesh glows matching maadan.dev brand system */
    .glow-cyan {
      position: absolute;
      bottom: -160px;
      left: -100px;
      width: 520px;
      height: 520px;
      background: radial-gradient(circle, rgba(6, 182, 212, 0.08) 0%, transparent 70%);
      border-radius: 50%;
      z-index: 0;
      pointer-events: none;
    }

    .glow-indigo {
      position: absolute;
      top: -150px;
      right: -80px;
      width: 600px;
      height: 600px;
      background: radial-gradient(circle, rgba(99, 102, 241, 0.09) 0%, transparent 70%);
      border-radius: 50%;
      z-index: 0;
      pointer-events: none;
    }

    /* Subtle grid pattern */
    .frame::before {
      content: '';
      position: absolute;
      inset: 0;
      background-image:
        linear-gradient(rgba(255, 255, 255, 0.016) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255, 255, 255, 0.016) 1px, transparent 1px);
      background-size: 48px 48px;
      z-index: 0;
      pointer-events: none;
    }

    /* Top bar */
    .top-bar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      position: relative;
      z-index: 2;
    }

    .logo {
      height: 24px;
      width: auto;
      opacity: 0.85;
    }

    .series-badge {
      font-family: 'Geist Mono', monospace;
      font-size: 11px;
      letter-spacing: 2px;
      text-transform: uppercase;
      color: rgba(250, 250, 250, 0.45);
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: 999px;
      padding: 5px 14px;
      background: rgba(255, 255, 255, 0.02);
    }

    /* Middle split */
    .middle {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 52px;
      position: relative;
      z-index: 2;
    }

    .left {
      flex: 0 0 560px;
      display: flex;
      flex-direction: column;
    }

    .category {
      font-family: 'Geist Mono', monospace;
      font-size: 11px;
      text-transform: uppercase;
      letter-spacing: 5px;
      color: #60a5fa;
      margin-bottom: 16px;
      font-weight: 500;
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .category::before {
      content: '';
      width: 18px;
      height: 1px;
      background: #60a5fa;
      opacity: 0.8;
    }

    .title {
      font-family: 'Outfit', sans-serif;
      font-size: 66px;
      font-weight: 800;
      color: #ffffff;
      line-height: 1.0;
      letter-spacing: -2.4px;
      margin-bottom: 18px;
    }

    .title .accent {
      color: #60a5fa;
    }

    .subtitle {
      font-family: 'Inter', sans-serif;
      font-size: 20px;
      font-weight: 300;
      color: #a1a1aa;
      line-height: 1.48;
      max-width: 520px;
    }

    /* Right column: single minimalist sculptural metric card */
    .right {
      flex: 0 0 388px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .metric-card {
      position: relative;
      width: 100%;
      background: rgba(12, 13, 16, 0.88);
      border: 1px solid rgba(96, 165, 250, 0.16);
      border-radius: 22px;
      padding: 30px 32px 28px;
      box-shadow: 0 24px 60px rgba(0, 0, 0, 0.55);
    }

    .accent-dot {
      position: absolute;
      top: 30px;
      right: 32px;
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #60a5fa;
      box-shadow: 0 0 12px #60a5fa;
    }

    .eyebrow {
      font-family: 'Geist Mono', monospace;
      font-size: 10.5px;
      letter-spacing: 2.5px;
      text-transform: uppercase;
      color: rgba(250, 250, 250, 0.45);
      font-weight: 500;
    }

    .delta {
      font-family: 'Outfit', sans-serif;
      font-size: 50px;
      font-weight: 800;
      letter-spacing: -2px;
      line-height: 1;
      margin: 12px 0 26px;
      display: flex;
      align-items: baseline;
      gap: 12px;
    }

    .delta-from {
      color: #ffffff;
    }

    .delta-arrow {
      color: rgba(255, 255, 255, 0.22);
      font-weight: 400;
      font-size: 34px;
    }

    .delta-to {
      color: #60a5fa;
    }

    .bars {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .bar-meta {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      margin-bottom: 8px;
      font-family: 'Geist Mono', monospace;
      font-size: 12px;
    }

    .bar-label-primary {
      color: #fafafa;
      font-weight: 500;
    }

    .bar-val-primary {
      color: #60a5fa;
      font-weight: 600;
    }

    .bar-label-muted {
      color: #a1a1aa;
      font-weight: 400;
    }

    .bar-val-muted {
      color: #a1a1aa;
      font-weight: 500;
    }

    .track {
      width: 100%;
      height: 7px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.05);
      overflow: hidden;
    }

    .fill-blue {
      height: 100%;
      border-radius: 999px;
      background: #60a5fa;
      box-shadow: 0 0 12px rgba(96, 165, 250, 0.3);
    }

    .fill-zinc {
      height: 100%;
      border-radius: 999px;
      background: rgba(250, 250, 250, 0.24);
    }

    /* Footer */
    .footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-top: 1px solid rgba(255, 255, 255, 0.06);
      padding-top: 18px;
      position: relative;
      z-index: 2;
    }

    .footer-left {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .author {
      font-family: 'Inter', sans-serif;
      font-weight: 600;
      font-size: 13px;
      color: #fafafa;
      letter-spacing: 0.5px;
    }

    .dot {
      color: rgba(255, 255, 255, 0.2);
    }

    .role {
      font-family: 'Inter', sans-serif;
      font-weight: 400;
      font-size: 12px;
      color: #71717a;
    }

    .url {
      font-family: 'Geist Mono', monospace;
      font-size: 11px;
      color: rgba(250, 250, 250, 0.35);
      letter-spacing: 2px;
    }
  </style>
</head>
<body>
  <div class="frame">
    <div class="glow-cyan"></div>
    <div class="glow-indigo"></div>

    <div class="top-bar">
      <img class="logo" src="${logoDataUri}" alt="Maadan Dev" />
      <span class="series-badge">CPU RAG Benchmark</span>
    </div>

    <div class="middle">
      <div class="left">
        <div class="category">Engineering Deep Dive</div>
        <h1 class="title">Where Hybrid<br />Search <span class="accent">Lost.</span></h1>
        <p class="subtitle">
          Benchmarked Dense, BM25, 50/50 RRF &amp; Cross-Encoder re-ranking across 28 queries on CPU.
        </p>
      </div>

      <div class="right">
        <div class="metric-card">
          <div class="accent-dot"></div>
          <div class="eyebrow">Paraphrased &middot; MRR@5</div>
          <div class="delta">
            <span class="delta-from">0.950</span>
            <span class="delta-arrow">&rarr;</span>
            <span class="delta-to">0.675</span>
          </div>
          <div class="bars">
            <div>
              <div class="bar-meta">
                <span class="bar-label-primary">Dense</span>
                <span class="bar-val-primary">0.950</span>
              </div>
              <div class="track">
                <div class="fill-blue" style="width: 95%;"></div>
              </div>
            </div>
            <div>
              <div class="bar-meta">
                <span class="bar-label-muted">50/50 Hybrid (RRF)</span>
                <span class="bar-val-muted">0.675</span>
              </div>
              <div class="track">
                <div class="fill-zinc" style="width: 67.5%;"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="footer">
      <div class="footer-left">
        <span class="author">Yekeen Maadan</span>
        <span class="dot">&bull;</span>
        <span class="role">AI &amp; Backend Engineer</span>
      </div>
      <div class="url">maadan.dev/blog/where-hybrid-search-lost</div>
    </div>
  </div>
</body>
</html>`;

async function generate() {
  const launchOpts = { headless: true, args: ['--no-sandbox', '--disable-setuid-sandbox'] };
  const systemChrome = process.env.CHROME_PATH || '/usr/bin/google-chrome';
  if (fs.existsSync(systemChrome)) {
    launchOpts.executablePath = systemChrome;
  }

  const browser = await puppeteer.launch(launchOpts);
  const page = await browser.newPage();
  await page.setViewport({ width: 1200, height: 630, deviceScaleFactor: 1 });

  try {
    await page.setContent(html, { waitUntil: 'networkidle0', timeout: 15000 });
  } catch {
    await page.setContent(html, { waitUntil: 'load', timeout: 15000 });
  }
  const loadedFonts = await page.evaluate(async () => {
    await document.fonts.ready;
    return [...document.fonts]
      .filter((f) => f.status === 'loaded')
      .map((f) => `${f.family} (${f.weight})`);
  });
  console.log('Loaded fonts:', [...new Set(loadedFonts)].join(', '));
  await new Promise((r) => setTimeout(r, 300));

  fs.mkdirSync(path.dirname(OUTPUT_PATH), { recursive: true });
  await page.screenshot({
    path: OUTPUT_PATH,
    type: 'jpeg',
    quality: 94,
    clip: { x: 0, y: 0, width: 1200, height: 630 },
  });

  await browser.close();
  console.log('Generated bespoke OG image:', OUTPUT_PATH);
}

generate().catch((err) => {
  console.error(err);
  process.exit(1);
});
