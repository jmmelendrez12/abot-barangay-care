# ABOT — Barangay Ayuda Tracker

**Help that reaches every home.**

ABOT is a web-based UI prototype designed to help barangay officials manage resident records, monitor ayuda distributions, and track assistance transactions. Residents can access their profiles, personal QR codes, and assistance statuses through a simple and user-friendly interface.

This project is developed for academic purposes as a front-end prototype.

## Project Information

**Project Title:** ABOT — Barangay Ayuda Tracker

**Course and Section:** [Insert Course and Section]

**Group Members:**
- DELA CRUZ, AIMIEL JADE I.
- DURA, MARIA AUREA PAULA D.
- DIAZ, REYNARD D.
- MELENDREZ, JHUN MICHAEL G.
- PABLEO, ALYANNA S.

## Project Objectives

- Provide an organized resident directory.
- Simplify resident identification through QR codes.
- Monitor barangay assistance programs and distributions.
- Provide residents with access to their assistance status.
- Maintain an organized transaction history with photo proof.
- Demonstrate a clear and accessible barangay assistance interface.

## How to Run the Prototype

### Requirements

- Node.js 20+ (a version compatible with the installed Vite version)
- Visual Studio Code
- Modern web browser

### Installation

1. Clone or download this repository.
2. Open the `abot-barangay-care` project folder in VS Code.
3. Open the integrated terminal.
4. Install the required dependencies:

   ```bash
   npm install
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open the localhost URL displayed in the terminal, normally:

   http://127.0.0.1:5173

No database or backend configuration is required.

## Walkthrough Accounts and Roles

### Barangay Official

Select **Barangay official** on the sign-in page.

Use the fictional demo account:

- Email: `official@sanisidro.demo`
- Password: `DemoOfficial123!`

Alternatively, click **Fill demo login**.

Barangay officials can:

- View the overview dashboard.
- Browse, search, and filter resident records.
- Add new residents.
- Scan resident QR codes.
- Search residents using their resident ID.
- View individual assistance records.
- Monitor ayuda programs.
- Record assistance distributions.
- Attach photo proof of transactions.
- View transaction history.

Public official sign-up is disabled. The demo credentials are intended for academic walkthroughs only.

### Resident

Residents can create an account using fictional information through the sign-up page.

The registration form includes:

- Full name
- Birthday
- Gender
- Home address
- Purok
- Resident category
- Phone number
- Profile photo
- Email address
- Password

After registration, the prototype generates a unique resident ID and QR code.

Residents can view their profile, save their QR code, and monitor their assistance statuses, distribution dates, and available transaction proof photos.

## Included Features

- Resident registration and sign-in.
- Barangay official demo sign-in.
- Overview dashboard.
- Resident directory.
- Resident search and filtering.
- Resident ID and QR code generation.
- QR code scanning and manual resident lookup.
- Individual resident assistance records.
- Assistance program monitoring.
- Assistance distribution recording.
- Photo proof attachment.
- Transaction history.
- Browser-based local storage.
- Sample data reset.

## Sample Ayuda Programs

The prototype includes three fictional assistance programs for the Q4 2026 distribution cycle.

| Program | Target Beneficiaries | Amount |
|---|---|---:|
| Cash Assistance | General residents | PHP 2,000 |
| School Allowance | Students | PHP 1,500 |
| Senior Allowance | Senior citizens | PHP 1,000 |

Each program displays whether assistance has been received, including the recorded distribution date when available.

## Functional Requirements Checklist

| Functional Requirement | Corresponding Screen or Section |
|---|---|
| Resident account registration | Resident Sign-up Page |
| Resident sign-in | Resident Sign-in Page |
| Barangay official sign-in | Official Sign-in Page |
| Resident profile viewing | Resident Dashboard |
| Unique resident ID generation | Resident Profile |
| QR code generation | Resident QR ID Card |
| QR code download | Save QR Code Button |
| Resident assistance monitoring | My Assistance Status Section |
| Barangay assistance overview | Official Overview Dashboard |
| Resident directory | Residents Page |
| Add new resident | Add a Resident Dialog |
| Search resident records | Residents Search Bar |
| Filter resident records | Residents Filter Control |
| QR code scanning | Scan a QR Code Dialog |
| Manual resident lookup | Resident ID Lookup Section |
| View individual assistance records | Assistance Record Dialog |
| Monitor assistance programs | Ayuda Programs Page |
| Track received and unreceived assistance | Ayuda Programs and Assistance Record |
| Record assistance distribution | Record Assistance Dialog |
| Select assistance program | Record Assistance Dialog |
| Record distribution date | Record Assistance Dialog |
| Attach photo proof | Photo Proof Upload Section |
| View transaction history | Transactions Page |
| View distribution amounts and dates | Transactions Page |
| Reset fictional sample records | Reset Sample Data Control |

## Main User Flow

### Flow 1: Barangay Official — Assistance Distribution

1. Open the ABOT website.
2. Select Barangay official.
3. Sign in using the fictional demo account.
4. View the overview dashboard.
5. Navigate to the Residents page.
6. Search for a resident or scan their QR code.
7. Open the resident's assistance record.
8. Select Record Assistance.
9. Choose an applicable ayuda program.
10. Select the distribution date.
11. Upload a fictional sample photo as proof.
12. Click Save Transaction.
13. View the updated assistance status.
14. Open the Transactions page to review the recorded distribution.

### Flow 2: Resident — Registration and Assistance Monitoring

1. Open the ABOT website.
2. Select Sign up.
3. Complete the registration form using fictional information.
4. Create the resident account.
5. View the resident dashboard.
6. View the generated resident ID and QR code.
7. Save the QR code if needed.
8. Check the assistance status of each program.
9. View available assistance transaction details.

## QR Code Verification

The prototype supports camera-based QR code scanning in secure browser contexts such as localhost.

If camera access is unavailable, barangay officials can use the manual resident ID lookup.

Example fictional resident ID:

`BRG-001024`

QR codes identify resident records only. They do not provide secure identity verification or authorization.

## Data Storage

The prototype uses the browser's `localStorage` to retain demo accounts, resident profiles, assistance transactions, and proof photos.

Uploaded images are resized in the browser before saving.

The **Reset sample data** option restores the original fictional resident dataset, removes locally registered resident accounts, and retains the fictional demo official login.

Browser storage has limited capacity and may be cleared by the browser or user.

## Technologies Used

- HTML
- CSS
- JavaScript
- React 18
- Vite
- Browser Local Storage
- html5-qrcode — QR code scanning
- qrcode.react — QR code generation
- lucide-react — User interface icons

## Prototype Limitations

ABOT is an academic front-end UI prototype and is not intended for production or official barangay operations.

The prototype does not include:

- A production database.
- A backend server or API.
- Secure authentication and password handling.
- Verified resident accounts.
- Secure official account provisioning.
- Backend-enforced role permissions.
- Secure cloud storage.
- Multi-device synchronization.
- Automated backups.

The included accounts, transactions, and resident records are intended to be fictional. Demo credentials and browser data may be inspected or modified by users with access to the same browser profile.

Do not enter real resident names, addresses, contact numbers, identification numbers, personal photos, or official barangay records.

A production implementation would require a secured backend, password hashing, verified accounts, access controls, protected photo storage, backups, data retention policies, and a privacy and security review.

## Repository

https://github.com/jmmelendrez12/abot-barangay-care

## Academic Disclaimer

This project was developed as a web-based user interface prototype for academic requirements. Its purpose is to demonstrate the proposed Barangay Ayuda Tracker's interface, navigation, features, and user workflows.

It is not an official barangay information system.

---

**ABOT — Barangay Care**

*Every bit of help, accounted for.*
