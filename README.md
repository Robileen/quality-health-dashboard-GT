# Quality Health Dashboard

An interactive engineering dashboard that visualizes software defects by **Epic** and **Root Cause Analysis (RCA)** using a heatmap-inspired tile visualization, plus an **Automation Coverage** view for nightly test run results.

Built with React 18, Vite, TailwindCSS, and Lucide React.

---

## Prerequisites

- **Node.js** 18 or newer
- **npm** (bundled with Node.js)

Check your versions:

```bash
node -v
npm -v
```

---

## Running the Preview

### 1. Install dependencies

From the project root:

```bash
npm install
```

### 2. Start the dev server

```bash
npm run dev
```

Vite prints a local URL in the terminal, typically:

```
http://localhost:5173/
```

Open that URL in your browser. The dev server supports hot module reloading, so edits to files under `src/` appear immediately.

### 3. Stop the server

Press `Ctrl + C` in the terminal running the dev server.

---

## Production Preview

To preview the optimized production build instead of the dev server:

```bash
npm run build
npm run preview
```

`npm run build` outputs static assets to `dist/`, and `npm run preview` serves that folder locally (default `http://localhost:4173/`).

---

## Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start the Vite dev server with hot reload |
| `npm run build` | Build the production bundle into `dist/` |
| `npm run preview` | Serve the built `dist/` folder locally |

---

## Pages

The app uses a lightweight client-side router in `src/Router.jsx`. Use the navigation buttons in the top bar to switch between views:

- **Quality Health** — RCA heatmap of open and closed defects (`/quality-health-dashboard`)
- **Automation Coverage** — Nightly automation results by platform and feature (`/automation-coverage`)

The root path `/` renders the Quality Health view by default.

---

## Using the Dashboard

### Filters

- **Environment** — Options are derived from the defect data (`SIT`, `UAT`, `Production`).
- **Affected Version** — Options update automatically to match the selected environment, so a valid combination is always selected.
- **Sort By** — Default, priority, or creation date ordering.

### Tiles

Each colored square represents exactly one defect:

- **Tile color** — Bug priority (Critical / High / Medium / Low)
- **Tile label** — RCA abbreviation (`BC`, `DI`, `MTC`, `MREQ`, `SF`, `FAT`, `NC`)
- **Hover** — Shows a quick summary tooltip
- **Click** — Opens a modal with full defect metadata and a link to Jira

---

## Project Structure

```
quality-health-dashboard-GT/
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── package.json
└── src/
    ├── main.jsx
    ├── Router.jsx
    ├── App.jsx
    ├── index.css
    ├── components/
    ├── pages/
    │   └── AutomationCoverage.jsx
    ├── utils/
    └── data/
        └── sampleData.json
```

---

## Data

The dashboard currently reads from `src/data/sampleData.json`, which contains:

- `bugs` — Defect records used by the Quality Health view
- `coverage` — Environments, run dates, and platform/feature test cases used by the Automation Coverage view

Update this file to change what the dashboard displays. No backend or API key is required to run the preview.

---

## Troubleshooting

**Port already in use** — Vite automatically picks the next free port; check the terminal output for the actual URL. To force a specific port:

```bash
npm run dev -- --port 3000
```

**Blank page or stale assets** — Delete `node_modules` and reinstall:

```bash
rm -rf node_modules
npm install
```

On Windows PowerShell:

```powershell
Remove-Item -Recurse -Force node_modules
npm install
```

**Styles not applying** — Confirm `src/index.css` is imported in `src/main.jsx` and that `tailwind.config.js` includes `./src/**/*.{js,ts,jsx,tsx}` in its `content` array.
