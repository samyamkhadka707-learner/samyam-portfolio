# Samyam Khadka — Portfolio

A personal software engineering portfolio built with React, TypeScript and Vite. The visual direction is editorial rather than template-driven: restrained colour, typography-led layouts, small interface details and motion that supports navigation.

## Run locally

Requirements: Node.js 20.19+ (or 22.12+) and npm.

```bash
npm install
npm run dev
```

Vite prints the local development URL in the terminal.

## Quality checks

```bash
npm test
npm run lint
npm run build
```

## Stack

- React + TypeScript + Vite
- Tailwind CSS v4 (available for utility styling; the main visual system is authored in CSS)
- Motion for React for transitions and scroll-aware animation
- Lucide React for icons
- Vitest + Testing Library + jsdom for interaction tests

## What's included

- Responsive single-page portfolio with mobile navigation
- Animated introduction and scroll progress indicator
- Project category filters and project case-study dialogs
- About, capabilities, technology stack and contact sections
- Dark/light theme toggle with saved preference and system-theme fallback
- Mobile navigation with accessible expanded state
- Reduced-motion support and keyboard dismissal for project dialogs
- Hover-responsive project artwork, capability cards and animated theme control

## Project content

Project descriptions and technology lists live in `src/data/projects.ts`. Update that file when project details change.

Before publishing, review these details:
- Replace generic GitHub profile destinations with the exact repository URLs you want to make public.
- Confirm that the CEE Orbit and MyQuiz demo URLs are still publicly accessible.
- Public contact details are included in the Contact section; keep them current.
- Add real project screenshots when you have approved images; current project artwork is drawn with CSS rather than stock imagery.
- Review every project status and feature description so it reflects the current implementation accurately.

The HungrySathi status is intentionally labelled as not production ready. A portfolio should not imply a project has shipped when it has not.

## Build output

`npm run build` creates the production bundle in `dist/`. The `dist` directory is generated output and should not be committed.

## GitHub

This directory is prepared for Git. After reviewing the content and running the checks:

```bash
git init
git add .
git commit -m "Build personal developer portfolio"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repository>.git
git push -u origin main
```

The source repository is published at https://github.com/samyamkhadka707-learner/samyam-portfolio. Connect this repository to a Vercel project and set the framework preset to Vite, build command to npm run build, and output directory to dist.


## Live preview

This screenshot is captured from the running portfolio homepage. The project has no login page, so the homepage is shown instead.

![Samyam Khadka portfolio homepage](public/readme-preview.png)
