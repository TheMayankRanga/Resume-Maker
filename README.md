# ResumeForge

> Build a resume that fits the job.

**Live Demo:** [https://resumeforge-theta-rust.vercel.app](https://resumeforge-theta-rust.vercel.app)

## Overview

ResumeForge is a focused resume builder for **students**, **freshers**, and **early-career developers**. It helps users turn real experience into a clean, ATS-friendly resume, compare that resume with a specific job description, and download a professional PDF without creating an account.

## Why ResumeForge

ResumeForge keeps the workflow simple and honest:

```text
Build Resume
     ↓
Add Job Description
     ↓
Analyze Match
     ↓
Improve Selected Content
     ↓
Download PDF
```

Suggestions are presented for review; the app does not silently overwrite resume content or invent experience.

## Features

- Resume builder with personal information, summary, education, experience, projects, skills, and certifications
- Add, edit, delete, and reorder supported resume entries
- LocalStorage persistence with no account required
- Live A4-style resume preview
- Classic, Modern, and Minimal templates
- Job description matching with a local resume-match estimate
- Matching and missing skills/language analysis
- Bullet improvement flow with original and suggested content
- User approval before applying a suggestion
- Selectable-text PDF export with multi-page support
- Responsive desktop and mobile builder experience
- Accessible labels, controls, focus states, and status messages
- Privacy, Terms, and Contact pages

> The current matcher and bullet-improvement flow run locally in the browser. The server API route is a graceful integration point for a future AI provider and currently returns a setup response rather than calling an external model.

## Screenshots

No screenshots are currently stored in this repository.

> Add screenshots here
>
> Suggested captures:
>
> - Landing page
> - Resume builder
> - Tailor page
> - PDF preview

## Tech Stack

- Next.js 14 App Router
- React 18
- TypeScript
- CSS with responsive custom styling
- jsPDF for selectable-text PDF export
- Local browser storage for resume persistence
- Next.js route handler reserved for future AI/API integration

`html2canvas` is present in the dependency manifest for export-related compatibility, but the current export path uses jsPDF's HTML renderer.

## How It Works

1. Resume data is edited in the browser through the builder.
2. The current resume is persisted in `localStorage` under the `resumeforge` key.
3. The Tailor page loads that saved resume and compares its language with the pasted job description.
4. Bullet suggestions are shown alongside the original content and require an explicit user choice.
5. The selected template is rendered into a downloadable PDF.

## Privacy & Data

- Resume data is stored locally in the browser by the builder.
- The current Tailor workflow reads the saved resume and job description in the browser; it does not upload them.
- The `/api/tailor` route currently returns a setup message with HTTP 501 and does not call an external AI provider.
- No database, account system, or permanent server-side resume storage is implemented.
- Clearing site data in the browser removes the locally saved resume.

This privacy description reflects the current implementation and should be updated if an external AI provider is connected later.

## Getting Started

### Requirements

- Node.js compatible with the installed Next.js 14 setup
- npm

### Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

### Production

```bash
npm run build
npm run start
```

## Environment Variables

No environment variables are currently required. The API integration point is intentionally unconfigured.

An [`.env.example`](./.env.example) file is included as a reminder that no secrets are needed for the current implementation. Never commit real credentials.

## Project Structure

```text
app/
├── api/
│   └── tailor/          # API integration point for future AI tailoring
├── builder/             # Resume editor, live preview, and PDF export
├── contact/             # Contact page
├── privacy/             # Privacy page
├── tailor/              # Local job-description matching and suggestions
├── terms/               # Terms page
├── globals.css          # Shared responsive styling
├── layout.tsx           # Root layout and site metadata
└── page.tsx             # Landing page
.env.example
next.config.mjs
package.json
tsconfig.json
```

## Roadmap

The following are future ideas, not current functionality:

- More ATS-friendly resume templates
- More nuanced job matching
- Additional export options
- Optional accounts and cloud sync
- Configurable external AI assistance

## Known Limitations

- Resume persistence is local-only; there are no accounts or cloud backups.
- Only three templates are included.
- The current match estimate is deterministic keyword/language comparison, not an official ATS score.
- The AI route is not connected to a provider and returns a setup response.
- Screenshots and a deployed demo URL still need to be added manually.

## License

This project is dedicated to the public domain under **CC0 1.0 Universal**. See [`LICENSE`](./LICENSE).
