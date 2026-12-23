# Firebase Setup Guide — Yuva Udaan 2027

The website is built to work **100% live with Firebase Firestore + Firebase Authentication**. Until you add your Firebase project keys, it safely runs in **Local Preview Mode** (using browser storage) so you can test every feature right away.

## Step 1: Create Your Firebase Project
1. Go to [https://console.firebase.google.com/](https://console.firebase.google.com/) and sign in with your Google account.
2. Click **Add project** (e.g., `yuva-udaan-2027`).
3. Disable Google Analytics if not needed, then click **Create project**.

## Step 2: Register a Web App & Copy Keys
1. In your Firebase project overview, click the **`</>` (Web)** icon.
2. App nickname: `Yuva Udaan Web` → click **Register app**.
3. Copy the `firebaseConfig` values.
4. In the root folder of this project, copy `.env.example` to `.env`:
   ```env
   VITE_FIREBASE_API_KEY=...
   VITE_FIREBASE_AUTH_DOMAIN=...
   VITE_FIREBASE_PROJECT_ID=...
   VITE_FIREBASE_STORAGE_BUCKET=...
   VITE_FIREBASE_MESSAGING_SENDER_ID=...
   VITE_FIREBASE_APP_ID=...
   VITE_DEMO_MODE=false
   ```
5. Restart `npm run dev` (or rebuild with `npm run build`). The app automatically connects to Firebase!

## Step 3: Enable Firestore Database
1. Left sidebar → **Build** → **Firestore Database** → **Create database**.
2. Choose location (e.g., `asia-south1 (Mumbai)` for lowest latency in Tamil Nadu).
3. Start in **production mode**, then open the **Rules** tab and paste the contents of `firestore.rules` from this project, and click **Publish**.
4. Collections created automatically:
   - `registrations` — created on the first student submission.
   - `settings/event` — created when an admin toggles Open/Close Registrations or updates the announcement banner.

## Step 4: Enable Firebase Authentication (Admin Login Only)
1. Left sidebar → **Build** → **Authentication** → **Get started**.
2. Under **Sign-in method**, enable **Email/Password**.
3. Go to **Users** tab → **Add user** and create authorized SDG Cell / NCC organizer accounts (e.g., `admin@srmtrp.edu`).
4. Students never need to sign in — only `/admin` uses Firebase Auth.

## Optional: Customize Contest Details & Official PDF
All 11 contests, problem statements (`FM`, `NZ`, `DS`, `DQ`, `AI`, `TH-01..TH-10`), venues, timings, and coordinator phone numbers live in one file:
`src/data/contests.ts`
