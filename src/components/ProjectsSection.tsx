import React, { useMemo, useState } from 'react';
import { ArrowUpRight, ExternalLink, FileText, Github, Search, Sparkles, X } from 'lucide-react';
import { projectsList, ProjectItem } from '../data/projects';
import { skillsInventory } from '../data/skills';

interface ProjectsSectionProps {
  selectedProjectId: string | null;
  onSelectProject: (projectId: string | null) => void;
  onSelectSkill: (skillId: string) => void;
}

const categories = [
  'All',
  'Software & Architecture',
  'Operations & Automation',
  'Digital Growth & SEO',
  'Civil Engineering',
  'Entrepreneurship',
] as const;

const statusStyles: Record<ProjectItem['status'], string> = {
  Completed: 'bg-emerald-50 text-emerald-800 border-emerald-600/30 dark:bg-emerald-950/60 dark:text-emerald-300',
  Ongoing: 'bg-sky-50 text-sky-800 border-sky-600/30 dark:bg-sky-950/60 dark:text-sky-300',
  Academic: 'bg-amber-50 text-amber-800 border-amber-600/30 dark:bg-amber-950/60 dark:text-amber-300',
};

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  selectedProjectId,
  onSelectProject,
  onSelectSkill,
}) => {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<string>('All');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return projectsList.filter((p) => {
      const catOk = category === 'All' || p.category === category;
      const qOk =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.toolsAndTech.some((t) => t.toLowerCase().includes(q));
      return catOk && qOk;
    });
  }, [category, search]);

  const activeProject = useMemo(
    () => projectsList.find((p) => p.id === selectedProjectId) || null,
    [selectedProjectId]
  );

  return (
    <section id="projects" className="border-b border-slate-200/80 py-16 dark:border-slate-800/80 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-gold-600 dark:text-gold-400">
            05 · Projects &amp; Case Studies
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-navy-900 dark:text-warm-50 sm:text-4xl">
            Technical builds, operational systems &amp; engineering studies.
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            Every project clearly distinguishes completed, ongoing, and academic work—with full
            problem statements, constraints, alternatives considered, and lessons learned.
          </p>
        </div>

        <div className="mt-8 space-y-4">
          <div className="relative max-w-md">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search projects or technologies..."
              aria-label="Search projects"
              className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-gold-500 focus:outline-none dark:border-slate-700 dark:bg-navy-900 dark:text-slate-100"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                  category === cat
                    ? 'bg-navy-900 text-warm-50 dark:bg-gold-400 dark:text-navy-950'
                    : 'border border-slate-200 bg-white text-slate-700 hover:border-gold-500 dark:border-slate-800 dark:bg-navy-900 dark:text-slate-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {filtered.map((project) => (
            <article
              key={project.id}
              className={`flex flex-col justify-between rounded-2xl border bg-white p-6 transition hover:-translate-y-0.5 hover:border-gold-500/60 hover:shadow-md dark:bg-navy-900 ${
                project.featured
                  ? 'border-gold-500/50 ring-1 ring-gold-500/20 md:col-span-2 dark:border-gold-400/40'
                  : 'border-slate-200 dark:border-slate-800'
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    {project.featured && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-gold-500/40 bg-gold-500/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-gold-600 dark:border-gold-400/40 dark:text-gold-300">
                        <Sparkles className="h-3 w-3" aria-hidden="true" />
                        <span>Featured</span>
                      </span>
                    )}
                    <span className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      {project.category}
                    </span>
                  </div>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${statusStyles[project.status]}`}
                  >
                    {project.status}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-xl font-semibold text-navy-900 dark:text-warm-50 sm:text-2xl">
                  {project.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {project.tagline}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.toolsAndTech.slice(0, project.featured ? 8 : 5).map((tool) => (
                    <span
                      key={tool}
                      className="rounded bg-warm-100 px-2 py-0.5 font-mono text-[11px] text-slate-700 dark:bg-navy-800 dark:text-slate-300"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 pt-4 dark:border-slate-800/80">
                <div className="flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project.id)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold-600 transition hover:text-gold-500 dark:text-gold-400"
                  >
                    <span>Read Full Case Study</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  {project.caseStudyUrl && (
                    <a
                      href={project.caseStudyUrl}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 transition hover:text-gold-600 dark:text-warm-100 dark:hover:text-gold-400"
                    >
                      <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Dedicated Page</span>
                    </a>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2.5 text-xs">
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-slate-600 hover:text-navy-900 dark:text-slate-400 dark:hover:text-warm-50"
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>Code</span>
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={
                        project.featured
                          ? 'inline-flex items-center gap-1.5 rounded-lg bg-navy-900 px-3.5 py-2 text-xs font-semibold text-warm-50 transition hover:bg-navy-800 dark:bg-gold-400 dark:text-navy-950 dark:hover:bg-gold-300'
                          : 'inline-flex items-center gap-1 rounded-lg border border-slate-300 px-2.5 py-1.5 font-semibold text-slate-700 transition hover:border-gold-500 hover:text-navy-900 dark:border-slate-700 dark:text-slate-200 dark:hover:border-gold-400 dark:hover:text-warm-50'
                      }
                    >
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Visit Live Website</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Full 16-Point Project Case Study Modal */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => onSelectProject(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-700 dark:bg-navy-900 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  {activeProject.featured && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-gold-500/40 bg-gold-500/10 px-2.5 py-0.5 font-mono text-xs font-semibold uppercase tracking-wider text-gold-600 dark:text-gold-300">
                      Featured
                    </span>
                  )}
                  <span className="font-mono text-xs uppercase tracking-wider text-gold-600 dark:text-gold-400">
                    {activeProject.category}
                  </span>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${statusStyles[activeProject.status]}`}
                  >
                    {activeProject.status}
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    Role: {activeProject.role}
                  </span>
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-2 font-display text-2xl font-semibold text-navy-900 dark:text-warm-50 sm:text-3xl"
                >
                  {activeProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onSelectProject(null)}
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-navy-800"
                aria-label="Close case study"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-6 space-y-6 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              <div>
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-gold-600 dark:text-gold-400">
                  Overview &amp; Problem Statement
                </h4>
                <p className="mt-1.5">{activeProject.overview}</p>
                <p className="mt-2 rounded-xl bg-warm-50 p-3.5 dark:bg-navy-950">
                  <strong className="text-navy-900 dark:text-warm-50">Problem:</strong>{' '}
                  {activeProject.problemStatement}
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-gold-600 dark:text-gold-400">
                    Objectives
                  </h4>
                  <ul className="mt-2 list-disc space-y-1 pl-4">
                    {activeProject.objectives.map((o, i) => (
                      <li key={i}>{o}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-gold-600 dark:text-gold-400">
                    Constraints
                  </h4>
                  <ul className="mt-2 list-disc space-y-1 pl-4">
                    {activeProject.constraints.map((c, i) => (
                      <li key={i}>{c}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-gold-600 dark:text-gold-400">
                    Research &amp; Analysis
                  </h4>
                  <p className="mt-1.5">{activeProject.researchAndAnalysis}</p>
                </div>
                <div>
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-gold-600 dark:text-gold-400">
                    Alternatives Considered
                  </h4>
                  <ul className="mt-1.5 list-disc space-y-1 pl-4">
                    {activeProject.alternativesConsidered.map((a, i) => (
                      <li key={i}>{a}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div>
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-gold-600 dark:text-gold-400">
                  Decision-Making &amp; Implementation
                </h4>
                <p className="mt-1.5">
                  <strong className="text-navy-900 dark:text-warm-50">Decision:</strong>{' '}
                  {activeProject.decisionMakingProcess}
                </p>
                <p className="mt-2">
                  <strong className="text-navy-900 dark:text-warm-50">Execution:</strong>{' '}
                  {activeProject.implementation}
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-gold-600 dark:text-gold-400">
                    Challenges &amp; Solutions
                  </h4>
                  <p className="mt-2 text-xs font-semibold text-slate-500">Challenges:</p>
                  <ul className="list-disc space-y-1 pl-4">
                    {activeProject.challenges.map((ch, i) => (
                      <li key={i}>{ch}</li>
                    ))}
                  </ul>
                  <p className="mt-3 text-xs font-semibold text-slate-500">Solutions:</p>
                  <ul className="list-disc space-y-1 pl-4">
                    {activeProject.solutions.map((so, i) => (
                      <li key={i}>{so}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-gold-600 dark:text-gold-400">
                    Results, Lessons &amp; Next Steps
                  </h4>
                  <p className="mt-2 text-xs font-semibold text-slate-500">Verified Results:</p>
                  <ul className="list-disc space-y-1 pl-4">
                    {activeProject.results.map((r, i) => (
                      <li key={i}>{r}</li>
                    ))}
                  </ul>
                  <p className="mt-3 text-xs font-semibold text-slate-500">Lessons Learned:</p>
                  <ul className="list-disc space-y-1 pl-4">
                    {activeProject.lessonsLearned.map((l, i) => (
                      <li key={i}>{l}</li>
                    ))}
                  </ul>
                  <p className="mt-3 text-xs font-semibold text-slate-500">Future Improvements:</p>
                  <ul className="list-disc space-y-1 pl-4">
                    {activeProject.futureImprovements.map((f, i) => (
                      <li key={i}>{f}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-4 dark:border-slate-800">
                <div className="flex flex-wrap gap-1.5">
                  {activeProject.relatedSkillIds.map((sid) => {
                    const sk = skillsInventory.find((s) => s.id === sid);
                    if (!sk) return null;
                    return (
                      <button
                        key={sid}
                        type="button"
                        onClick={() => {
                          onSelectProject(null);
                          onSelectSkill(sid);
                        }}
                        className="rounded-md border border-gold-500/40 bg-gold-500/10 px-2.5 py-1 text-xs font-medium text-navy-900 hover:bg-gold-500/20 dark:text-gold-300"
                      >
                        Skill: {sk.name}
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  {activeProject.caseStudyUrl && (
                    <a
                      href={activeProject.caseStudyUrl}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-gold-500/50 bg-gold-500/10 px-3.5 py-2 text-xs font-semibold text-navy-900 transition hover:bg-gold-500/20 dark:text-gold-300"
                    >
                      <FileText className="h-3.5 w-3.5" />
                      <span>Open Dedicated Case Study</span>
                    </a>
                  )}
                  {activeProject.repoUrl && (
                    <a
                      href={activeProject.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-semibold text-slate-800 dark:border-slate-700 dark:text-slate-100"
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>View Repository</span>
                    </a>
                  )}
                  {activeProject.liveUrl && (
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-navy-900 px-3.5 py-2 text-xs font-semibold text-warm-50 transition hover:bg-navy-800 dark:bg-gold-400 dark:text-navy-950 dark:hover:bg-gold-300"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>Visit Live Website</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
