# 🧩 Quality Health Dashboard
### Interactive Root Cause Analysis (RCA) Heatmap for Software Quality

> An interactive engineering dashboard that visualizes software defects by **Epic** and **Root Cause Analysis (RCA)** using a heatmap-inspired tile visualization.
>
> Instead of counting bugs in tables or traditional charts, every bug is represented as **one interactive tile**, allowing engineering leaders to immediately understand both the **quantity** and **nature** of quality issues.

---

# ✨ Vision

Traditional QA dashboards answer:

> "How many bugs do we have?"

This dashboard aims to answer a more valuable question:

> **"Why are we getting these bugs?"**

The dashboard shifts the conversation from **bug counting** to **quality intelligence**.

---

# 🎯 Objectives

- Provide an executive-friendly software quality overview.
- Visualize Root Cause Analysis (RCA) distribution.
- Quickly identify problematic Epics.
- Highlight recurring engineering patterns.
- Allow direct navigation to Jira tickets.
- Reduce time spent searching through Jira dashboards.

---

# 💡 Core Concept

Each **Epic** is displayed as a horizontal row.

Instead of a continuous stacked bar, each bug is represented by **one colored square (tile)**.

```
Checkout Redesign (18 Bugs)

🟨 🟨 🟨 🟧 🟧 🟧 🟧 🟪 🟪 🟪 🟪 🟥 🟥 🟥 🩷 🩷 🟦 🟦
```

Each tile represents:

- exactly **1 Jira Bug**
- its RCA category
- an interactive element

This creates a visualization similar to:

- GitHub Contribution Graph
- Latency Heatmaps
- Grafana
- Datadog
- Kibana

---

# 🎨 Legend

## Priority Legend

| Priority | Colour |
|----------|--------|
| Critical | � Red |
| High | � Orange |
| Medium | � Yellow |
| Low | 🟩 Green |

## RCA Codes

| Code | Meaning | Text Colour |
|------|---------|-------------|
| BC | Buggy Code | Black |
| DI | Design Issue | Black |
| MTC | Missed Test Case | Black |
| MREQ | Missed Requirement | Black |
| SF | Security Flaw | Black |
| FAT | Flaky Automation Test | Black |
| NC | Not Classified (Closed bugs only) | Red |

---

# 📊 Dashboard Layout

```
--------------------------------------------------------------

Quality Health Dashboard

Environment [ All ▼ ]   Affected Version [ All ▼ ]   Sort By [ Default ▼ ]

--------------------------------------------------------------

Total Bugs      Open Bugs    Closed Defects    Production Bugs    Security Bugs
30              20           10                8                  6

--------------------------------------------------------------

Priority Legend:  🟥 Critical  🟧 High  🟨 Medium  🟩 Low
RCA Codes: BC  DI  MTC  MREQ  SF  FAT  NC

--------------------------------------------------------------

🔴 OPEN Bugs                ✅ CLOSED Defects

COMMPORTAL-0000             COMMPORTAL-0000
� BC  🟨 MREQ  � SF       � MTC  � NC

COMMPORTAL-0001             COMMPORTAL-0001
� BC  � DI  🟥 SF          � SF  � FAT  � NC

COMMPORTAL-0002             COMMPORTAL-0002
� MREQ  � DI               � DI  � SF

--------------------------------------------------------------
```

Each tile background colour represents the **bug priority (severity)**.
RCA abbreviations are displayed as black text on a white background inside the tile.
For closed bugs without a defined RCA, the tile shows **NC** in red text on a white background.

---

# 🧩 Why Tiles Instead of Bars?

Traditional stacked bars represent aggregated values.

```
████████████████████
```

The proposed visualization represents each bug individually.

```
🟨 🟨 🟨 🟧 🟧 🟥 🟥 🟪
```

Advantages:

- Every tile represents one real bug.
- Easier to estimate volume visually.
- More interactive.
- More memorable.
- Similar to engineering monitoring tools.

---

# 🖱 Interactive Features

## Hover Tile

Hovering a tile displays a quick summary.

```
BUG-421

Checkout coupon issue

Medium Defect

Production

Open
```

---

## Click Tile

Clicking a tile opens a modal.

```
-------------------------------------

BUG-421

Summary

Checkout coupon not applied

Priority

High

Status

Open

Epic

Checkout Redesign

Environment

Production

Assignee

John

Created

12 Jul 2026

[ Open Jira ↗ ]

-------------------------------------
```

Selecting **Open Jira** launches the Jira issue in a new browser tab.

---

# 🎛 Dashboard Filters

- Environment
    - All
    - Development
    - SIT
    - UAT
    - Production

- Affected Version
    - Web SIT 1.0.0.0
    - Web UAT 1.0.0.0
    - Web PROD BETA 1.0.0.0
    - Strapi Backend 0.0.3.2
    - Mobile SIT 1.0
    - Mobile UAT 1.0
    - Mobile PROD BETA 1.0
    - Mobile PROD BETA 2.0

- Sort By
    - Default
    - Priority (High to Low)
    - Priority (Low to High)
    - Date (Newest First)
    - Date (Oldest First)

---

# 📈 Executive Summary Cards

```
30
Total Bugs

20
Open Bugs

10
Closed Defects

8
Production Bugs

6
Security Bugs
```

---

# 🔍 Sorting Options

Sort bugs by:

- Default
- Priority (High to Low)
- Priority (Low to High)
- Date (Newest First)
- Date (Oldest First)

---

# ✨ Visual Behaviours

## Page Load Animation

Tiles animate into view.

```
□ □ □ □ □ □

⬇

■ ■ ■ ■ ■ ■
```

---

## Hover Effect

Hovered tile enlarges slightly.

Neighbouring tiles dim.

---

## Hover Dimming

Hovering one tile slightly enlarges it and dims neighbouring tiles.

This makes it easier to focus on one specific defect while keeping context visible.

---

# 📌 Why This Dashboard Is Different

Most QA dashboards answer:

- How many bugs?
- Which sprint?
- Which assignee?

This dashboard instead answers:

- Why are defects happening?
- Which Epics suffer from automation debt?
- Which modules have requirement gaps?
- Which areas contain security risks?
- Where should engineering effort be invested?

---

# 🚀 Potential Future Enhancements

## Drill-down View

Expand an Epic to display individual Jira issues grouped by RCA.

---

## Trend Analysis

Compare RCA distribution over time.

```
Sprint 12

🟨🟨🟨🟧🟧🟥

Sprint 13

🟨🟧🟥🟥🟥
```

---

## Time Filter

- Last 7 days
- Last Sprint
- Last Release
- Custom Date Range

---

## Dark Mode

Optimized for engineering teams.

Dark background allows RCA colours to stand out clearly.

---

## Export

- PNG
- PDF
- CSV

---

# 🛠 Technology Stack

- React 18
- Vite
- TailwindCSS
- Lucide React
- Jira REST API

The dashboard uses a component-based architecture with shared utilities for colour mapping, class joining, and data processing.

---

# 📂 Project Structure

```
quality-health-dashboard-GT/

│
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── package.json
│
├── src/
│   ├── main.jsx
│   ├── index.css
│   ├── App.jsx
│   ├── utils/
│   │   ├── cn.js
│   │   └── rcaColors.js
│   ├── components/
│   │   ├── AffectedVersionFilter.jsx
│   │   ├── BugDetailModal.jsx
│   │   ├── EnvironmentFilter.jsx
│   │   ├── EpicRow.jsx
│   │   ├── PrioritySort.jsx
│   │   ├── RcaLegend.jsx
│   │   ├── SummaryCards.jsx
│   │   ├── Tile.jsx
│   │   └── TileTooltip.jsx
│   └── data/
│       └── sampleData.json
│
├── Quality Health Dashboard Concept.md
└── README.md
```

---

# 🎯 Philosophy

> **Every tile tells a story.**

Traditional dashboards summarize defects.

This dashboard visualizes **software quality health** by making every defect visible, interactive, and traceable back to its Root Cause Analysis.

The goal is not simply to report bugs—but to help engineering teams identify patterns, prioritize improvements, and continuously improve software quality.