# Amaze QBank

Amaze QBank is a student-led question-paper archive for VIT Chennai theory courses. It provides a searchable library of previous papers, a community submission form, and a moderation preview built with Next.js and React.

> **Prototype status:** The current data and moderation workflow are frontend demonstrations. Paper records and moderation queue entries come from mock data, and submissions are not yet persisted to a database.

## Features

- Search papers by course code, subject, exam type, or academic year
- Filter the archive by course, exam type, and semester
- Sort papers by latest year or course code
- Submit theory papers through an external sharing link
- Preview submission details before sending
- Review, approve, reject, or reset mock submissions
- Switch between light and dark themes
- Responsive layouts for desktop and mobile

## Application Routes

| Route | Purpose |
| --- | --- |
| `/` | Paper archive, search, filters, sorting, and paper cards |
| `/submit` | Community submission form and submission preview |
| `/admin` | Moderation queue with status filters and demo actions |

## Tech Stack

- [Next.js 15](https://nextjs.org/) App Router
- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [CSS Modules](https://nextjs.org/docs/app/getting-started/css)
- [Lucide React](https://lucide.dev/) icons
- ESLint 9 with Next.js Core Web Vitals and TypeScript rules

## Getting Started

### Prerequisites

- Node.js 18.18 or newer
- npm (included with Node.js)

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd amaze-qbank

# Install dependencies
npm install
```

### Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in a browser.

The development server supports hot reloading. Changes under `app/`, `components/`, or `lib/` are reflected in the browser as you edit.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create an optimized production build |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint across the project |

## Project Structure

```text
app/
  admin/             Moderation queue page
  submit/            Question-paper submission page
  layout.tsx         Root layout, metadata, header, footer, theme provider
  page.tsx           Main paper library page
  globals.css        Global tokens, theme variables, and base styles
components/          Reusable UI components and CSS Modules
lib/
  mock-data.tsx      Courses, papers, and moderation queue data
  question-bank-options.ts
                     Shared exam, semester, status, and filter constants
public/              Static images and icons
next.config.ts       Next.js configuration
tsconfig.json        TypeScript configuration
eslint.config.mjs    ESLint configuration
```

Use the `@/*` TypeScript path alias to import project modules from the repository root.

## Current Data Model

Mock course, paper, and moderation data is defined in [lib/mock-data.tsx](lib/mock-data.tsx). Shared option types are defined in [lib/question-bank-options.ts](lib/question-bank-options.ts).

The prototype currently assumes:

- Each paper belongs to a course with a course code and regulation
- Exam types include CAT-I, CAT-II, FAT, and Quiz
- Semesters include Fall and Winter
- Submission links must use HTTPS
- Moderation statuses are Pending, Approved, and Rejected

The submission and moderation pages use React state, so changes are lost when the page is refreshed. Paper links in the mock data are placeholder URLs.

## Submission Requirements

The submission form requires:

- Paper title
- Course
- Exam type
- Semester
- Academic year
- A valid HTTPS sharing URL

Additional notes are optional. The form also warns against submitting lab-only or project-only assessments.

Before a production submission is enabled, connect the form to validated storage or API endpoints and implement authentication, file/link scanning, duplicate detection, and moderation permissions.

## Theme and Storage

The theme provider stores the selected light or dark theme in browser `localStorage` under `amaze-theme`. The server-rendered layout includes `suppressHydrationWarning` to avoid mismatches while the saved theme is applied.

## Production Build

```bash
npm run build
npm run start
```

The production build should be served from Node.js or deployed to a platform that supports Next.js server output.

## Environment Variables

No environment variables are currently required for the mock frontend. If backend services or deployment integrations are added, document their names and provide an `.env.example` file while keeping secrets out of source control.

## Contributing

1. Create a feature or fix branch.
2. Follow the existing TypeScript, React, CSS Module, and file naming patterns.
3. Keep mock data and shared constants typed.
4. Run `npm run lint` and `npm run build` before opening a pull request.
5. Use clear commit messages and explain any new environment requirements.

## License

No license has been declared. Add a `LICENSE` file before using or distributing this project outside the repository's intended team.
