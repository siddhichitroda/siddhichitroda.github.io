# Siddhi Chitroda — Personal Portfolio

A personal portfolio website built with Next.js App Router, React, TypeScript, Tailwind CSS, and Framer Motion, presenting Siddhi Chitroda's projects, experience, education, certifications, and technical capabilities.

## Overview

The portfolio follows an editorial creative-tech layout combining a deep charcoal hero and footer with warm ivory and paper-white content sections in the default hybrid theme, alongside a persistent dark mode switcher.

## Technology Stack

- **Framework:** Next.js 16 (App Router)
- **UI & Language:** React 19, TypeScript 5
- **Styling:** Tailwind CSS 4
- **Animations:** Framer Motion (`prefers-reduced-motion` aware)
- **Icons:** Lucide React & Simple Icons
- **Theme Management:** `next-themes` (`localStorage` persistence + OS system fallback)

## Features

- **Adaptive Fixed Navigation:** Active section tracking (`IntersectionObserver`), smooth anchor scrolling, accessible mobile drawer, and Resume PDF check/download flow.
- **Light Hybrid & Full Dark Theme Switcher:** Smooth switching between the default charcoal-hero + warm-ivory hybrid layout and full dark mode without hydration flashes.
- **Hero Developer Profile Panel:** Editorial summary highlighting current focus areas, featured project (`MedIntel AI`), and active learning topics.
- **Selected Works Showcase:** Real application screenshots (`WebP`) with Next.js `Image` optimization, verified technology stacks, and direct GitHub repository links.
- **Skills Matrix with Brand Logos:** Reusable `SkillIcon` component displaying official technology marks across programming languages, frontend, databases, platforms, and data/testing skills.
- **SEO & Accessibility:** Open Graph metadata, generated `opengraph-image.tsx`, SVG icon (`app/icon.svg`), skip-to-content link, keyboard focus rings, and semantic HTML landmarks.

## Project Structure

```text
siddhi-portfolio/
├── app/
│   ├── globals.css
│   ├── icon.svg
│   ├── layout.tsx
│   ├── opengraph-image.tsx
│   └── page.tsx
├── components/
│   ├── About.tsx
│   ├── AmbientBackground.tsx
│   ├── BrandIcons.tsx
│   ├── Certifications.tsx
│   ├── Contact.tsx
│   ├── Education.tsx
│   ├── Experience.tsx
│   ├── Footer.tsx
│   ├── Hero.tsx
│   ├── LearningJourney.tsx
│   ├── Navbar.tsx
│   ├── Projects.tsx
│   ├── Reveal.tsx
│   ├── SectionHeader.tsx
│   ├── SkillIcon.tsx
│   ├── Skills.tsx
│   ├── ThemeProvider.tsx
│   └── ThemeToggle.tsx
├── data/
│   └── portfolio.ts
├── public/
│   ├── images/
│   │   ├── projects/
│   │   │   ├── food-donation.webp
│   │   │   ├── medintel-ai-secondary.webp
│   │   │   ├── medintel-ai.webp
│   │   │   └── smart-canteen.webp
│   │   └── README.txt
│   └── resume/
│       └── README.txt
├── .env.example
├── .gitignore
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── package-lock.json
└── tsconfig.json
```

## Installation & Local Development

1. Install dependencies:

   ```bash
   npm install
   ```

2. *(Optional)* Copy `.env.example` to `.env.local` if setting a custom canonical site URL:

   ```bash
   cp .env.example .env.local
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

### Quality & Production Commands

```bash
npm run lint          # Run ESLint
npx tsc --noEmit      # Run TypeScript type checking
npm run build         # Create production build
npm run start         # Serve production build locally
```

## Project Screenshots

Real application screenshots are stored in `public/images/projects/` and configured centrally in `data/portfolio.ts`:

- `public/images/projects/medintel-ai.webp` — MedIntel AI Frontend Dashboard
- `public/images/projects/medintel-ai-secondary.webp` — MedIntel AI New Complaint Interface
- `public/images/projects/smart-canteen.webp` — Smart Canteen Token & Queue Management System
- `public/images/projects/food-donation.webp` — FeedConnect Food Donation Management System

Optional resume PDF placement:
- Place your resume file at `public/resume/Siddhi_Chitroda_Resume.pdf` to enable direct downloads from the navigation bar.

## Deployment on GitHub Pages

The site is configured for static export (`output: "export"`, `images: { unoptimized: true }`, `trailingSlash: true`) in `next.config.ts`, outputting static files into `out/`.

Deployment is automated via [deploy.yml](.github/workflows/deploy.yml):

1. Push to the `main` branch (or trigger the workflow manually via **Actions -> Deploy Portfolio to GitHub Pages -> Run workflow**).
2. In your GitHub repository, open **Settings -> Pages -> Build and deployment -> Source** and select **GitHub Actions**.
3. Once deployed, the live site is served at: `https://siddhichitroda.github.io/`
