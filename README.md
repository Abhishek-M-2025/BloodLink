# BloodLink

**Connecting Blood Donors. Saving Lives.**

---

## 1. Project Overview

BloodLink is a community blood donation and emergency request coordination platform built with **React, Vite, TypeScript, Tailwind CSS, Framer Motion, Recharts, Leaflet (OpenStreetMap), AWS Amplify Gen 2, and Amazon DynamoDB**.

> **Current Deployment Status:** Local codebase complete; **not yet deployed to AWS**. No `amplify_outputs.json` or live AWS credentials exist in this workspace. All live metrics, charts, maps, and searches display honest zero/empty states until the AWS Amplify Gen 2 backend is deployed.

---

## 2. Problem Statement

During urgent hospital blood requirements, families often rely on fragmented phone chains and social media forwards that expose private phone numbers publicly, lack structured request tracking, and make it hard for voluntary donors to find relevant requests in their city or locality.

---

## 3. Proposed Solution

BloodLink separates public coordination metadata from private contact records while providing fast blood group, city, and area discovery—strictly directing actual screening, collection, testing, and transfusion to licensed hospitals and blood banks.

---

## 4. Key Features

- Balanced **Crimson Red (`#B5122A`) + Soft Ice Blue (`#EAF4FF`) + White (`#FFFFFF`)** editorial hero with realistic healthcare photography and floating non-fake UI badges.
- **BloodLink Live Insights:** 4 live metrics computed strictly from DynamoDB (`Registered Donors`, `Active Blood Requests`, `Available Blood Groups`, `Cities Covered`) with a real API connectivity check timestamp on Refresh.
- **Illustrative Demo / Sample UI Bento Showcase:** Clearly labeled previews (`Illustrative Demo` / `Sample UI`) showing platform workflows without mixing fake data into live statistics or DynamoDB.
- **Symbolic Animations:** Scroll-growing **Tree of Life** SVG illustration and scroll-opening **Donation Hope Box** SVG illustration (visual storytelling only).
- **Analytics Charts (Recharts):** Blood Group Distribution Bar Chart and Blood Request Status Donut Chart powered solely by real backend records.
- **Interactive Maps (Leaflet + OpenStreetMap):** City-level Donor Distribution Map and safe city/area Blood Request Map (no paid API keys, no fake markers).
- **Rule-Based Smart Suggestions:** Potential matches for requesters and donors using real records only.
- **Blood Group Compatibility Guide:** Interactive ABO/Rh educational matrix with medical disclaimer.
- **Human Connection Section:** 4 realistic healthcare & community photographs with zero fictional testimonials.
- **Sticky scroll-aware Navbar**, **Back-to-Top** button, **FAQ Accordion**, fast ~2.25s red velvet curtain intro (`sessionStorage`, Skip Intro), and reduced-motion support.

---

## 5. Donor Registration Workflow

1. Visitor opens `/donate` (no login required).
2. Fills name, blood group, city, area, mobile number, optional email, optional last donation date, availability, and consent checkbox.
3. Client validates inputs (`src/utils/validation.ts`).
4. `registerDonor()` writes:
   - Non-sensitive directory entry to `DonorProfile` (display initial only, blood group, city, area, availability, non-sensitive month/interval).
   - Private contact info (`fullName`, `mobileNumber`, `email`, exact `lastDonationDate`, consent timestamp) to write-only `DonorPrivateContact`.

---

## 6. Emergency Blood Request Workflow

1. Visitor opens `/blood-requests?action=new`.
2. Submits requester name, blood group, units (1–20), city, area, hospital/blood bank name, urgency (`STANDARD`, `URGENT`, `CRITICAL`), required date, private contact info, and optional non-sensitive notes.
3. `createBloodRequest()` generates a tracking code (`BL-YYYY-XXXXX`) and writes:
   - Public record to `BloodRequest` (`status: PENDING`).
   - Private contact record to write-only `BloodRequestPrivateContact`.

---

## 7. Donor Search and Filtering

On `/find-donors`, users filter consented real `DonorProfile` records by:
- Blood group (`A+` to `O−` or All)
- City & Area / Locality (normalized matching)
- Availability toggle (`Available donors only`)
- Optional same-city fallback showing other areas in the same city.

Supports URL query params (`?group=`, `?city=`, `?area=`).

---

## 8. Request Tracking

On `/blood-requests?code=...` or `/#tracker`, users enter a tracking code to view:
- `Pending` → `Donor Found` → `Appointment Scheduled` → `Completed` timeline.
- Creation & last-updated timestamps, `"Recently updated"` indicators (24h), and one-tap Copy/WhatsApp **Emergency Brief** sharing.
- Initial `Pending` milestone is synthesized from `BloodRequest.createdAtIso`; subsequent timeline events come from `RequestStatusEvent` (read-only for public callers).

---

## 9. Maps and Data Visualization

- **Donor Distribution Map (`src/components/DonorDistributionMap.tsx`):** Aggregates real `DonorProfile` records by city only (`cityNormalized`). Zero exact addresses or donor coordinates are mapped.
- **Blood Request Map (`src/components/BloodRequestMap.tsx`):** Plots active real `BloodRequest` records at safe city-level centroid coordinates (`src/utils/cityCoordinates.ts`).
- **Analytics Charts (`src/components/AnalyticsCharts.tsx`):** Bar chart (`A+` → `O−`) and Donut chart (4 request statuses) driven solely by live DynamoDB records.
- **Current Empty Reason:** Both maps and charts are correctly empty locally because `amplify_outputs.json` has not been generated yet and no real records exist in DynamoDB.

---

## 10. Smart Suggestions / Matching Logic

`src/components/SmartSuggestions.tsx` implements transparent rule-based scoring over actual DynamoDB records (zero AI APIs, zero fake recommendations):
- **For Requesters:** Scores consented donors by blood group match, city/area match, availability, and informational 90-day donation interval.
- **For Donors:** Scores active non-completed requests by urgency (`CRITICAL` / `URGENT`), blood group, city, and area.
- All outputs are explicitly labeled **potential matches only** and include a medical disclaimer.

---

## 11. Showcase and UI/UX Features

- **Bento Feature Showcase (`src/components/BentoFeatureShowcase.tsx`):** 6 responsive cards covering Find Donors, Emergency Requests, Smart Matching, Request Tracking, Blood Group Guide, and Community—every mockup card is visibly labeled `Illustrative Demo` or `Sample UI`.
- **Tree of Life (`src/components/TreeOfLifeSection.tsx`):** Lightweight scroll-triggered SVG tree growth animation (symbolic visual story, not a real impact chart).
- **Donation Hope Box (`src/components/DonationBoxSection.tsx`):** Lightweight scroll-triggered lid-opening animation with emerging heart/drop/helping-hand icons and CTA to `/donate` (symbolic illustration only).

---

## 12. Animation and Responsive Design

- Powered by **Framer Motion** (`useInView`, `useReducedMotion`, `<MotionConfig reducedMotion="user">`) and CSS keyframes.
- Scroll-triggered fades, staggered card reveals, progressive connecting timeline lines, floating non-fake decorative cards, sticky header transition, and floating Back-to-Top button.
- Responsive across desktop, laptop, tablet, and mobile viewports with `min-h-[44px]` primary controls and `overflow-x: hidden`.

---

## 13. Technology Stack

- **Frontend:** React 19, Vite 6, TypeScript 5, Tailwind CSS 3
- **Motion & Icons:** Framer Motion, Lucide React
- **Charts & Maps:** Recharts, Leaflet + OpenStreetMap
- **Backend:** AWS Amplify Gen 2 (`aws-amplify`, `@aws-amplify/backend`, `@aws-amplify/backend-cli`)
- **Database:** Amazon DynamoDB

---

## 14. AWS Architecture

Strictly **two AWS services** are configured in `amplify/backend.ts`:
1. **AWS Amplify Gen 2** — Website hosting, HTTPS CI/CD, and typed GraphQL Data API.
2. **Amazon DynamoDB** — Serverless NoSQL tables auto-provisioned from `amplify/data/resource.ts`.

No Cognito, Lambda, SNS, S3, or paid third-party APIs are configured.

---

## 15. AWS Amplify Gen 2 and DynamoDB Integration

`src/config/amplify.ts` loads `amplify_outputs.json` at build time using `import.meta.glob`.
- If `amplify_outputs.json` is missing, `isAmplifyConfigured` is `false` and the UI displays truthful zero/empty/disconnected states.
- Once generated by `npx ampx sandbox` or Amplify Hosting `pipeline-deploy`, rebuild/restart Vite so `amplify_outputs.json` is bundled and live GraphQL calls activate automatically.

---

## 16. Project Folder Structure

```text
BloodLink/
├── amplify/
│   ├── backend.ts
│   ├── data/resource.ts
│   ├── package.json
│   └── tsconfig.json
├── public/images/
│   ├── care-lab.jpg
│   ├── community-drive.jpg
│   ├── donor-nurse.jpg
│   ├── health-specialists.jpg
│   ├── helping-hands.jpg
│   ├── hero-donation.jpg
│   ├── hero-portrait.jpg
│   ├── humanitarian-drive.jpg
│   ├── medical-team.jpg
│   └── voluntary-donor.jpg
├── src/
│   ├── components/
│   │   ├── AnalyticsCharts.tsx
│   │   ├── AnimatedCounter.tsx
│   │   ├── AwarenessSection.tsx
│   │   ├── BackToTop.tsx
│   │   ├── BentoFeatureShowcase.tsx
│   │   ├── BloodGroupSearchSection.tsx
│   │   ├── BloodGroupSelector.tsx
│   │   ├── BloodLinkLogo.tsx
│   │   ├── BloodRequestCard.tsx
│   │   ├── BloodRequestForm.tsx
│   │   ├── BloodRequestMap.tsx
│   │   ├── CompatibilityGuide.tsx
│   │   ├── DonationBoxSection.tsx
│   │   ├── DonationJourneyTimeline.tsx
│   │   ├── DonorCard.tsx
│   │   ├── DonorDistributionMap.tsx
│   │   ├── DonorPhotoMosaic.tsx
│   │   ├── DonorRegistrationForm.tsx
│   │   ├── EmergencyHighlightSection.tsx
│   │   ├── EmptyState.tsx
│   │   ├── ErrorState.tsx
│   │   ├── FaqSection.tsx
│   │   ├── Footer.tsx
│   │   ├── HeroSection.tsx
│   │   ├── HowItWorks.tsx
│   │   ├── HumanStorySection.tsx
│   │   ├── ImpactStats.tsx
│   │   ├── IntroAnimation.tsx
│   │   ├── LiveInsights.tsx
│   │   ├── LoadingState.tsx
│   │   ├── Navbar.tsx
│   │   ├── RequestTracker.tsx
│   │   ├── SearchFilters.tsx
│   │   ├── ShareableBriefButton.tsx
│   │   ├── SmartSuggestions.tsx
│   │   ├── StateFeedback.tsx
│   │   ├── StatusUpdateModal.tsx
│   │   └── TreeOfLifeSection.tsx
│   ├── config/amplify.ts
│   ├── hooks/useBloodLinkData.ts
│   ├── pages/
│   │   ├── AboutPage.tsx
│   │   ├── BloodRequestsPage.tsx
│   │   ├── DonateBloodPage.tsx
│   │   ├── FindDonorsPage.tsx
│   │   └── HomePage.tsx
│   ├── services/bloodlinkService.ts
│   ├── types/bloodlink.ts
│   ├── utils/
│   │   ├── bloodGroups.ts
│   │   ├── cityCoordinates.ts
│   │   ├── formatting.ts
│   │   └── validation.ts
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── .gitignore
├── amplify.yml
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

---

## 17. Local Setup Instructions

```powershell
cd D:\BloodLink
npm install
```

---

## 18. Environment and Backend Configuration

| Item | Git Status | Source |
| :--- | :--- | :--- |
| `amplify_outputs.json` | Ignored | Generated by `npx ampx sandbox` (local) or `npx ampx pipeline-deploy` (Amplify Hosting) |
| `AWS_BRANCH` | Runtime env | Automatically provided by AWS Amplify Hosting |
| `AWS_APP_ID` | Runtime env | Automatically provided by AWS Amplify Hosting |
| `.env` / `.env.*` / `.aws/` | Ignored | Never commit credentials or secrets |

---

## 19. Development Commands

Actual scripts in `package.json`:

```powershell
npm run dev              # Start Vite dev server
npm run typecheck        # Run tsc --noEmit on frontend
npm run build            # Run tsc --noEmit && vite build
npm run preview          # Preview production dist/ build
npm run amplify:sandbox  # Run npx ampx sandbox
npm run amplify:generate # Run npx ampx generate outputs
```

Backend TypeScript check:

```powershell
npx tsc -p amplify/tsconfig.json --noEmit
```

*(Note: no ESLint script or automated test runner is currently configured in `package.json`.)*

---

## 20. Production Build Instructions

```powershell
npx tsc --noEmit
npx tsc -p amplify/tsconfig.json --noEmit
npm run build
```

Output is generated in `dist/` with code-split bundles (`vendor`, `motion`, `charts`, `map`, `amplify`, `index`).

---

## 21. AWS Amplify Deployment Steps

Keep your AWS account on the **Free Plan**.

1. Initialize Git (if not already done) and push to GitHub:
   ```powershell
   cd D:\BloodLink
   git init -b main
   git add .
   git commit -m "BloodLink final UI, animations, real-data views, and Amplify Gen 2 config"
   git remote add origin https://github.com/<your-username>/<your-repo-name>.git
   git push -u origin main
   ```
2. Open **AWS Console → AWS Amplify → Create new app → GitHub**.
3. Connect the repository and select `main`.
4. Amplify reads `amplify.yml`:
   - Backend phase runs `npm ci --cache .npm --prefer-offline` and `npx ampx pipeline-deploy --branch $AWS_BRANCH --app-id $AWS_APP_ID`.
   - Frontend phase runs `npm run build` and publishes `dist/`.
5. Verify both **Backend** and **Frontend** stages succeed.

---

## 22. Database Models and Indexes

Defined in `amplify/data/resource.ts`:

| Model | Public API Key Access | Secondary Indexes |
| :--- | :--- | :--- |
| `DonorProfile` | `create`, `read` | `byCityAndArea`, `byBloodGroupAndCity` |
| `DonorPrivateContact` | `create` only | — |
| `BloodRequest` | `create`, `read` | `byTrackingCode`, `byRequestBloodGroupAndCity` |
| `BloodRequestPrivateContact` | `create` only | — |
| `RequestStatusEvent` | `read` only | `byTrackingCodeAndTime` |

---

## 23. Privacy and Security Considerations

- **Write-only private contact models:** `DonorPrivateContact` and `BloodRequestPrivateContact` grant `create` only to `publicApiKey`. Public read/list/update/delete access is denied at the backend schema level (**pending live GraphQL verification after AWS deployment**).
- **No arbitrary public request updates/deletes:** `BloodRequest` allows `create` and `read` only; `RequestStatusEvent` is `read` only. Client-side SHA-256 PIN checks were removed.
- **City-level map privacy:** Donor map aggregates counts by city only without plotting home addresses.
- **Medical & Emergency Disclaimers:** BloodLink does not collect, test, store, or supply blood and does not verify blood groups or donor eligibility. For urgent emergencies, contact hospitals, emergency services, and licensed blood banks directly.

---

## 24. Known Limitations

- **Not yet deployed / verified against live AWS:** No `amplify_outputs.json` or AWS CLI credentials exist locally.
- **Public API key expiry & rotation:** `apiKeyAuthorizationMode.expiresInDays` is set to `30` in `amplify/data/resource.ts` and must be rotated/redeployed before expiry.
- **Unauthenticated public `create` risk:** Because Cognito, Lambda, and WAF are intentionally omitted, public `create` endpoints are open to unauthenticated submissions and potential spam.
- **Manual request-status updates:** Request status transitions (`Pending` → `Donor Found` → `Appointment Scheduled` → `Completed`) must be updated by authorized AWS IAM administrators via DynamoDB Console.
- **Illustrative showcase cards:** Bento showcase cards are static `Illustrative Demo` / `Sample UI` previews, not real database records.
- **No multi-table transaction rollback:** If private contact creation fails after a public profile/request write succeeds, the public entry remains without automatic rollback.
- **Not production-hardened:** Do not treat this MVP as production-secure until authenticated authorization, spam protection/rate limiting, and transactional server-side writes are approved and deployed.

---

## 25. Future Improvements

- Approved authenticated admin/coordinator workflow for self-service request status updates.
- Server-side rate limiting, spam protection, and atomic multi-table writes.
- Automated unit/integration tests and ESLint configuration.
- Expanded city centroid coverage or geocoded area summaries.
