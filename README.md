# Abot — Barangay Ayuda Tracker

A local React prototype for a single-barangay assistance system. The first page provides resident sign-up and resident/official sign-in.

## Run it in VS Code

1. Open the `barangay-ayuda-system` folder in VS Code.
2. Open the integrated terminal and run `npm install` once.
3. Start the development server with `npm run dev`.
4. Open the localhost URL printed by Vite (normally `http://127.0.0.1:5173`).

Node.js 20+ is recommended.

## Walkthrough accounts and roles

- Residents can sign up with their name, birthday, gender, home address, purok, category, phone, email, password, and a required square profile photo. The app fixes the resident record to Barangay San Isidro, generates a resident ID and QR, and opens that resident's profile.
- Residents can sign in to view their profile/QR and assistance statuses, dates, and any recorded transaction proof photos.
- Public official sign-up is disabled. For a UI walkthrough only, use the clearly labeled fictional demo staff account shown after selecting **Barangay official** on the sign-in screen: `official@sanisidro.demo` / `DemoOfficial123!`. Never reuse these demo credentials for real staff.
- In the prototype, the official dashboard can search residents or scan a QR, open the matching profile, see each program's status, and record a distribution with a proof photo. For camera issues, enter a sample resident ID such as `BRG-001024` in the manual lookup.
- Real official accounts must be issued by the barangay administrator. This front-end-only demo has no secure admin account-provisioning feature; real issuance and role enforcement need a backend.
- The resident directory shows fictional sample residents and their status records.

## Included features

- Overview dashboard, resident directory, ayuda program status, and transaction history.
- Cash Assistance, School Allowance, and Senior Allowance sample programs for Q4 2026.
- Each program displays **Received** with the recorded date or **None** when no matching transaction exists.
- Camera QR scanning is intended for secure browser contexts such as localhost, with manual ID lookup as a fallback.
- New assistance transactions require a photo proof. Images are resized in the browser before saving.
- Accounts, resident profiles, transactions, and proof photos are saved in this browser's `localStorage`.

## Important demo limitations

This is a front-end-only prototype, not an official production system. It has no server, encrypted database, secure password handling, real account verification/approval, roles enforced by a trusted backend, secure official-account provisioning, backups, or multi-device sync. The demo credentials and all local browser data can be inspected or changed by someone using the same browser profile. The resident records are fictional. Do not enter real personal or assistance information, deploy this build for public use, or rely on it for official records. Before production, add a secured backend, password hashing, verified/approved official accounts, access controls, protected photo storage, backups, retention rules, and a privacy/security review. QR codes identify a record only and do not prove identity or authorization.

Browser storage has limited capacity and may be cleared by the user or browser. The sidebar's **Reset sample data** action restores the sample resident dataset, removes locally registered resident accounts, and retains the fictional demo staff login.

## Stack

- React 18 and Vite
- `html5-qrcode` for browser camera scanning
- `qrcode.react` for resident QR generation
- `lucide-react` for icons
