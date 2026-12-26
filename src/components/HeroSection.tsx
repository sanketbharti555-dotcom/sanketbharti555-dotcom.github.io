import React from 'react';
import { ArrowDownRight, Download, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { personalProfile } from '../data/personal';
import { siteSettings } from '../data/siteSettings';
import { contactInfo, socialLinks } from '../data/socials';

export const HeroSection: React.FC = () => {
  const linkedin = socialLinks.find((s) => s.id === 'linkedin');
  const github = socialLinks.find((s) => s.id === 'github');

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-200/80 bg-warm-50 dark:border-slate-800/80 dark:bg-navy-950"
    >
      <div className="bg-arch-grid pointer-events-none absolute inset-0 opacity-60 dark:opacity-40" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-24">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-gold-500/40 bg-white/80 px-3.5 py-1 text-xs font-medium text-slate-700 dark:bg-navy-900/80 dark:text-gold-300">
            <MapPin className="h-3.5 w-3.5 text-gold-600 dark:text-gold-400" aria-hidden="true" />
            <span>{contactInfo.location}</span>
          </div>

          <h1 className="mt-5 font-display text-4xl font-semibold tracking-tight text-navy-900 dark:text-warm-50 sm:text-5xl lg:text-[3.4rem] lg:leading-[1.1]">
            {personalProfile.fullName}
          </h1>

          <p className="mt-3 font-mono text-xs font-medium uppercase tracking-[0.14em] text-gold-600 dark:text-gold-400 sm:text-sm">
            {personalProfile.roleHeadline}
          </p>

          <p className="mt-5 font-display text-xl leading-relaxed text-slate-800 dark:text-slate-200 sm:text-2xl">
            {personalProfile.positioningStatement}
          </p>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
            {personalProfile.shortIntro}
          </p>

          <div className="mt-6 flex flex-wrap gap-2" aria-label="Key areas of expertise">
            {personalProfile.expertiseAreas.map((area) => (
              <span
                key={area}
                className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-slate-800 dark:bg-navy-900 dark:text-slate-300"
              >
                {area}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-5 py-3 text-sm font-semibold text-warm-50 transition hover:bg-navy-800 dark:bg-gold-400 dark:text-navy-950 dark:hover:bg-gold-300"
            >
              <span>Explore My Work</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={siteSettings.resumePdfPath}
              download
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-800 transition hover:border-gold-500 dark:border-slate-700 dark:bg-navy-900 dark:text-slate-100 dark:hover:border-gold-400"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Resume</span>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg border border-transparent px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-200/70 dark:text-slate-300 dark:hover:bg-navy-800"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Contact Me</span>
            </a>
          </div>

          <div className="mt-6 flex items-center gap-5 text-sm text-slate-600 dark:text-slate-400">
            {linkedin && (
              <a
                href={linkedin.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium transition hover:text-navy-900 dark:hover:text-gold-300"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
            )}
            {github && (
              <a
                href={github.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium transition hover:text-navy-900 dark:hover:text-gold-300"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub</span>
              </a>
            )}
            <a
              href="#how-i-think"
              className="font-medium text-gold-600 underline decoration-gold-500/40 underline-offset-4 transition hover:decoration-gold-500 dark:text-gold-400"
            >
              Read How I Think →
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative mx-auto max-w-sm lg:max-w-md">
            <div
              className="absolute -inset-3 rounded-2xl border border-gold-500/30 bg-gradient-to-br from-navy-900/5 to-gold-400/10 dark:from-gold-400/10 dark:to-navy-800/40"
              aria-hidden="true"
            />
            <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-navy-900 shadow-xl dark:border-slate-700">
              <picture>
                <source
                  srcSet="/images/sanket-portrait-480.webp 480w, /images/sanket-portrait-800.webp 800w"
                  sizes="(max-width: 640px) 90vw, 420px"
                  type="image/webp"
                />
                <img
                  src="/images/sanket-portrait-800.jpg"
                  alt="Portrait of Sanket Bharti in a navy blazer and white shirt"
                  width={800}
                  height={800}
                  loading="eager"
                  fetchPriority="high"
                  className="aspect-square w-full object-cover object-top"
                />
              </picture>
              <div className="border-t border-slate-800 bg-navy-900/95 px-5 py-4 text-warm-50">
                <p className="font-mono text-[11px] uppercase tracking-widest text-gold-400">
                  Multidisciplinary Profile
                </p>
                <p className="mt-1 text-sm text-slate-200">
                  B.E. (Hons.) Civil Engineering · EdTech &amp; Digital Operations · AI Workflow Systems
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
