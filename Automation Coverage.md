# 🤖 Automation Coverage

## Overview

The **Automation Coverage** page is a companion view to the [Quality Health Dashboard](Quality%20Health%20Dashboard%20Concept.md). While the Quality Health Dashboard visualises the bugs and root causes for each Epic, the Automation Coverage page focuses on the **test case maturity** of each Epic.

This page helps engineering teams identify which Epics are well-covered by automated tests and which still rely heavily on manual testing or have gaps that are not covered at all.

---

## What It Shows

The Automation Coverage page is available at:

```
http://localhost:5173/automation-coverage
```

### Summary Cards

At the top of the page, a set of cards displays the overall test automation health:

| Card | Description |
|------|-------------|
| **Total Test Cases** | Total number of test cases across all Epics. |
| **Automated** | Number of test cases that are already automated. |
| **Coverage** | Percentage of all test cases that are automated. |
| **Not Covered** | Number of test cases that have no coverage. |

### Epic Coverage Bars

Each Epic is shown with a segmented progress bar that visualises the distribution of test case statuses:

- 🟢 **Automated** — Green segment
- 🟡 **Manual** — Yellow segment
- 🔴 **Not Covered** — Red segment

The percentage and fraction of automated tests are shown next to each Epic name.

### Coverage Filter

Users can filter Epics by automation coverage level:

- **All** — Show all Epics.
- **High (≥70%)** — Show only Epics with strong automation.
- **Medium (40-69%)** — Show Epics with moderate automation.
- **Low (<40%)** — Show Epics that are poorly automated or not covered.

### Release Filter

Each test case has a `release` value derived from the Jira **Affected Version / Label** data. Users can filter the page by a specific release to see which Epics and test cases are scoped to that release:

- **All** — Show test cases across all releases.
- Any specific release (e.g., `Web PROD BETA 1.0.0.0`, `Mobile SIT 1.0`, `Strapi Backend 0.0.3.2`).

When a release is selected:
- Summary cards update to reflect only the selected release.
- Epic coverage bars and test case lists show only test cases in that release.

### Test Case Lists

Below the coverage bars, each Epic has a card that lists its individual test cases and their current status:

| Status | Indicator |
|--------|-----------|
| Automated | Green checkmark |
| Manual | Yellow circle |
| Not Covered | Red cross |

### Nightly Regression Runs

A dedicated section at the bottom of the page shows the results and failure reasons from nightly regression runs:

| Card / Control | Description |
|---|---|
| **Total Runs** | Number of nightly regression runs in the selected date range. |
| **Pass Rate** | Percentage of passing runs. |
| **Passed** | Count of passing runs. |
| **Failed** | Count of failing runs. |
| **Date Range** | Filter for last 7, 14, or 30 days, or all time. |
| **Failure Category** | Filter failures by category such as `Test Code / Flaky`, `Network / Timeout`, `Auth / Permission`, etc. |
| **Failure Breakdown** | Bar chart showing how failures are distributed across categories. |
| **Recent Failures** | Table of recent failed runs with date, feature, epic, category, and **Triage Logs**. |

#### Auto-Categorization and Triage Logs

When a run fails, the UI:

1. **Auto-categorizes** the failure by scanning the `reason` text for known keywords (e.g., `locator` → `Test Code / Flaky`, `timeout` → `Network / Timeout`, `token` → `Auth / Permission`).
2. Generates a **Triage Logs** column in the `Recent Failures` table. Each row shows how many triage steps are available.
3. Shows a detailed triage modal when a row is clicked. The modal lists the commands that were run to validate the failure and confirms whether the auto-detected category matches the confirmed category.

This helps engineers quickly see the evidence behind a failure instead of re-investigating from scratch.

---

## Data Model

Automation coverage data lives in `src/data/sampleData.json` under the `testCases` key:

```json
{
  "testCases": {
    "epics": [
      {
        "id": "COMMPORTAL-0000",
        "name": "COMMPORTAL-0000 AI Translation of Dynamic Contents",
        "total": 24,
        "automated": 16,
        "testCases": [
          { "id": "TC-001", "name": "Translate dynamic product names", "status": "Automated" },
          { "id": "TC-002", "name": "Handle unsupported locales", "status": "Manual" },
          { "id": "TC-003", "name": "Cache invalidation after content update", "status": "Automated" }
        ]
      }
    ]
  }
}
```

Each Epic object contains:

- `id` — short Epic identifier
- `name` — full Epic name
- `total` — total number of test cases
- `automated` — number of automated test cases
- `testCases` — array of individual test cases

Each test case has:

- `id` — test case identifier
- `name` — human-readable test case title
- `status` — one of `Automated`, `Manual`, or `Not Covered`
- `release` — the release / affected version this test case belongs to (e.g., `Web PROD BETA 1.0.0.0`, `Mobile SIT 1.0`, `Strapi Backend 0.0.3.2`)

Nightly regression data lives under `nightlyRuns`:

```json
{
  "nightlyRuns": {
    "failureCategories": ["Test Code / Flaky", "Network / Timeout", "Auth / Permission"],
    "runs": [
      {
        "date": "2026-07-24",
        "feature": "Universal Links",
        "epic": "COMMPORTAL-0001 DeepLinks",
        "result": "Fail",
        "failureCategory": "Test Code / Flaky",
        "reason": "Locator changed after UI refactor"
      }
    ]
  }
}
```

Each run has:

- `date` — the date the nightly run executed
- `feature` — the core feature under test
- `epic` — the Epic the feature belongs to
- `result` — `Pass` or `Fail`
- `failureCategory` — one of the defined failure categories
- `reason` — a short description of why the run failed

---

## Why This Page Exists

The Automation Coverage page complements the Quality Health Dashboard by answering a different question:

> **"Are we testing these Epics well enough, and is that testing automated?"**

By pairing the two pages, teams can:

- Identify Epics with high bug counts and low test coverage.
- Prioritise automation efforts where manual and missing coverage is highest.
- Track improvement in test automation maturity over time.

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

The page is implemented in `src/pages/AutomationCoverage.jsx` and routed through `src/Router.jsx`.
