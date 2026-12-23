# English Coach 3.0.14

A personal vocabulary and speaking practice PWA with a Modern Dark interface.

## Features
- English Coach name and iPhone home-screen installation support.
- Phrase bank with Russian meaning, English definition, English example, and personal sentence in the phrase bank.
- Voice phrase entry using browser speech recognition where supported; iPhone keyboard dictation is the fallback.
- Four-choice spaced repetition: Again, Hard, Good, and Easy, with adaptive intervals and configurable daily goal.
- Progress dashboard: Learning Streak, Weekly Activity, New Phrases This Week, and Review Accuracy.
- Cambridge and Oxford dictionary links beside the English Definition field.
- Russian-language speech recognition for the Russian Translation field.
- Add, edit, and delete phrases.
- JSON export and exact restore. Before restoring, the app downloads a safety backup of the current collection. CSV export is also available.
- Local storage migration: existing records in `evt_phrases_v1` are loaded and retained; the app adds missing built-in phrases without deleting existing entries.
- Responsive bottom navigation and a keyboard-aware, scrollable editor modal for small iPhone screens.

## Publish
Upload the contents of the `english_vocabulary_trainer` folder to the root of a GitHub Pages repository (or keep the folder as the published path). Open the published URL in Safari on iPhone and use Share → Add to Home Screen.

## Important data note
Phrases and progress are stored locally in the browser on the device. Export a JSON backup before changing devices, clearing browser data, or replacing the app. When updating the published files at the same URL, existing browser storage is retained.

## Voice input note
Speech recognition support varies by browser and iOS version. If in-app recognition is unavailable, tap the phrase field and use the microphone button on the iPhone keyboard.


## Version 3.0.6 — Dictionary lookup
- Added a free English Dictionary API lookup for single-word definitions.
- Added a Get Definition button; it fills the English Definition field when a definition is available.
- Added automatic lookup when leaving the English Phrase field if the definition is empty.
- Added Google search fallback alongside Cambridge and Oxford links. Multi-word expressions may require Google because the free API primarily supports individual words.


## 3.0.6 Voice and editor stability
- Voice recognition now restarts after browser-imposed pauses while the user-started session remains active; tap the microphone again to stop.
- Supports repeat dictation sessions and appends final transcript segments to the selected field.
- Removed automatic smooth scroll-on-focus that caused the phrase editor to jump; the editor opens at the top and scrolls internally.


Version 3.0.6: Review ratings (Again, Hard, Good, Easy) are visible immediately on the front of each review card, so a known phrase can be rated without revealing its meaning. Ratings remain available after revealing the answer.


## Version 3.0.10 — Live speech transcript and cache refresh
- Interim speech recognition results are now shown directly in the active input field, not only in the small status hint.
- Interim text is promoted to the retained transcript if the browser ends a recognition instance before marking it final.
- Final and interim segments are composed separately to reduce duplicate text when the browser finalizes a phrase.
- Service worker cache key bumped to force installed PWAs to fetch the new app bundle.
- Existing phrase storage, review data, and app icons are unchanged.


## Version 3.0.11 — iOS Safari session handoff
- Speech recognition now waits for the previous iOS Safari recognition instance to emit its actual `end` event before starting dictation in another field.
- Switching fields requests a graceful `stop()` first; `abort()` is used only as a bounded fallback if Safari does not release the recognizer.
- Reduced silent no-result restart loops and made the final no-result state explicit in the field status.
- Updated the visible app version and Service Worker cache key.
- Existing phrase storage, review data, and app icons are unchanged.


## Version 3.0.13 — iPhone multi-field dictation workaround
- Added an iOS-specific workaround for a WebKit SpeechRecognition regression where the first dictation session works but later sessions may start without receiving speech.
- Before each iPhone dictation session, the app plays a very quiet short speech-synthesis cue and starts one-shot recognition immediately after the cue ends.
- iPhone recognition is allowed to finish naturally after the spoken phrase; the app does not call `stop()` or `abort()` between iOS sessions. Pause after speaking before moving to another field.
- Desktop and non-iOS recognition behavior is unchanged.
- Phrase storage (`evt_phrases_v1`), review data, app icons, and existing phrase records are preserved.


## Version 3.0.14 — iPhone voice-session recovery
- The iPhone speech-service warm-up now runs at zero volume, so it should no longer speak a prompt aloud.
- Tapping the active microphone stops the current iPhone dictation session and resets the control.
- Switching voice fields releases the previous session before starting the next one.
- Closing the phrase editor explicitly releases an active iPhone recognition session, preventing it from blocking the next card.
- Added recovery timeouts for sessions that fail to finish or return callbacks.
- Existing phrase storage (`evt_phrases_v1`), review data, app icons, and duplicate detection are preserved.
