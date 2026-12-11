# CarePulse Risk AI (`carepulse-risk-ai`)

Real-time AI-powered patient risk monitoring and clinical decision support platform for hospitals.

## Features

- **Landing & Auth Views:** Product overview (`/`), Sign In (`/login`), and Registration (`/register`)
- **Clinical Ward Dashboard (`/dashboard`):** Live ward KPIs, admission/discharge trends, risk distribution, model accuracy, and active high-risk alerts
- **Patient Management (`/patients`, `/patients/new`, `/patients/$id`, `/patients/$id/edit`):** Patient directory, vitals tracking, detailed patient view, and create/edit forms
- **Risk Predictions (`/predictions`):** AI-assisted patient deterioration risk forecasting
- **Alert Center (`/alerts`):** Severity-filtered clinical alerts with resolution tracking
- **AI Insights (`/ai-insights`):** Model monitoring, SHAP feature attribution, patient clustering, and system health
- **Administration (`/roles`, `/settings`):** Role-based access management and light/dark theme settings

## Project Structure

```text
carepulse-risk-ai/
├── .env.example                 # Environment variable template
├── package.json                 # Dependencies and scripts
├── vite.config.ts               # Vite + TanStack Start + Nitro configuration
└── src/
    ├── backend/                 # Server-only backend layer
    │   ├── api/
    │   │   └── example.functions.ts  # Typed TanStack Start server functions (createServerFn)
    │   ├── config.server.ts     # Server-only environment config (never bundled to client)
    │   ├── error-capture.ts     # Out-of-band SSR error capture
    │   └── error-page.ts        # Fallback HTML error page
    ├── components/              # Frontend UI & layout components
    │   ├── dashboard/           # Domain cards, badges, stat cards, patient forms
    │   ├── layout/              # AppLayout, Sidebar, Topbar
    │   └── ui/                  # Reusable Radix/shadcn UI primitives
    ├── hooks/                   # Custom React hooks
    ├── lib/                     # Client/shared helpers, theme provider, mock data
    ├── routes/                  # TanStack Router file-based frontend pages
    ├── router.tsx               # Client/SSR router initialization
    ├── server.ts                # SSR server entry
    ├── start.ts                 # Server request middleware
    └── styles.css               # Tailwind CSS v4 theme tokens & utilities
```

### Extending the Backend

- Add typed backend endpoints inside `src/backend/api/*.functions.ts` using `createServerFn` and Zod validators.
- Keep database clients, API secrets, and external service SDKs inside `src/backend/*.server.ts` so Vite excludes them from browser bundles.
- Copy `.env.example` to `.env` when connecting an external database or REST/Python AI backend via `API_BASE_URL`.

## Getting Started

### Prerequisites

- Node.js 20+ (tested on Node v22)
- npm 10+

### Installation & Running

```bash
npm install
cp .env.example .env   # optional
npm run dev
```

The development server starts on `http://localhost:3000` by default (use `npm run dev -- --port 3001` to choose a different port).

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start Vite + TanStack Start development server |
| `npm run build` | Build production client and Nitro SSR server bundle into `.output/` |
| `npm run preview` | Preview the production Nitro build locally |
| `npm run lint` | Run ESLint across the codebase |
| `npm run format` | Format source files with Prettier |
| `npx tsc --noEmit` | Run TypeScript typechecking |

