# Sore Losers League

Sore Losers League: a daily leaderboard for friends and family's online games. Enter the league passcode once, tap your name (or add it), then paste each game's share text. No accounts needed.

Hosted on GitHub Pages; scores are stored in Firebase Firestore.

## Files

- `index.html`: the whole page
- `firebase-config.js`: the Firebase project's web config (not secret)
- `firestore.rules`: database rules; paste into Firebase → Firestore → Rules

## Setup

1. **Firebase:** create a project at console.firebase.google.com (Analytics can be off).
2. **Firestore:** Build → Firestore Database → Create database (production mode, any US region).
3. **Rules:** Firestore → Rules tab → replace everything with `firestore.rules` → Publish.
4. **Anonymous sign-in:** Build → Authentication → Get started → Sign-in method → Anonymous → Enable.
5. **Web app:** Project settings (gear) → General → Your apps → `</>` icon → register any nickname (no Hosting) → copy the `firebaseConfig` values into `firebase-config.js`.
6. **Pages:** GitHub repo → Settings → Pages → Source: Deploy from a branch → `main` / root → Save. The link appears there after a minute.
7. **League passcode:** Firestore → Data → Start collection → Collection ID `codes` → Document ID = the passcode in lowercase letters and numbers only (e.g. `matthews2026`) → add any field (e.g. `note` = `family`) → Save. To change the passcode later, add a new document and delete the old one (people already in stay in).
8. **Photo reading:** Firebase → AI Services → AI Logic → Get started → choose **Gemini Developer API** (free tier, no billing needed). The page's "Read a screenshot" button then works.
9. **Lock to your site (optional):** Firebase → Authentication → Settings → Authorized domains: keep `<you>.github.io`, remove ones you don't use.

## Recognised games

Farflung, Krillion, MapTap, Eraly, Metazooa, Boreen, Small Universe and Wordle are read automatically, and their puzzle numbers set the day played. Trickster 500 is entered by hand (hands played + final score; fewest hands wins, ties go to the higher score). Any other game is entered once by name with "higher or lower wins", and remembered after that.
