# SATNAM LABORATORY PWA — setup guide

This is a responsive Progressive Web App starter for Android and iPhone. It includes English/Punjabi/Hindi UI labels, tests and package catalogue, WhatsApp booking, Firebase online booking, an admin login, catalogue management, a booking inbox, a map-directions link and an official NABL website link.

## What works immediately
- Responsive website/PWA shell and installable manifest.
- Language switcher.
- Sample test/package cards (clearly marked for confirmation).
- WhatsApp booking link to 7626877534.
- Laboratory address and Google Maps search link.
- NABL official website link.

## What needs setup before it is live
- Firestore database and its security rules.
- Firebase Email/Password Authentication and admin account.
- The supplied administrator UID is already inserted in both `firebase-config.js` and `firestore.rules`.
- Deploy on HTTPS hosting (GitHub Pages is free for public repositories).

## Step 1 — Create a Firebase project
1. Visit https://console.firebase.google.com/ and sign in with a Google account.
2. Create a project named `satnam-laboratory` (or another available name).
3. Analytics is optional; you can disable it for this starter.
4. In Project Overview, add a Web app (`</>` icon), name it `Satnam Laboratory PWA`.
5. Copy the Firebase web configuration shown by Firebase.

## Step 2 — Firebase web app configuration
The supplied Firebase web-app configuration for project `satnam-laboratory` is already inserted in `firebase-config.js`. Keep this file beside `app.js`. The web config is designed to be included in a client app; it is not a password. Never put service-account private keys or administrator passwords in frontend files.

## Step 3 — Enable admin login
1. In Firebase Console open Build → Authentication → Get started.
2. Enable Email/Password sign-in.
3. Add a user for the laboratory administrator using **satnamlaboratory84@gmail.com** as the email address. Set a strong, unique password privately in Firebase; do not send it in chat or place it in the app source code.
4. Open that user and copy its UID.
5. The administrator UID supplied for this project is already inserted in `firebase-config.js` and `firestore.rules`; do not change either value unless the Firebase admin account changes.
6. Do not share the admin password with customers or staff who do not need admin access.

## Step 4 — Create Firestore and publish rules
1. Open Build → Firestore Database → Create database.
2. Choose a nearby region appropriate for your users. Region choice is important and cannot always be changed later.
3. Open the Rules tab, replace the rules with the contents of `firestore.rules` and Publish. The admin UID is already configured in that file.
4. These rules allow public booking creation but restrict reading booking records to the admin. They allow public reading of the test/package catalogue and admin-only changes.
5. Before real patient use, add Firebase App Check, abuse/rate-limiting protection, retention rules and a privacy notice. Firestore rules do not by themselves prevent automated spam.

## Step 5 — Add your real catalogue
1. Sign into the app using the admin email/password.
2. Use the Laboratory Admin panel to add tests and packages.
3. Add only verified prices and laboratory-approved details.
4. The starter currently supports adding and deleting catalogue items. For edits, delete the old item and add the corrected item.
5. Do not enter test results, diagnoses, reports or unnecessary health details in booking notes.

## Step 6 — Publish free using GitHub Pages
1. Create/sign in to https://github.com/.
2. Create a new **public** repository, for example `satnam-laboratory-app`.
3. Upload all app files, including your configured `firebase-config.js`. (Firebase web config is public; Firestore rules and Authentication protect data.)
4. In repository Settings → Pages, select Deploy from a branch, choose `main` and `/ (root)`, then Save.
5. Wait for GitHub Pages to publish the site. The HTTPS URL will look like `https://YOUR-USERNAME.github.io/satnam-laboratory-app/`.
6. Open the URL on Android Chrome and iPhone Safari and add it to the home screen.

## Step 7 — Test before public launch
- Test all three languages and every navigation link.
- Submit a test booking and confirm it appears only after admin login.
- Confirm an unauthenticated visitor cannot read the bookings collection.
- Confirm a non-admin account cannot view the admin dashboard or edit catalogue items.
- Test WhatsApp opens the correct lab number.
- Check the map pin/address and verify opening hours.
- Test on Android Chrome and iPhone Safari, plus a desktop browser.
- Delete test bookings before real launch.

## Important notes
- The app is a starter implementation, not a certified laboratory information system (LIS).
- A PWA can be installed from the website link; publishing in Google Play or Apple App Store is a separate process and is not free.
- GitHub Pages is suitable for hosting the static frontend, not private backend data. Firebase stores online booking requests.
- Never claim NABL accreditation for SATNAM LABORATORY unless its own accreditation is valid and covers the relevant scope. The NABL directory link is an official external reference, not a verified list of every collection centre.
- Confirmed app details supplied by the laboratory: working hours 8:00 AM–6:00 PM; home collection area: Tanda Urmar and nearby areas; admin account email: satnamlaboratory84@gmail.com.
- Actual test prices, package contents, holidays, exact collection radius and other operational details still need confirmation by the laboratory.
- Have the lab administrator review applicable Indian privacy/data-protection requirements and security before accepting real customer information.
