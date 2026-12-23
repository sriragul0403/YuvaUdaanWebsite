# Yuva Udaan 2027 — Official Website

National Youth Day Celebration • **Friday, 8 January 2027 (10:00 AM – 5:00 PM)**  
**SRM TRP Engineering College, Tiruchirappalli** • Organized by **SDG Cell and NCC**

**Live Site:** https://yuva-udaan.web.app

---

## Features

- **OLED Pure-Black Liquid Frosted Glass UI** with interactive WebGL **Fluid Field** background, **Vector Wordmark** hero (`YUVA UDAAN 2027`), glowing SVG astral orbital rings, and scroll-driven animations.
- **All 11 Official Contests** with live slot tracking, slide-over detail modal (rules, venues, timings, budgets, bring list, 100-mark judging rubric, Faculty Coordinator), and direct registration.
- **Live Problem Bank (39 IDs):** `FM`, `NZ`, `DS`, `DQ`, `AI`, and Thathamangalam (`TH-01` to `TH-10` with survey statistics & SDG tags; auto-locks at `4/4`).
- **Official Rule Book (Edition 1.0):** Spirit of the Day quote, Three Pillars (`Create | Serve | Express`), 8-Step Pathway, Floor-by-Floor Venue Map, General Regulations (Articles 2–9), Scoring & 15-min Objections (Articles 12–14), Readiness Checklist, and printable Contest Book PDF.
- **5-Step Team Registration (No Student Login):** Single-select optional Add-On (max 1), `PRICE_RANGES` dropdown, 10-digit numeric phones, 12-digit numeric register numbers, cross-branch ≥2 validation (Contests 1 & 11), real-time + Firestore global duplicate prevention, and **QR Digital Talent Passport** (PNG download + WhatsApp share).
- **Hidden Admin Control Center (`/admin`):** Secured by Firebase Auth & Firestore rules, with real-time KPIs, Open/Close Registrations toggle, announcement banner controls, advanced filters, full CRUD modals, and Excel (`.xlsx`) / CSV export.
- **Dedicated Contact Us Section** with Event Convenors, Co-Convenors, and Chief Coordinators (`tel:` links).

## Tech Stack

- React 19 + TypeScript + Vite
- Tailwind CSS v4
- Framer Motion
- Firebase (Firestore, Authentication, Hosting)
- `qrcode.react`, `html-to-image`, `canvas-confetti`, `xlsx`, `lucide-react`

## Local Setup

```bash
npm install
cp .env.example .env   # Fill in your Firebase Web App keys
npm run dev
```

See [FIREBASE_SETUP.md](./FIREBASE_SETUP.md) for Firestore rules and Authentication setup.

## Build & Deploy

```bash
npm run build
firebase deploy --only hosting,firestore:rules
```
