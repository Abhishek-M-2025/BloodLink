# BloodLink

**Connecting Blood Donors. Saving Lives.**

BloodLink is a polished, lightweight, submission-ready **frontend-only** blood donation and emergency request coordination demo — built with **React, Vite, TypeScript, Tailwind CSS, Framer Motion, Recharts, Leaflet (OpenStreetMap)** and **browser `localStorage`**, deployed on **AWS Amplify Hosting** (the only AWS service required).

---

## Architecture Overview

- **Frontend:** React 19, Vite 6, TypeScript 5, Tailwind CSS 3, Framer Motion, Lucide React
- **Visualizations & Maps:** Recharts (`BarChart`, `PieChart`), Leaflet + OpenStreetMap
- **Persistence:** Client-side `localStorage` (`src/services/localStore.ts`) with safe JSON parsing, duplicate prevention, unique IDs, and cross-tab sync
- **Hosting:** **AWS Amplify Hosting** only — no DynamoDB, AppSync, Amplify Gen 2 backend, `amplify_outputs.json`, Cognito, Lambda, SNS, or S3 required

---

## Demo Mode & Fictional Dataset

- **Status:** `Demo Mode Active — Data is stored locally in this browser.`
- **14 Fictional Donors** (`src/data/demoData.ts`) covering all 8 blood groups (`A+`, `A−`, `B+`, `B−`, `AB+`, `AB−`, `O+`, `O−`) across Meerut, Delhi, Noida, Ghaziabad, Gurugram, Lucknow, Jaipur, and Dehradun.
- **9 Fictional Blood Requests** across `CRITICAL`, `URGENT`, and `STANDARD` urgencies and all 4 statuses: **Pending**, **Accepted**, **Fulfilled**, and **Cancelled**.
- **Reset Demo Data:** One-click button in the Demo Mode banner restores the original sample dataset.
- **No real personal information** is included in seeded records (`+91 90000 00XXX`, `*.demo@example.invalid`).

---

## Key Working Features

- **Donor Registration (`/donate`)** — Validated form with duplicate detection, persists immediately to `localStorage`.
- **Find Donors (`/find-donors`)** — Search/filter by blood group, city, area, and availability; toggle availability or delete records.
- **Blood Requests (`/blood-requests`)** — Create, filter, sort by urgency, update status (`Pending` → `Accepted` → `Fulfilled` → `Cancelled`), delete requests, and copy/WhatsApp-share emergency briefs.
- **Emergency Request Tracker (`/#tracker` & `/blood-requests?code=...`)** — Live local lookup with timeline events and quick sample tracking code chips (`BL-2026-M8R4K`, `BL-2026-N2K7Q`, `BL-2026-G4H2L`, `BL-2026-D8N5Z`).
- **Live localStorage Dashboard & Charts** — 4 KPI cards (`Registered Donors`, `Active Blood Requests`, `Available Blood Groups`, `Cities Covered`), Blood Group Bar Chart, and Request Status Donut Chart.
- **Interactive Maps (Leaflet + OpenStreetMap)** — City-level Donor Distribution Map and active Blood Request Map driven by the same `localStorage` dataset.
- **Smart Suggestions** — Rule-based matching for requesters and donors over local records.
- **Visual Storytelling & UX** — Fast ~2.25s red velvet curtain intro (`sessionStorage`, Skip Intro), balanced Crimson + Soft Ice Blue Hero, Bento Feature Showcase (`Sample UI`), scroll-growing **Tree of Life**, opening **Donation Hope Box**, 4-step **How It Works**, **Human Story** photo cards, **Compatibility Guide**, **FAQ**, and **Back-to-Top** button.

---

## Local Development (Windows PowerShell)

```powershell
cd D:\BloodLink
npm install
npm run dev
```

Open `http://localhost:5173`.

### Validation & Production Build

```powershell
npx tsc --noEmit
npm run build
npm run preview
```

---

## AWS Amplify Hosting Deployment (`amplify.yml`)

Frontend-only deployment — no backend pipeline, DynamoDB tables, `amplify_outputs.json`, or backend IAM deployment permissions needed:

```yaml
version: 1
frontend:
  phases:
    preBuild:
      commands:
        - npm ci --cache .npm --prefer-offline
    build:
      commands:
        - npm run build
  artifacts:
    baseDirectory: dist
    files:
      - '**/*'
  cache:
    paths:
      - .npm/**/*
      - node_modules/**/*
```

In **AWS Amplify Console → Hosting → Rewrites and redirects**, add an SPA rewrite rule (`200 (Rewrite)` → `/index.html`) so direct visits/refreshes on `/find-donors`, `/blood-requests`, `/donate`, and `/about` load cleanly.

---

## Medical & Emergency Disclaimer

BloodLink does **not** collect, test, store, or supply blood and does not verify blood groups or donor eligibility. All medical screening, collection, testing, cross-matching, and transfusion must be handled by authorized medical professionals at licensed hospitals or blood banks.

For urgent or life-threatening emergencies, contact hospitals, emergency services, and licensed blood banks directly.
