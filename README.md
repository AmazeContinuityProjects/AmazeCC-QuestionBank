<div align="center">

# Amaze QBank

### Past papers, easier to find.

A student-led question-paper archive for VIT Chennai theory courses. Search the collection, explore a submission preview, and see how paper moderation could work.

[![Next.js](https://img.shields.io/badge/Next.js-15-000000?logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![CSS Modules](https://img.shields.io/badge/Styles-CSS%20Modules-264DE4?logo=cssmodules&logoColor=white)](https://nextjs.org/docs/app/getting-started/css)
[![ESLint](https://img.shields.io/badge/Linting-ESLint-4B32C3?logo=eslint&logoColor=white)](https://eslint.org/)

</div>

> **Prototype:** This is a frontend demonstration. Archive and moderation records use mock data; submissions are not uploaded, sent to admins, or saved to a database.

## ✨ Highlights

- **Find papers:** Search by course code, subject, exam type, or academic year; filter by course, exam, and semester.
- **Browse your way:** Sort by latest year or course code.
- **Preview contributions:** Enter paper details and an HTTPS sharing link to preview a submission locally.
- **Explore moderation:** Filter mock submissions and try the approve, reject, and reset actions.
- **Choose a theme:** Switch between light and dark modes.
- **Use on any screen:** Responsive layouts support desktop and mobile.

## 🖥️ Screenshots & Demo

There is no hosted demo or application screenshot in the repository yet. To explore the current UI, start the app locally and visit:

| Page | Local route |
| --- | --- |
| Landing page | [http://localhost:3000/](http://localhost:3000/) |
| Paper archive | [http://localhost:3000/papers](http://localhost:3000/papers) |
| Submission form and preview | [http://localhost:3000/submit](http://localhost:3000/submit) |
| Moderation queue (admin only, not linked publicly; no login yet) | [http://localhost:3000/admin](http://localhost:3000/admin) |

The submission preview is local only; nothing is uploaded or sent to an administrator.

## 🧰 Tech Stack

| Technology | Use |
| --- | --- |
| [Next.js 15](https://nextjs.org/) App Router | Application framework and routes |
| [React 19](https://react.dev/) | UI components |
| [TypeScript](https://www.typescriptlang.org/) | Type-safe application code |
| [CSS Modules](https://nextjs.org/docs/app/getting-started/css) | Component-scoped styling |
| [Lucide React](https://lucide.dev/) | Icons |
| ESLint 9 | Next.js Core Web Vitals and TypeScript lint rules |

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18.18 or newer
- npm (included with Node.js)

### 1. Clone the repository

```bash
git clone https://github.com/AmazeContinuityProjects/AmazeCC-QuestionBank.git
cd AmazeCC-QuestionBank
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The development server supports hot reloading as you edit files in `app/`, `components/`, and `lib/`.

## 📜 Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run lint` | Run ESLint across the project |
| `npm run build` | Create an optimized production build |
| `npm run start` | Serve the production build |

To test a production build:

```bash
npm run build
npm run start
```

## 🗂️ Project Structure

```text
app/
  (landing)/         Landing page at / with a logo-only header
  (public)/          Public app: papers/ and submit/
  (admin)/           Moderation queue at /admin
  layout.tsx         Root layout, metadata, background, theme provider
  globals.css        Global styles, design tokens, and theme variables
components/          Reusable UI components and CSS Modules
lib/
  mock-data.tsx      Mock courses, papers, and moderation queue
  question-bank-options.ts
                     Shared exam, semester, status, and filter options
public/              Static images and icons
next.config.ts       Next.js configuration
tsconfig.json        TypeScript configuration
eslint.config.mjs    ESLint configuration
```

Use the `@/*` TypeScript path alias to import modules from the repository root.

## 📚 Data & Prototype Notes

Mock courses, papers, and moderation records are defined in [lib/mock-data.tsx](lib/mock-data.tsx); shared options and types are in [lib/question-bank-options.ts](lib/question-bank-options.ts).

- Papers belong to a course with a course code and regulation.
- Paper exam types are CAT-I, CAT-II, FAT, and Quiz. Submissions also allow Other.
- Semesters are Fall and Winter; moderation statuses are Pending, Approved, and Rejected.
- The submission form requires a title, course, exam type, semester, academic year, and valid HTTPS sharing URL. An additional note is optional.
- Form and moderation interactions use in-memory React state and reset on refresh. Paper and submission links in mock data are placeholders.
- The selected theme is stored in browser `localStorage` under `amaze-theme`.
- No environment variables or backend services are currently required.

Before enabling real submissions, connect validated storage or API endpoints and implement authentication, file/link scanning, duplicate detection, and moderation permissions.

## 🤝 Contributing

1. Create a branch for your feature or fix.
2. Follow the existing TypeScript, React, CSS Modules, and naming conventions.
3. Keep shared data and options typed.
4. Run `npm run lint` and `npm run build` before opening a pull request.
5. Document any new environment requirements; keep secrets out of source control.

## 📄 License

No license has been declared. Add a `LICENSE` file before using or distributing this project outside its intended team.
