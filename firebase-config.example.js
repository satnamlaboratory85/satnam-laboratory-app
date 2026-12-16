// Copy this file to firebase-config.js and paste your Firebase web-app config.
// Firebase web config is designed to be public. Protect data with Firestore Rules.
export const firebaseConfig = {
  apiKey: "PASTE_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "PASTE_SENDER_ID",
  appId: "PASTE_APP_ID"
};

// After creating your first admin account in Firebase Authentication,
// paste that user's UID below. Use the SAME UID in firestore.rules.
export const ADMIN_UID = "PASTE_ADMIN_USER_UID";
