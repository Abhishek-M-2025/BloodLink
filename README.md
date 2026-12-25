# 🩸 BloodLink – Connecting Blood Donors. Saving Lives.

<p align="center">
  <a href="https://bloodlink.amplify.app/">
    <img src="https://img.shields.io/badge/🚀_LIVE_DEMO-Visit_BloodLink-B5122A?style=for-the-badge" alt="Live Demo"/>
  </a>
</p>

<p align="center">
  <b>❤️ Every Drop Counts. Every Donor Matters.</b>
</p>

<p align="center">
  A modern, responsive blood donation and emergency request coordination platform built to connect voluntary blood donors with people in need.
</p>

---

## 🌐 Live Demo

🔗 **Explore BloodLink:** https://bloodlink.amplify.app/

🚀 Experience the complete application, explore donors, submit emergency blood requests, track requests, and discover interactive dashboards.

> 💡 **Demo Mode Active:** All application data is stored locally in your browser using `localStorage`. The project uses fictional sample data.

---

## 📌 About The Project

BloodLink is a lightweight, hackathon-ready blood donation coordination web application designed to make finding potential blood donors easier during emergencies.

The platform provides a clean, user-friendly experience where users can:

- 🩸 Discover potential donors by blood group, city, area, and availability.
- 🚨 Submit and track emergency blood requests.
- 📊 Explore donor distribution and request analytics.
- 🗺️ View interactive maps of donors and blood requests.
- 🤝 Discover rule-based donor suggestions.
- 📱 Access a responsive experience across desktop and mobile devices.

---

## ✨ Key Features

### 🏠 1. Modern Homepage
- Animated red velvet curtain introduction.
- Elegant Crimson Red, Ice Blue, and White theme.
- Responsive navigation with mobile drawer.
- Hero section with quick blood group search.
- Smooth animations and floating UI elements.
- Back-to-top functionality.

### ❤️ 2. Donor Registration
- Register as a voluntary blood donor.
- Select blood group, city, and area.
- Manage donor availability.
- Consent checkbox and form validation.
- Duplicate donor prevention.

### 🔍 3. Find Blood Donors
- Search donors by blood group.
- Filter by city, area, and availability.
- Same-city fallback search.
- Mark donors as Available or Paused.
- Delete donor entries.
- URL-based search filters.

### 🚨 4. Emergency Blood Requests
- Submit emergency blood requirements.
- Generate unique tracking IDs.
- Filter requests by blood group, location, urgency, and status.
- Update request status:
  - 🟡 Pending
  - 🔵 Accepted
  - 🟢 Fulfilled
  - 🔴 Cancelled
- Track requests and share emergency briefs.
- Delete requests when required.

### 📍 5. Emergency Request Tracker
- Search using unique tracking codes.
- View request progress and status.
- Display creation and update timestamps.
- Maintain request timeline events.
- Quick access to sample tracking codes.

### 📊 6. Dashboard & Analytics
- Registered Donors.
- Active Blood Requests.
- Available Blood Groups.
- Cities Covered.
- Blood group distribution charts.
- Request status donut charts.
- Interactive city-level donor maps.
- Active blood request maps.

### 🤖 7. Smart Suggestions
- Rule-based potential donor matching.
- Blood group compatibility guidance.
- Location-based suggestions.
- Dynamic insights powered by local demo data.

### 🎨 8. Interactive User Experience
- Bento-style feature showcase.
- Animated Tree of Life illustration.
- Donation Hope Box animation.
- Four-step How It Works section.
- Community storytelling section.
- Interactive FAQ accordion.
- Responsive layouts and smooth transitions.

---

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React 19, Vite 6, TypeScript 5 |
| Routing | React Router 7 |
| Styling | Tailwind CSS 3 |
| Icons | Lucide React |
| Animations | Framer Motion |
| Charts | Recharts |
| Maps | Leaflet, OpenStreetMap |
| Data Storage | Browser localStorage |
| Hosting | AWS Amplify Hosting |

---

## 🗂️ Project Structure

```text
BloodLink/
├── public/
│   └── images/
├── src/
│   ├── components/
│   ├── data/
│   │   └── demoData.ts
│   ├── hooks/
│   │   └── useBloodLinkData.ts
│   ├── pages/
│   ├── services/
│   │   ├── bloodlinkService.ts
│   │   └── localStore.ts
│   ├── types/
│   ├── utils/
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── amplify.yml
├── index.html
├── package.json
├── package-lock.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

---

## 💻 Installation & Local Setup

### Prerequisites
- Node.js
- npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Abhishek-M-2025/BloodLink.git
```

### 2. Navigate to the Project

```bash
cd BloodLink
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start Development Server

```bash
npm run dev
```

Open your browser at:

```text
http://localhost:5173
```

### 5. Type Checking

```bash
npm run typecheck
```

### 6. Production Build

```bash
npm run build
```

### 7. Preview Production Build

```bash
npm run preview
```

---

## ☁️ AWS Amplify Deployment

BloodLink is deployed using **AWS Amplify Hosting** with GitHub integration.

Deployment configuration:

| Setting | Value |
|---|---|
| Hosting Platform | AWS Amplify |
| Repository | GitHub |
| Root Directory | `/` |
| Install Command | `npm ci` |
| Build Command | `npm run build` |
| Output Directory | `dist` |

### SPA Routing Configuration

For direct navigation and page refreshes, configure the following rewrite rule in:

**AWS Amplify Console → Hosting → Rewrites and redirects**

- Source: `/<^[^.]+$|\.(?!(css|gif|ico|jpg|js|png|txt|svg|woff|woff2|ttf|map|json)$)([^.]+$)/>`
- Target: `/index.html`
- Type: `200 (Rewrite)`

---

## 📊 Demo Dataset

BloodLink includes a fictional dataset to demonstrate the complete application workflow.

- 👥 14 fictional donors.
- 🩸 All 8 blood groups.
- 🚨 9 fictional blood requests.
- 🏙️ 8 cities covered.
- 📅 Pre-seeded request timeline events.
- 🔄 Persistent browser-based data storage.

**Supported Blood Groups:**

`A+` `A−` `B+` `B−` `AB+` `AB−` `O+` `O−`

**Supported Request Statuses:**

`Pending` `Accepted` `Fulfilled` `Cancelled`

---

## ⚠️ Current Limitations

- Data is stored locally in the browser using `localStorage`.
- No authentication or cloud database is currently implemented.
- Data does not synchronize across different users or devices.
- Clearing browser storage removes user-added demo data.
- Maps use public OpenStreetMap tiles and city-level coordinates.
- All seeded donor and request information is fictional.

---

## 🏥 Medical & Emergency Disclaimer

BloodLink is an educational demonstration project. It does not collect, test, store, or supply blood and does not verify donor eligibility or blood groups.

All medical screening, testing, cross-matching, and transfusion decisions must be handled by authorized medical professionals at licensed hospitals or blood banks.

For urgent or life-threatening emergencies, contact hospitals, emergency services, and licensed blood banks directly.

**Please do not enter real personal or medical information in Demo Mode.**

---

## 👨‍💻 Developed By

** Abhishek **


💡 Passionate about building meaningful technology solutions that solve real-world problems.

---

<p align="center">
  ❤️ <b>BloodLink – Connecting Blood Donors. Saving Lives.</b>
</p>

<p align="center">
  ⭐ If you like this project, consider giving it a star on GitHub!
</p>

<p align="center">
  🚀 <a href="https://bloodlink.amplify.app/"><b>Visit Live Project</b></a> | 💻 <a href="https://github.com/Abhishek-M-2025/BloodLink"><b>GitHub Repository</b></a>
</p>
