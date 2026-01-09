# SafeDep — Public Package Scan Report (SWE-FE Intern)

Next.js 16 application that renders a public scan report for open-source package versions using SafeDep APIs (Insights + Malysis), matching the provided Figma design.

## Tech Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS + shadcn/ui
- Next.js Server Actions (data fetch on server)
- SafeDep APIs via ConnectRPC

---

## Local Setup

### Prerequisites

- Node.js 20+ recommended
- npm (or your preferred package manager)

### 1 Clone

```bash
git clone <YOUR_PUBLIC_REPO_URL>
cd <YOUR_REPO_FOLDER>
```

### 2.Configure Buf npm registry (required)

This project uses SafeDep API client packages under the @buf scope, which are served from Buf’s registry (not npmjs).

Create `web/.npmrc` with the following content:

```bash
@buf:registry=https://buf.build/gen/npm/v1
```

### 3 Install dependencies

```bash
cd web
npm install
```

### 4. Add environment variables

Create `web/.env.local`:

```bash
SAFEDEP_API_KEY=your_api_key_here
SAFEDEP_TENANT_ID=your-team-yourorg.safedep.io
SAFEDEP_API_BASE_URL=https://api.safedep.io
```

Getting Tenant ID + API Key

Create a SafeDep account at app.safedep.io and generate an API key under Settings then API Keys, or

Use CLI onboarding: vet cloud quickstart

Run the app From the web/ directory:

```bash

 npm run dev
```

Open: [http://localhost:3000](http://localhost:3000)

The home page includes clickable “Quick examples” that route to report pages.

### Usage

Report Route

The report page is available at:
`/p/{ecosystem}/{name}/{version}`
Examples:

```bash
npm:

/p/npm/express/4.10.5

/p/npm/nextjs/15.5.4

pypi:

/p/pypi/requests/2.31.0

maven (note the : in the name must be URL-encoded):

/p/maven/org.springframework%3Aspring-core/5.3.30
```

The home page generates correct encoded links automatically.

### Data Fetching Behavior

The app fetches data on the server using SafeDep APIs:

Insights: `getPackageVersionInsight`

Malysis: `queryPackageAnalysis`

If data is missing or an API call fails

The app falls back to sample JSON responses located under:

```bash

web/src/mocks/insights-sample.json

web/src/mocks/malysis-sample.json
```

This ensures the UI remains functional even when SafeDep has no data for a package/version.

### Troubleshooting

@buf/... install fails (404)
Make sure web/.npmrc exists and contains:

```bash
@buf:registry=https://buf.build/gen/npm/v1
```

**PostCSS/Tailwind errors**

If you see “Malformed PostCSS Configuration” or “unknown PostCSS plugin”, ensure web/postcss.config.mjs is:

```js
export default {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};
```
