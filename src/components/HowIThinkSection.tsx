import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Layers, RefreshCw } from 'lucide-react';
import { philosophyCaseStudy, philosophyStages } from '../data/philosophy';

export const HowIThinkSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [showCaseStudy, setShowCaseStudy] = useState(true);

  const activeStage = philosophyStages[activeIndex];

  const handlePrev = () =>
    setActiveIndex((prev) => (prev === 0 ? philosophyStages.length - 1 : prev - 1));
  const handleNext = () =>
    setActiveIndex((prev) => (prev === philosophyStages.length - 1 ? 0 : prev + 1));

  return (
    <section
      id="how-i-think"
      className="border-b border-slate-200/80 bg-navy-900 py-16 text-warm-50 dark:border-slate-800/80 dark:bg-navy-900/60 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-gold-400">
              02 · Problem-Solving Philosophy
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-warm-50 sm:text-4xl">
              How I Think &amp; Solve Problems
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-300">
              A 10-stage, self-correcting decision framework combining engineering decomposition,
              constructive self-criticism, human perspective, and practical technology integration.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700 bg-navy-800 text-slate-200 transition hover:border-gold-400 hover:text-gold-300"
              aria-label="Previous problem-solving stage"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <span className="min-w-[4.5rem] text-center font-mono text-xs text-slate-300">
              {activeStage.number} / 10
            </span>
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700 bg-navy-800 text-slate-200 transition hover:border-gold-400 hover:text-gold-300"
              aria-label="Next problem-solving stage"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Accessible Interactive Flow Diagram (2 rows of 5 connected stages) */}
        <div className="mt-10 rounded-2xl border border-slate-800 bg-navy-950/70 p-4 sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
            <span className="inline-flex items-center gap-1.5 font-mono">
              <RefreshCw className="h-3.5 w-3.5 text-gold-400" aria-hidden="true" />
              Select any stage to inspect the reasoning &amp; real-world application
            </span>
            <span className="font-mono text-gold-400/90">Stage 10 loops continuously back to Stage 01</span>
          </div>

          {/* Subtle SVG connecting path on desktop */}
          <svg
            viewBox="0 0 1000 32"
            className="mb-3 hidden h-6 w-full lg:block"
            aria-hidden="true"
          >
            <line x1="20" y1="16" x2="980" y2="16" stroke="#243047" strokeWidth="2" strokeDasharray="4 4" />
            <line
              x1="20"
              y1="16"
              x2={20 + (960 * activeIndex) / 9}
              y2="16"
              stroke="#C9A96E"
              strokeWidth="2.5"
            />
            {philosophyStages.map((st, i) => {
              const cx = 20 + (960 * i) / 9;
              const isCurrent = i === activeIndex;
              const isDone = i < activeIndex;
              return (
                <circle
                  key={st.number}
                  cx={cx}
                  cy="16"
                  r={isCurrent ? 7 : 4.5}
                  fill={isCurrent ? '#C9A96E' : isDone ? '#8F6D32' : '#1E293B'}
                  stroke={isCurrent ? '#FAF9F6' : '#475569'}
                  strokeWidth={isCurrent ? 2 : 1}
                />
              );
            })}
          </svg>

          <div
            className="grid grid-cols-2 gap-2 sm:grid-cols-5"
            role="tablist"
            aria-label="10 stages of problem solving"
          >
            {philosophyStages.map((stage, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={stage.number}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`stage-panel-${stage.number}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`group flex flex-col items-start rounded-xl border p-3 text-left transition ${
                    isActive
                      ? 'border-gold-400 bg-navy-800 shadow-lg shadow-gold-500/10'
                      : 'border-slate-800 bg-navy-900/70 hover:border-slate-600'
                  }`}
                >
                  <span
                    className={`font-mono text-[11px] font-semibold ${
                      isActive ? 'text-gold-400' : 'text-slate-400 group-hover:text-slate-200'
                    }`}
                  >
                    STAGE {stage.number}
                  </span>
                  <span className="mt-1 text-sm font-semibold text-warm-50">{stage.title}</span>
                  <span className="mt-0.5 text-[11px] text-slate-400">{stage.shortLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Stage Detail Panel */}
        <div
          id={`stage-panel-${activeStage.number}`}
          role="tabpanel"
          className="mt-6 grid gap-6 lg:grid-cols-12"
        >
          <div className="rounded-2xl border border-slate-800 bg-navy-950/80 p-6 sm:p-8 lg:col-span-7">
            <div className="flex items-center justify-between gap-4">
              <span className="inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-gold-400/10 px-3 py-1 font-mono text-xs font-medium text-gold-300">
                Stage {activeStage.number} of 10
              </span>
              <span className="font-mono text-xs text-slate-400">{activeStage.shortLabel}</span>
            </div>

            <h3 className="mt-4 font-display text-2xl font-semibold text-warm-50 sm:text-3xl">
              {activeStage.number} — {activeStage.title}
            </h3>

            <p className="mt-3 text-base font-medium text-gold-300/95">
              "{activeStage.coreQuestion}"
            </p>

            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              {activeStage.summary}
            </p>

            <ul className="mt-5 space-y-2.5">
              {activeStage.details.map((detail, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-slate-200">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>

            {activeStage.number === '06' && (
              <div className="mt-6 rounded-xl border border-slate-800 bg-navy-900/90 p-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-gold-400">
                  9 Evaluation Dimensions Compared
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {philosophyCaseStudy.criteriaEvaluated.map((c) => (
                    <span
                      key={c}
                      className="rounded-md border border-slate-700 bg-navy-800 px-2.5 py-1 text-xs text-slate-200"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Verified Real-World Case Study Panel */}
          <div className="flex flex-col justify-between rounded-2xl border border-gold-500/30 bg-gradient-to-b from-navy-800/90 to-navy-950/90 p-6 sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-gold-400">
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  {philosophyCaseStudy.badge}
                </span>
                <button
                  type="button"
                  onClick={() => setShowCaseStudy((prev) => !prev)}
                  className="text-xs font-medium text-slate-400 underline underline-offset-4 hover:text-slate-200"
                >
                  {showCaseStudy ? 'Hide Context' : 'Show Context'}
                </button>
              </div>

              <h4 className="mt-3 font-display text-xl font-semibold text-warm-50">
                {philosophyCaseStudy.title}
              </h4>

              {showCaseStudy && (
                <p className="mt-2 text-xs leading-relaxed text-slate-400">
                  {philosophyCaseStudy.context}
                </p>
              )}

              <div className="mt-5 rounded-xl border border-slate-700/80 bg-navy-950/80 p-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-gold-300">
                  How Stage {activeStage.number} ({activeStage.title}) Applied Here
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-200">
                  {activeStage.caseStudyApplication}
                </p>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-slate-800 pt-4 text-xs text-slate-400">
              <span>Want the complete 16-point breakdown?</span>
              <a
                href="#projects"
                className="font-semibold text-gold-400 transition hover:text-gold-300"
              >
                View Case Studies →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
