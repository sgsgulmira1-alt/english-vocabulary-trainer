# English Vocabulary Trainer — first PWA prototype

## What is included
- Dark, modern mobile-first interface
- 20 starter phrases (Everyday & Business English)
- Phrase Bank with search and category filters
- Add and edit phrases
- Daily review with simple spaced-repetition intervals
- American English text-to-speech using the browser/device speech engine
- Progress dashboard
- Local browser storage and basic offline caching

## Important
This is a personal-use PWA prototype, not an App Store app. It must be served over HTTPS to be installable as a home-screen web app. The data is stored locally in the browser on the device. Clearing Safari website data can erase it. This prototype does not yet include cloud sync, account login, automatic backups, or AI correction.

## Free deployment: GitHub Pages
1. Create/sign in to a GitHub account.
2. Create a new public repository, for example `english-vocabulary-trainer`.
3. Upload all files from this folder to the repository root.
4. In repository Settings → Pages, choose deploy from branch `main`, folder `/ (root)`, and save.
5. Wait for GitHub Pages to publish the HTTPS address.
6. On iPhone, open that address in Safari → Share → Add to Home Screen → Add.

## iPhone notes
- Use Safari for the Add to Home Screen step.
- For a personal project, keep the repository private only if your hosting plan supports the desired Pages configuration; public repository is the simplest free route.
- Do not enter sensitive information. This version is a local vocabulary notebook.

## Next improvements
- Export/import backup file
- Edit/delete actions with confirmation
- iCloud sync or another backup method
- AI-powered sentence correction (requires a secure backend and may incur API costs)
