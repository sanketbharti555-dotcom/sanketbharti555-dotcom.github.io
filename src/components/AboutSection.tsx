import React from 'react';
import { Compass, Globe2 } from 'lucide-react';
import { personalProfile } from '../data/personal';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="border-b border-slate-200/80 py-16 dark:border-slate-800/80 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-gold-600 dark:text-gold-400">
            01 · About Me
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-navy-900 dark:text-warm-50 sm:text-4xl">
            Engineering discipline meets practical business execution.
          </h2>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <div className="space-y-5 text-base leading-relaxed text-slate-700 dark:text-slate-300 lg:col-span-7">
            {personalProfile.aboutNarrative.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}

            <div className="flex flex-wrap items-center gap-4 pt-3">
              <div className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 dark:border-slate-800 dark:bg-navy-900 dark:text-slate-300">
                <Globe2 className="h-4 w-4 text-gold-500" aria-hidden="true" />
                <span>
                  Languages:{' '}
                  {personalProfile.languages.map((l) => `${l.name} (${l.proficiency})`).join(' · ')}
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-4 lg:col-span-5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              <Compass className="h-4 w-4 text-gold-500" aria-hidden="true" />
              <span>Evidence-Backed Brand Pillars</span>
            </div>
            {personalProfile.brandPillars.map((pillar) => (
              <article
                key={pillar.title}
                className="rounded-xl border border-slate-200 bg-white p-5 transition hover:border-gold-500/50 dark:border-slate-800 dark:bg-navy-900"
              >
                <h3 className="text-base font-semibold text-navy-900 dark:text-warm-50">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {pillar.evidence}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
