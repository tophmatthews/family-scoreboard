# Family scoreboard

A daily leaderboard for the family's online games. Open the page, type your name, paste the game's share text, done. No accounts needed.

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
7. **Lock to your site (optional):** Firebase → Authentication → Settings → Authorized domains: keep `<you>.github.io`, remove ones you don't use.

## Recognised games

Farflung, Krillion and Wordle are read automatically. Any other game is entered once by name with "higher or lower wins", and remembered after that.
