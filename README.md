# GitHub-Themed Modular Resume (Astro + Tailwind CSS)

A minimalist, responsive, static-first resume and project portfolio built with **Astro 6** and **Tailwind CSS v4**, styled after GitHub Primer Dark & Light themes and engineered specifically for **100% free GitHub Pages** hosting.

## Features

- **100% Static (`output: 'static'`)**: Zero SSR adapters, zero databases, zero external APIs or rate limits.
- **GitHub Primer Aesthetic**: Authentic Dark Default (`#0d1117`) and Light Default (`#ffffff`) themes with instant zero-flash persistence.
- **Tasteful Motion**: Astro View Transitions (`<ClientRouter />`), IntersectionObserver scroll reveals (`prefers-reduced-motion` aware), subtle cursor-tracking card spotlights, and interactive status indicators.
- **Keyboard Command Palette (`⌘K` / `Ctrl+K` / `/`)**: Instantly jump to sections, search projects, copy your email, toggle themes, or export a PDF.
- **Print-Ready CV Stylesheet**: Built-in `@media print` A4 formatting (`Save PDF`), or drop a static `public/resume.pdf` file and point `siteConfig.resumePdfPath` to it.
- **Subpath-Safe Routing**: Every link and asset uses `withBase()` so it works seamlessly at both `https://username.github.io/` and `https://username.github.io/repo-name/`.

---

## Modular Content Structure

Update your information without touching UI component code:

| File / Folder | Purpose |
| :--- | :--- |
| [`src/data/profile.ts`](src/data/profile.ts) | Name, handle, role, bio, availability status, email, social links, SEO metadata |
| [`src/data/experience.ts`](src/data/experience.ts) | Work history commit timeline (roles, companies, periods, achievements, stack) |
| [`src/data/skills.ts`](src/data/skills.ts) | Categorized technical stack & engineering practices |
| [`src/data/education.ts`](src/data/education.ts) | Degrees and technical certifications |
| [`src/content/projects/*.md`](src/content/projects/) | Project cards + full Markdown case study pages |
| [`src/config/site.ts`](src/config/site.ts) | Feature toggles (theme default, command palette, graph, PDF path) & language colors |

### Adding a New Project

Create a new Markdown file in `src/content/projects/my-project.md`:

```md
---
title: "my-project"
summary: "Short 1-2 sentence summary shown on the repository card."
featured: true
order: 1
status: "Public" # Public | Active | OSS | Archived
year: "2026"
role: "Creator"
primaryLanguage: "TypeScript"
tags: ["TypeScript", "Astro"]
repoUrl: "https://github.com/username/my-project"
liveUrl: "https://example.com"
metrics:
  - label: "Latency"
    value: "12 ms"
---

## Overview

Write your architecture notes, benchmarks, and code snippets in standard Markdown.
```

Projects with `featured: true` automatically appear in **Pinned Repositories** on the home page, while all projects appear on `/projects` with live search and tag filtering.

---

## Local Development

Requires **Node.js `>= 22.12.0`**.

```bash
npm install
npm run dev        # Start local dev server
npm run check      # Run Astro & TypeScript diagnostics
npm run build      # Build static output to ./dist
npm run preview    # Preview the built static site locally
```

---

## Deploying to Free GitHub Pages

This project includes a ready-to-use GitHub Actions workflow at `.github/workflows/deploy.yml` and `public/.nojekyll`.

1. **Create a public GitHub repository** (free GitHub Pages requires a public repo on the GitHub Free plan).
   - For `https://<username>.github.io/`, name the repository `<username>.github.io`.
   - For `https://<username>.github.io/<repo-name>/`, name the repository anything (e.g. `resume`).
2. **Push this code to the `main` branch** (ensure `package-lock.json` is committed).
   - `astro.config.mjs` automatically infers `site` and `base` inside GitHub Actions from `GITHUB_REPOSITORY`, or you can set `CUSTOM_SITE` and `CUSTOM_BASE` explicitly in `astro.config.mjs`.
3. **Enable GitHub Pages in your repository**:
   - Open **Settings → Pages**.
   - Under **Build and deployment → Source**, choose **GitHub Actions**.
4. **Custom Domain (optional)**:
   - Add your domain in **Settings → Pages → Custom domain** and create `public/CNAME` containing your domain name.

Every push to `main` will automatically build and publish your updated static resume.

