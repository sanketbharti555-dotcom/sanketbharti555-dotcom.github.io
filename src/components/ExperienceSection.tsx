import React, { useState } from 'react';
import { Briefcase, ChevronDown, ChevronUp, MapPin, Wrench } from 'lucide-react';
import { experienceTimeline } from '../data/experience';

export const ExperienceSection: React.FC = () => {
  const [expandedIds, setExpandedIds] = useState<string[]>(['prime-classes-lead', 'prime-classes-ops']);

  const toggle = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section
      id="experience"
      className="border-b border-slate-200/80 bg-warm-100/60 py-16 dark:border-slate-800/80 dark:bg-navy-900/30 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-gold-600 dark:text-gold-400">
            04 · Professional Experience
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-navy-900 dark:text-warm-50 sm:text-4xl">
            Chronological career timeline &amp; verified contributions.
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            Expand any role to inspect responsibilities, challenges handled, methods, tools,
            verified outcomes, and real-world impact.
          </p>
        </div>

        <div className="relative mt-10 space-y-5 before:absolute before:bottom-4 before:left-5 before:top-4 before:hidden before:w-px before:bg-slate-300 dark:before:bg-slate-700 md:pl-12 md:before:block">
          {experienceTimeline.map((role) => {
            const isExpanded = expandedIds.includes(role.id);
            return (
              <article
                key={role.id}
                className="relative rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-gold-500/50 dark:border-slate-800 dark:bg-navy-900 sm:p-6"
              >
                <span
                  className="absolute -left-[3.35rem] top-7 hidden h-3 w-3 rounded-full border-2 border-gold-500 bg-warm-50 dark:bg-navy-950 md:block"
                  aria-hidden="true"
                />

                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-md bg-navy-900/5 px-2.5 py-0.5 font-mono text-xs font-medium text-navy-900 dark:bg-gold-400/10 dark:text-gold-300">
                        {role.period}
                      </span>
                      <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        {role.type}
                      </span>
                    </div>

                    <h3 className="mt-2 text-lg font-semibold text-navy-900 dark:text-warm-50 sm:text-xl">
                      {role.designation}
                    </h3>
                    <div className="mt-1 flex flex-wrap items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
                      <span className="inline-flex items-center gap-1.5 font-medium">
                        <Briefcase className="h-3.5 w-3.5 text-gold-500" aria-hidden="true" />
                        {role.organization}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                        {role.location}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggle(role.id)}
                    aria-expanded={isExpanded}
                    className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-gold-500 dark:border-slate-700 dark:text-slate-200"
                  >
                    <span>{isExpanded ? 'Hide Details' : 'Inspect Full Role'}</span>
                    {isExpanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                  </button>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {role.summary}
                </p>

                {isExpanded && (
                  <div className="mt-6 space-y-5 border-t border-slate-200 pt-5 dark:border-slate-800">
                    <div className="grid gap-5 md:grid-cols-2">
                      <div>
                        <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-gold-600 dark:text-gold-400">
                          Key Responsibilities
                        </h4>
                        <ul className="mt-2 list-disc space-y-1.5 pl-4 text-sm text-slate-700 dark:text-slate-300">
                          {role.responsibilities.map((item, i) => (
                            <li key={i}>{item}</li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-gold-600 dark:text-gold-400">
                          Challenges Handled
                        </h4>
                        <ul className="mt-2 list-disc space-y-1.5 pl-4 text-sm text-slate-700 dark:text-slate-300">
                          {role.challengesHandled.map((item, i) => (
                            <li key={i}>{item}</li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-gold-600 dark:text-gold-400">
                          Methods &amp; Contributions
                        </h4>
                        <ul className="mt-2 list-disc space-y-1.5 pl-4 text-sm text-slate-700 dark:text-slate-300">
                          {role.contributions.map((item, i) => (
                            <li key={i}>{item}</li>
                          ))}
                        </ul>
                        <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                          Methods: {role.methodsUsed.join(' · ')}
                        </p>
                      </div>

                      <div>
                        <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-gold-600 dark:text-gold-400">
                          Verified Outcomes &amp; Impact
                        </h4>
                        <ul className="mt-2 list-disc space-y-1.5 pl-4 text-sm text-slate-700 dark:text-slate-300">
                          {role.verifiedAchievements.map((item, i) => (
                            <li key={i}>{item}</li>
                          ))}
                        </ul>
                        <p className="mt-2.5 rounded-lg bg-warm-50 p-3 text-xs leading-relaxed text-slate-700 dark:bg-navy-950 dark:text-slate-300">
                          <strong className="text-navy-900 dark:text-warm-50">Impact:</strong>{' '}
                          {role.professionalImpact}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200/80 pt-4 dark:border-slate-800/80">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <Wrench className="mr-1 h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                        {role.toolsAndTech.map((tool) => (
                          <span
                            key={tool}
                            className="rounded bg-warm-100 px-2 py-0.5 font-mono text-[11px] text-slate-700 dark:bg-navy-800 dark:text-slate-300"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Skills developed: {role.skillsDeveloped.join(', ')}
                      </p>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
