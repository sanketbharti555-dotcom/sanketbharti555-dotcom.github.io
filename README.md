# Sanket Bharti — Professional Portfolio Website

Live URL: **[https://sanketbharti555-dotcom.github.io/](https://sanketbharti555-dotcom.github.io/)**

A static-first, accessible, privacy-reviewed personal portfolio built with **React 18, TypeScript, Vite, and Tailwind CSS**, automatically deployed to **GitHub Pages** via **GitHub Actions**.

## Architecture & Highlights

- **Content Separated from UI**: All editable data lives in `src/data/` so future updates never require touching layout or component code.
- **Interactive 10-Stage Problem-Solving Framework**: Signature *"How I Think & Solve Problems"* diagram with stage-by-stage breakdown and a verified real-world operational case study.
- **Evidence-Based Skill Explorer**: Searchable, category-filtered competency inventory where every skill opens a 10-point depth breakdown with cross-links to related projects and roles (no arbitrary percentage bars).
- **Chronological Career Timeline & 16-Point Project Case Studies**: Full context covering technical builds (`company-os-core`, `slide-maker-backend`), EdTech operational systems, SEO/studio pipelines, and civil engineering foundations.
- **Privacy & Security First**: No residential addresses, private phone numbers, government IDs, or API secrets in the repository. All portrait and banner images are stripped of EXIF metadata with facial identity strictly preserved.
- **SEO & Accessibility**: Semantic landmarks, Open Graph & Twitter Card previews, `Person` + `SoftwareSourceCode` JSON-LD structured data, XML `sitemap.xml`, `robots.txt`, dark/light mode, keyboard Command Palette (`Ctrl+K` / `⌘K`), print-friendly resume view, and custom 404 fallback.

## Project Structure

```text
├── .github/workflows/deploy.yml   # Automated GitHub Pages build & deploy
├── public/
│   ├── images/                    # EXIF-stripped responsive WebP/JPG assets
│   ├── Sanket_Bharti_Public_Resume.pdf
│   ├── favicon.svg
│   ├── robots.txt
│   └── sitemap.xml
└── src/
    ├── components/                # Modular UI sections & modals
    └── data/                      # Structured editable content files
        ├── siteSettings.ts        # Site URL, navigation, metadata
        ├── personal.ts            # Hero, About, Methodology, Value Props, Learning
        ├── philosophy.ts          # 10-stage "How I Think" framework & case study
        ├── skills.ts              # Deduplicated skills with 10-point breakdowns
        ├── experience.ts          # Chronological career timeline
        ├── projects.ts            # Searchable 16-point project case studies
        ├── education.ts           # Degrees, scores & academic projects
        ├── certifications.ts      # Verified certifications & competitions
        ├── tools.ts               # Categorized technology ecosystem
        ├── articles.ts            # Extensible Insights & Knowledge hub
        └── socials.ts             # Approved public contact & platform links
```

## Updating Portfolio Content

1. Open the relevant file inside `src/data/` (for example, `src/data/projects.ts` to add a new project or `src/data/articles.ts` to publish an original article).
2. Edit or append an entry following the existing TypeScript interface.
3. Commit and push to `main`. GitHub Actions automatically runs `npm run build` and deploys the updated site to `https://sanketbharti555-dotcom.github.io/`.

## Local Development

```bash
npm ci
npm run dev      # Local dev server
npm run build    # Type-check + production static build
npm run preview  # Preview production bundle locally
```
