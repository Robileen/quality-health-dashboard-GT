# Automation Coverage

## Overview

The **Automation Coverage** page is a companion view to the [Quality Health Dashboard](Quality%20Health%20Dashboard%20Concept.md). While the Quality Health Dashboard visualises bugs and root causes for each Epic, the Automation Coverage page focuses on **test automation health across WEB, MOBILE, and API platforms**.

This page helps engineering teams see, for each platform and feature, how test cases are split between automated and manual execution, how many passed or failed, and which failures need triage or bug/RCA follow-up.

---

## What It Shows

The Automation Coverage page is available at:

```
http://localhost:5173/automation-coverage
```

### Filters

Two filters at the top of the page scope all summary cards, feature bars, and Please Check sections. Neither filter has an `All` option — the dashboard always renders a single, well-defined slice of data.

| Filter | Description |
|--------|-------------|
| **Nightly Run Date** | Select a specific nightly run date. The page defaults to the latest run on load. |
| **Environment** | Select `SIT`, `UAT`, or `PROD`. The page defaults to `SIT` on load. |

### Summary Cards

A set of cards displays the overall test automation health for the selected date and environment:

| Card | Description |
|------|-------------|
| **Total TCs** | Total number of test cases across all platforms. |
| **Auto Pass** | Automated test cases that passed. |
| **Manual Pass** | Manual test cases that passed. |
| **Failed** | Total failed test cases (automated + manual). |
| **Not Executed** | Test cases that were not executed. |

### Platform Sections (WEB / MOBILE / API)

Each platform has its own section. The platform heading shows the filtered total, e.g.:

```
WEB (120 TCs)
MOBILE (95 TCs)
API (80 TCs)
```

Each platform section is split into two columns.

#### Feature Coverage Bars

The left column lists features for that platform. Each feature card shows:

- **Feature name and count** (e.g. `NoticeBoard (14 TCs)`).
- A **segmented horizontal bar** out of 100% with:
  - **Automated Pass** — neon green (`bg-green-400`)
  - **Manual Pass** — light green (`bg-green-200`)
  - **Automated Fail** — neon red (`bg-red-500`)
  - **Manual Fail** — light red (`bg-red-300`)
  - **Not Executed** — grey (`bg-gray-600`)
- A **legend** showing counts for each segment.
- A **pipeline link** at the right end of the card.

The count and bar are computed for the currently selected date and environment.

#### Please Check

The right column is a scrollable card that lists all **failed** test cases for that platform and the selected filters.

| Failure Type | Details Shown |
|--------------|---------------|
| **Automated Fail** | Test case name, feature, triage reason, and a link to the pipeline output. |
| **Manual Fail** | Test case name, feature, linked bug ticket, RCA, and a link to the Jira / RCA ticket. |

If no failures match the filters, a `No failures for selected filters.` message is shown.

---

## Data Model

Automation coverage data lives in `src/data/sampleData.json` under the `coverage` key.

```json
{
  "coverage": {
    "environments": ["SIT", "UAT", "PROD"],
    "runDates": ["2026-07-24", "2026-07-23", "2026-07-22"],
    "platforms": [
      {
        "name": "WEB",
        "pipelineLink": "...",
        "features": [
          {
            "id": "noticeboard",
            "name": "NoticeBoard",
            "pipelineLink": "...",
            "testCases": [
              {
                "id": "TC-W-S-NB-D0-001",
                "name": "NoticeBoard SIT 2026-07-24 automated 1",
                "type": "automated",
                "status": "Pass",
                "environment": "SIT",
                "runDate": "2026-07-24",
                "pipelineOutputLink": "",
                "triageReason": "",
                "bugTicket": null,
                "bugUrl": null,
                "rca": null
              }
            ]
          }
        ]
      }
    ]
  }
}
```

### Coverage object

- `environments` — list of environments available in the filter.
- `runDates` — list of nightly run dates available in the filter.
- `platforms` — list of platforms. Each platform has a `name`, `pipelineLink`, and an array of `features`.

### Feature object

- `id` — short feature identifier.
- `name` — human-readable feature name.
- `pipelineLink` — URL to the platform/feature pipeline.
- `testCases` — array of test cases.

### Test case object

- `id` — test case identifier.
- `name` — human-readable test case title.
- `type` — `automated` or `manual`.
- `status` — `Pass`, `Fail`, or `Not Executed`.
- `environment` — environment the test was run in (`SIT`, `UAT`, `PROD`).
- `runDate` — nightly run date the test was executed.
- `pipelineOutputLink` — link to the pipeline output for failed automated cases.
- `triageReason` — triage reason for failed automated cases.
- `bugTicket` — linked bug ticket ID for failed manual cases.
- `bugUrl` — Jira URL for the linked bug.
- `rca` — root cause analysis for the linked bug.

### Dummy data generation

The sample data is generated so that each feature has its own test cases for every `environment` × `runDate` combination. The number of test cases per feature grows with newer dates, ranging from `8` on the oldest date to `20` on the latest date. This gives each environment its own independent metadata and makes the dashboard feel like a real, growing test suite.

---

## Why This Page Exists

The Automation Coverage page complements the Quality Health Dashboard by answering a different question:

> **"Are we testing each platform and feature well enough, and how much of that testing is automated, passing, or failing?"**

By pairing the two pages, teams can:

- Identify platforms and features with high failure counts.
- Prioritise automation and triage efforts where manual and failed coverage is highest.
- Quickly link failed automated runs to pipeline outputs for investigation.
- Trace failed manual test cases to bug tickets and RCAs.

---

## Navigation

A shared navigation bar at the top of the application lets users switch between pages:

- **Quality Health** — `http://localhost:5173/quality-health-dashboard`
- **Automation Coverage** — `http://localhost:5173/automation-coverage`

Both pages use the same dark theme, TailwindCSS styling, and React component architecture.

---

## Technology Stack

- React 18
- Vite
- TailwindCSS
- Lucide React

The page is implemented in `src/pages/AutomationCoverage.jsx`.
Reusable components live in `src/components/FeatureBar.jsx` and `src/components/PleaseCheckSection.jsx`.
Data is generated and stored in `src/data/sampleData.json`.
