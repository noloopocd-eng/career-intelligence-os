# Career Intelligence OS

An intelligent career guide that shows you exactly what stands between you and your dream job — built as a learning project by a healthcare professional transitioning into AI product management.

**Live app:** https://noloopocd-eng.github.io/career-intelligence-os/

## What it does

Enter your career profile once (current job, target job, skills, time, budget, resume) and every feature personalizes itself:

- **Opportunity Finder** — hackathons, conferences, meetups, and webinars with faceted filters; best matches for your goal rank first
- **Learning Finder** — courses, books, and certifications ranked by fit, checked against your budget and weekly hours
- **Job Intelligence** — analyzes job postings for your target track and charts which skills, tools, and certifications employers actually ask for
- **Skill Gap Analyzer** — compares your profile and resume against employer demand: what you have, what you're missing, and a course + portfolio project for each top gap
- **Weekly Career Coach** — a focused plan every week (one event, one course, one project, one networking move, jobs worth applying to), each with the reasoning shown

Supports multiple career tracks (e.g. AI Product Manager vs. Clinical Application Specialist) — change your target job and every analysis re-segments.

## How it works

- **React + Vite**, plain JavaScript — no backend; all logic runs in the browser
- Profile persists in the browser's **localStorage**
- Opportunity/course/job data is a **curated dataset** (a concierge-MVP approach) with a consistent shape, designed to be swapped for live APIs later
- Matching uses a small **stemming word-matcher** shared across features (`src/lib/matching.js`); analytics helpers live in `src/lib/insights.js`
- **CI/CD:** every push to `main` triggers a GitHub Actions workflow that rebuilds and redeploys the site to GitHub Pages

## Run it locally

```
npm install
npm run dev
```

Then open the URL Vite prints (the app is served under `/career-intelligence-os/`).
