export function WhereHybridLostPost() {
  return (
    <>
      <p>
        Hybrid search is supposed to be the upgrade. On my test set, it made paraphrased questions worse. <code>MRR@5</code>, which measures how high the first right chunk ranks, fell from <strong>0.950</strong> with dense search alone to <strong>0.675</strong>.
      </p>
      <p>
        Yes, you read that right. Hybrid lost. But first, how did I get here?
      </p>

      <h2>How I got here</h2>
      <p>
        I’m an AI engineering fellow. I learned Python from July to December, and about three weeks ago I started on AI engineering. I set up an independent curriculum tracker called{' '}
        <a href="https://maadan-dev.github.io/ai-engineering-lab/" target="_blank" rel="noopener noreferrer">
          AI Engineering Lab
        </a>{' '}
        and I’ve been working through it day by day.
      </p>
      <p>
        I have a maths degree and spent 2025 teaching the subject, so I like to see the working.
      </p>
      <p>
        One of the labs was retrieval: 16 Markdown documents, 43 chunks and 28 questions. Some used exact codes like <code>FIN-03</code>, some were paraphrased, some needed two chunks and some had no answer at all. I ran them through dense search, BM25, hybrid (RRF) and hybrid with a cross-encoder re-ranker, all on a CPU.
      </p>
      <p>
        My first bug came early. With overlap set to zero, my chunks kept growing. In Python, <code>-0</code> is just <code>0</code>, so the slice meant to keep nothing kept the whole list.
      </p>

      {/* Visual Block 1: The -0 Python slice bug vs. fix */}
      <div className="my-8 rounded-xl bg-surface/60 border border-border/60 overflow-hidden">
        <div className="px-4 py-2.5 border-b border-border/60 bg-surface flex items-center justify-between gap-3">
          <span className="font-mono text-[11px] text-text-secondary">
            ingest.py · overlap_words = 0
          </span>
          <span className="font-mono text-[10px] uppercase tracking-widest text-accent">
            Slice Bug
          </span>
        </div>
        <pre className="p-4 sm:p-5 overflow-x-auto text-xs sm:text-[13px] font-mono leading-relaxed m-0 text-text-primary bg-background/60">
          <code>
            <span className="text-zinc-500">{'# Bug: when overlap_words = 0, -0 == 0, so curr[0:] keeps every word!'}</span>
            {'\n'}
            <span className="text-zinc-400 line-through decoration-zinc-600">{'- curr = curr[-overlap_words:]'}</span>
            {'\n'}
            <span className="text-zinc-500">{'# Fix: slice from (max_words - overlap_words) -> curr[120:] == []'}</span>
            {'\n'}
            <span className="text-[#60a5fa]">{'+ curr = curr[max_words - overlap_words:]'}</span>
          </code>
        </pre>
      </div>

      <h2>Where hybrid helped</h2>
      <p>
        Dense looked great overall, with 0.958 <code>Recall@5</code>. So I was surprised that on “What is <code>FIN-03</code>?” it missed completely: 0.00 <code>Recall@5</code> and 0.00 <code>MRR@5</code>. Dense found the right document and the wrong chunk. The one I needed wasn’t even in its top five. The 50/50 hybrid fixed that, with 1.00 <code>Recall@5</code> and 0.50 <code>MRR@5</code>, meaning the right chunk came in second.
      </p>

      <h2>Where it lost</h2>
      <p>
        The cost showed up on paraphrased questions. Ask “How do I get my food paid back on a work trip?” and BM25 starts pulling in leave policy. Because both lists had equal weight, semantic <code>MRR@5</code> fell from 0.950 to 0.675. That dragged overall <code>MRR@5</code> down from 0.917 with dense to 0.823 with hybrid.
      </p>

      {/* Visual Block 2: Semantic vs. Exact Code Comparison Strip */}
      <div className="my-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="rounded-xl bg-surface/60 border border-border/60 p-5 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[10px] uppercase tracking-widest text-text-secondary">
              Exact Code · “What is FIN-03?”
            </span>
            <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-accent/10 border border-accent/30 text-[#60a5fa] shrink-0">
              +Rescued
            </span>
          </div>
          <div className="flex flex-col gap-2.5 text-xs font-mono">
            <div>
              <div className="flex items-center justify-between text-text-secondary mb-1">
                <span>Dense Recall@5</span>
                <span className="text-text-secondary">0.00 <span className="text-text-secondary/60">(MRR 0.00)</span></span>
              </div>
              <div className="h-2 rounded-full bg-zinc-900 overflow-hidden">
                <div className="h-full bg-zinc-600 rounded-full" style={{ width: '0%' }} />
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between text-text-primary mb-1">
                <span>Hybrid (50/50 RRF)</span>
                <span className="text-[#60a5fa] font-medium">1.00 <span className="text-text-secondary">(MRR 0.50 · #2)</span></span>
              </div>
              <div className="h-2 rounded-full bg-zinc-900 overflow-hidden">
                <div className="h-full bg-accent rounded-full" style={{ width: '100%' }} />
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-xl bg-surface/60 border border-border/60 p-5 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[10px] uppercase tracking-widest text-text-secondary">
              Paraphrased · Semantic (n = 10)
            </span>
            <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-background/60 border border-border text-text-secondary shrink-0">
              ▼ -28.9%
            </span>
          </div>
          <div className="flex flex-col gap-2.5 text-xs font-mono">
            <div>
              <div className="flex items-center justify-between text-text-primary mb-1">
                <span>Dense MRR@5</span>
                <span className="text-[#60a5fa] font-medium">0.950</span>
              </div>
              <div className="h-2 rounded-full bg-zinc-900 overflow-hidden">
                <div className="h-full bg-accent rounded-full" style={{ width: '95%' }} />
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between text-text-secondary mb-1">
                <span>Hybrid (50/50 RRF)</span>
                <span className="text-text-secondary font-medium">0.675</span>
              </div>
              <div className="h-2 rounded-full bg-zinc-900 overflow-hidden">
                <div className="h-full bg-zinc-600 rounded-full" style={{ width: '67.5%' }} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Styled Dark-Mode Benchmark Table Card */}
      <div className="my-10 rounded-xl bg-surface/60 border border-border/60 overflow-hidden">
        <div className="px-4 sm:px-5 py-3 border-b border-border/60 bg-surface flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-widest text-accent">
            CPU Retrieval Benchmark
          </span>
          <span className="font-mono text-[10px] text-text-secondary/75">
            k = 5 · 43 chunks · 24 scored + 4 unanswerable queries
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse font-mono text-[11.5px] sm:text-sm">
            <thead>
              <tr className="border-b border-border/60 text-[9.5px] sm:text-[11px] uppercase tracking-normal sm:tracking-wider text-text-secondary/70 bg-background/40">
                <th className="py-2.5 sm:py-3.5 pl-3 pr-1.5 sm:px-5 font-medium">Mode</th>
                <th className="py-2.5 sm:py-3.5 px-1.5 sm:px-5 font-medium text-right">Recall@5</th>
                <th className="py-2.5 sm:py-3.5 px-1.5 sm:px-5 font-medium text-right">MRR@5</th>
                <th className="py-2.5 sm:py-3.5 pl-1.5 pr-3 sm:px-5 font-medium text-right whitespace-nowrap">
                  <span className="sm:hidden">p50</span>
                  <span className="hidden sm:inline">Median latency</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/40">
              <tr className="hover:bg-white/[0.02] transition-colors">
                <td className="py-2.5 sm:py-3.5 pl-3 pr-1.5 sm:px-5 text-text-primary font-medium">Dense</td>
                <td className="py-2.5 sm:py-3.5 px-1.5 sm:px-5 text-right text-text-secondary">0.958</td>
                <td className="py-2.5 sm:py-3.5 px-1.5 sm:px-5 text-right text-[#60a5fa] font-semibold">0.917</td>
                <td className="py-2.5 sm:py-3.5 pl-1.5 pr-3 sm:px-5 text-right text-text-secondary whitespace-nowrap">18.0 ms</td>
              </tr>
              <tr className="hover:bg-white/[0.02] transition-colors">
                <td className="py-2.5 sm:py-3.5 pl-3 pr-1.5 sm:px-5 text-text-primary font-medium">BM25</td>
                <td className="py-2.5 sm:py-3.5 px-1.5 sm:px-5 text-right text-text-secondary">0.750</td>
                <td className="py-2.5 sm:py-3.5 px-1.5 sm:px-5 text-right text-text-secondary">0.740</td>
                <td className="py-2.5 sm:py-3.5 pl-1.5 pr-3 sm:px-5 text-right text-text-primary font-semibold whitespace-nowrap">0.7 ms</td>
              </tr>
              <tr className="bg-accent/[0.04] hover:bg-accent/[0.07] transition-colors">
                <td className="py-2.5 sm:py-3.5 pl-3 pr-1.5 sm:px-5 text-text-primary font-medium">Hybrid</td>
                <td className="py-2.5 sm:py-3.5 px-1.5 sm:px-5 text-right text-[#60a5fa] font-semibold">0.979</td>
                <td className="py-2.5 sm:py-3.5 px-1.5 sm:px-5 text-right text-text-primary font-semibold">0.823</td>
                <td className="py-2.5 sm:py-3.5 pl-1.5 pr-3 sm:px-5 text-right text-text-primary whitespace-nowrap">19.8 ms</td>
              </tr>
              <tr className="hover:bg-white/[0.02] transition-colors">
                <td className="py-2.5 sm:py-3.5 pl-3 pr-1.5 sm:px-5 text-text-primary font-medium whitespace-nowrap">Hybrid + re-rank</td>
                <td className="py-2.5 sm:py-3.5 px-1.5 sm:px-5 text-right text-text-primary font-semibold">1.000</td>
                <td className="py-2.5 sm:py-3.5 px-1.5 sm:px-5 text-right text-text-primary font-semibold">0.951</td>
                <td className="py-2.5 sm:py-3.5 pl-1.5 pr-3 sm:px-5 text-right whitespace-nowrap">
                  <span className="text-text-primary font-semibold">1,578.9 ms</span>
                  <span className="block sm:inline-block sm:ml-2 text-[9.5px] sm:text-[10px] text-text-secondary sm:px-1.5 sm:py-0.5 sm:rounded sm:bg-background/80 sm:border sm:border-border">
                    ~80× CPU
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <h2>What I’d ship</h2>
      <p>
        The best score wasn’t the one I’d ship. Hybrid with re-ranking reached 1.000 <code>Recall@5</code> and 0.951 <code>MRR@5</code>, but median latency jumped from 19.8 ms to 1,578.9 ms, about 80 times slower on CPU. My budget was 80 ms. It didn’t fix everything either. On a question about being throttled, it still put a deployment chunk first.
      </p>
      <p>
        So on CPU I’d ship plain hybrid. It finds more of the right chunks than dense, but ranks them worse. Next I’d try giving dense more weight than BM25. With a GPU, I’d test the two-stage setup again: hybrid picks 20 candidates and the re-ranker keeps the best 5. And if users rarely searched by code, I’d just use dense.
      </p>
      <p>
        This is 28 questions (24 scored, 4 unanswerable) over 43 chunks. On exact codes, the whole recall gain came from one question, so treat it as a lead to test, not a law.
      </p>
      <p>
        I went in assuming hybrid was better. It’s better at some things, and I only found out which by measuring.
      </p>

      {/* Footer Benchmark Report Card */}
      <div className="mt-12 p-5 sm:p-6 rounded-xl bg-surface border border-border/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="min-w-0">
          <span className="block font-mono text-[10px] uppercase tracking-widest text-accent mb-1.5">
            Source &amp; Reproducibility
          </span>
          <a
            href="https://github.com/maadan-dev/ai-engineering-lab/blob/main/labs/03-hybrid-rag-eval/benchmark_report.md"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-accent underline underline-offset-4 decoration-accent/40 hover:decoration-accent font-mono text-xs sm:text-[13px]"
          >
            View benchmark_report.md &amp; full code ↗
          </a>
        </div>
        <a
          href="https://maadan-dev.github.io/ai-engineering-lab/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-background border border-border hover:border-accent/50 text-text-primary hover:text-accent font-mono text-[11px] uppercase tracking-wider whitespace-nowrap shrink-0 transition-colors"
          style={{ textDecoration: 'none' }}
        >
          Studio Workbench ↗
        </a>
      </div>
    </>
  );
}
