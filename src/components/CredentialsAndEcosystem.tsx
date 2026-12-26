import React from 'react';
import { Award, BookMarked, Cpu, GraduationCap, Lightbulb, Sparkles, Target, Wrench } from 'lucide-react';
import { educationList } from '../data/education';
import { certifications } from '../data/certifications';
import { toolEcosystem } from '../data/tools';
import { personalProfile } from '../data/personal';
import { publishedArticles, upcomingTopics } from '../data/articles';

export const CredentialsAndEcosystem: React.FC = () => {
  return (
    <>
      {/* G. Education & H. Certifications */}
      <section
        id="education"
        className="border-b border-slate-200/80 bg-warm-100/60 py-16 dark:border-slate-800/80 dark:bg-navy-900/30 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-gold-600 dark:text-gold-400">
              06 · Education &amp; Credentials
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-navy-900 dark:text-warm-50 sm:text-4xl">
              Academic foundation &amp; verified certifications.
            </h2>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                <GraduationCap className="h-4 w-4 text-gold-500" aria-hidden="true" />
                <span>Formal Education</span>
              </div>

              {educationList.map((edu) => (
                <article
                  key={edu.id}
                  className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-navy-900"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-medium text-gold-600 dark:text-gold-400">
                      {edu.period}
                    </span>
                    {edu.score && (
                      <span className="rounded-full bg-navy-900/5 px-2.5 py-0.5 font-mono text-xs font-semibold text-navy-900 dark:bg-gold-400/15 dark:text-gold-300">
                        {edu.score}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-2 text-lg font-semibold text-navy-900 dark:text-warm-50">
                    {edu.degree}
                  </h3>
                  <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-300">
                    {edu.institution} · {edu.location}
                  </p>
                  <ul className="mt-3 list-disc space-y-1 pl-4 text-sm text-slate-700 dark:text-slate-300">
                    {edu.highlights.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>

                  {edu.academicProjects && (
                    <div className="mt-4 space-y-2 border-t border-slate-200/80 pt-4 dark:border-slate-800/80">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                        Academic Engineering Projects
                      </p>
                      {edu.academicProjects.map((ap) => (
                        <div
                          key={ap.title}
                          className="rounded-xl bg-warm-50 p-3 text-xs leading-relaxed dark:bg-navy-950"
                        >
                          <p className="font-semibold text-navy-900 dark:text-warm-50">{ap.title}</p>
                          <p className="mt-1 text-slate-600 dark:text-slate-300">{ap.summary}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </article>
              ))}
            </div>

            <div className="space-y-4 lg:col-span-5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                <Award className="h-4 w-4 text-gold-500" aria-hidden="true" />
                <span>Certifications &amp; Competitions</span>
              </div>

              {certifications.map((cert) => (
                <article
                  key={cert.id}
                  className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-navy-900"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs text-gold-600 dark:text-gold-400">
                      {cert.date} · {cert.mode}
                    </span>
                    <span className="rounded bg-warm-100 px-2 py-0.5 text-[11px] font-medium text-slate-700 dark:bg-navy-800 dark:text-slate-300">
                      {cert.category}
                    </span>
                  </div>
                  <h3 className="mt-2.5 text-base font-semibold text-navy-900 dark:text-warm-50">
                    {cert.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-slate-600 dark:text-slate-300">
                    {cert.issuer}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {cert.summary}
                  </p>
                  <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
                    {cert.credentialNote}
                  </p>
                </article>
              ))}

              {/* L. Currently Learning (Clearly Separated from Established Expertise) */}
              <div className="pt-4">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  <Sparkles className="h-4 w-4 text-gold-500" aria-hidden="true" />
                  <span>Currently Learning &amp; Expanding</span>
                </div>
                <div className="mt-3 space-y-3">
                  {personalProfile.currentlyLearning.map((item) => (
                    <div
                      key={item.area}
                      className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-navy-900"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="text-sm font-semibold text-navy-900 dark:text-warm-50">
                          {item.area}
                        </h4>
                        <span className="shrink-0 rounded-full border border-violet-500/30 bg-violet-50 px-2 py-0.5 text-[10px] font-medium text-violet-800 dark:bg-violet-950/60 dark:text-violet-300">
                          {item.status}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                        {item.focus}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* I. Tools & Technology Ecosystem */}
      <section id="tools" className="border-b border-slate-200/80 py-16 dark:border-slate-800/80 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-gold-600 dark:text-gold-400">
              07 · Tools &amp; Technology Ecosystem
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-navy-900 dark:text-warm-50 sm:text-4xl">
              Practical tools chosen for reliability, not hype.
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
              Every tool below explains why I use it and how it fits into real operational,
              software, or marketing workflows.
            </p>
          </div>

          <div className="mt-10 space-y-8">
            {toolEcosystem.map((group) => (
              <div key={group.id}>
                <div className="flex items-center gap-2">
                  <Wrench className="h-4 w-4 text-gold-500" aria-hidden="true" />
                  <h3 className="text-lg font-semibold text-navy-900 dark:text-warm-50">
                    {group.category}
                  </h3>
                </div>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{group.subtitle}</p>

                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {group.tools.map((tool) => (
                    <div
                      key={tool.name}
                      className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-navy-900"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="text-sm font-semibold text-navy-900 dark:text-warm-50">
                          {tool.name}
                        </h4>
                        <span className="rounded bg-warm-100 px-2 py-0.5 font-mono text-[10px] font-medium text-slate-700 dark:bg-navy-800 dark:text-slate-300">
                          {tool.familiarity}
                        </span>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                        <strong className="text-slate-800 dark:text-slate-200">Why:</strong>{' '}
                        {tool.whyIUseIt}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                        <strong className="text-slate-800 dark:text-slate-200">Workflow role:</strong>{' '}
                        {tool.workflowFit}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* J. Working Methodology + K. What I Can Do For You + M. Insights & Knowledge */}
      <section
        id="methodology"
        className="border-b border-slate-200/80 bg-warm-100/60 py-16 dark:border-slate-800/80 dark:bg-navy-900/30 sm:py-24"
      >
        <div className="mx-auto max-w-6xl space-y-20 px-4 sm:px-6 lg:px-8">
          {/* Working Methodology */}
          <div>
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-gold-600 dark:text-gold-400">
                08 · My Working Methodology
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-navy-900 dark:text-warm-50 sm:text-4xl">
                How engineering, psychology, data &amp; AI reinforce each other.
              </h2>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {personalProfile.methodologyPillars.map((item) => (
                <article
                  key={item.title}
                  className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-navy-900"
                >
                  <Cpu className="h-5 w-5 text-gold-500" aria-hidden="true" />
                  <h3 className="mt-3 text-base font-semibold text-navy-900 dark:text-warm-50">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* What I Can Do For You */}
          <div>
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-gold-600 dark:text-gold-400">
                09 · What I Can Do For You
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-navy-900 dark:text-warm-50 sm:text-4xl">
                Practical problems I help employers, teams &amp; founders solve.
              </h2>
            </div>

            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {personalProfile.valuePropositions.map((vp) => (
                <article
                  key={vp.audience}
                  className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-navy-900"
                >
                  <div className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-gold-600 dark:text-gold-400">
                    <Target className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{vp.audience}</span>
                  </div>
                  <p className="mt-3 text-sm font-medium text-slate-800 dark:text-slate-200">
                    Challenge: {vp.problem}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {vp.solution}
                  </p>
                  <p className="mt-3 border-t border-slate-200/80 pt-3 text-xs text-slate-500 dark:border-slate-800/80 dark:text-slate-400">
                    Evidence: {vp.evidence}
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* Insights & Knowledge (Extensible, Zero Fabricated Articles) */}
          <div id="insights">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-gold-600 dark:text-gold-400">
                10 · Insights &amp; Knowledge
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-navy-900 dark:text-warm-50 sm:text-4xl">
                Field notes, systems essays &amp; research logs.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                This knowledge hub is structured to publish my original notes and essays directly
                from <code className="rounded bg-slate-200/70 px-1.5 py-0.5 font-mono text-xs dark:bg-navy-800">src/data/articles.ts</code>.
                No placeholder or AI-fabricated articles are published under my name.
              </p>
            </div>

            {publishedArticles.length === 0 ? (
              <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white/80 p-6 dark:border-slate-700 dark:bg-navy-900/70">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold-600 dark:text-gold-400">
                  <BookMarked className="h-4 w-4" aria-hidden="true" />
                  <span>Planned Original Writing Topics</span>
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {upcomingTopics.map((t) => (
                    <div
                      key={t.topic}
                      className="rounded-xl border border-slate-200 bg-warm-50 p-4 dark:border-slate-800 dark:bg-navy-950"
                    >
                      <div className="flex items-start gap-2">
                        <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" aria-hidden="true" />
                        <div>
                          <h3 className="text-sm font-semibold text-navy-900 dark:text-warm-50">
                            {t.topic}
                          </h3>
                          <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                            {t.angle}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </section>
    </>
  );
};
