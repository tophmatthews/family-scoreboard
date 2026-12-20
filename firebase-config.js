// Firebase project settings (from Project settings → Your apps → Web app → Config).
// These values are not secrets; Firebase expects them in the page. The rules in firestore.rules protect the data.
export const firebaseConfig = {
  apiKey: "AIzaSyDRcBrV8RKJNaTaRmrCwXMjTGkDygfkox4",
  authDomain: "family-scoreboard-758cd.firebaseapp.com",
  projectId: "family-scoreboard-758cd",
  storageBucket: "family-scoreboard-758cd.firebasestorage.app",
  messagingSenderId: "834645668826",
  appId: "1:834645668826:web:f91f39baeea3371dca06e3"
};

// Google Cloud Fraud Defense (reCAPTCHA Enterprise) *site* key (public), used by Firebase App Check so photo reading is allowed.
// Leave empty to turn photo reading off. Enter the same key in Firebase → App Check → your web app.
export const recaptchaSiteKey = "6LdNyUwuAAAAAAiT9FkH0LdW5-dXyAstzy70Oqz1";
