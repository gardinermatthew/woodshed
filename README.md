# Woodshed

Your guitar training app, in four tabs:

- **Workout**: a daily routine of timed blocks (warm-up, scale of the day, fretboard notes, playing over changes, ear training, learning a lick). Each block opens the right tool with the right settings. Today's key, scale and progression rotate daily. Build your own routines; progress (streak, minutes, warm-up top tempo) is logged on the device.
- **Clips**: slow down guitar videos, loop sections, and keep practice notes. Each clip is analyzed once for its likely key and chords (shown as a chord strip under the timeline, the current chord, and the notes in the current loop). Tap any chord to see fingering diagrams for it. The speed trainer raises a loop's speed after a set number of passes. Videos stay on your device.
- **Ear**: intervals, chord qualities, and scale degrees played on recorded acoustic guitar.
- **Tools**: drone, metronome with speed trainer, scales and modes on a fretboard, backing progressions (Changes, with a loop recorder that records you playing the progression 1–4 times through), fretboard note trainer, and a tuner.
- **Notepad** (pencil): free-form notes that save as you type, with search; also lists the notes you've written on clips.
- **Settings** (gear): theme, backup and restore, resets, credits, and the tip link.

## Deploy to GitHub Pages
1. Create a new **public** repository on GitHub (e.g. `woodshed`). Pages on a private repo needs a paid plan.
2. Upload everything in this folder to the repo root (Add file → Upload files): `index.html`, `manifest.webmanifest`, `sw.js`, `README.md`, and the `icons`, `lib`, and `samples` folders. Every file the service worker lists must be there, or offline mode won't install.
3. Settings → Pages → Source: **Deploy from a branch**, Branch: `main`, folder `/ (root)` → Save.
4. After a minute or two the app is live at `https://<your-username>.github.io/woodshed/`.

## Install on iPhone
Open the link in **Safari** → Share → **Add to Home Screen**. It opens full screen with its own icon.

## Updating
Edit `index.html`, then change `VERSION` in `sw.js` (e.g. `woodshed-v31`) and `APP_VERSION` in `index.html` to the same number so phones fetch the new version. Close and reopen the app to pick it up.

## Notes
- Clips saved in the browser version and the home-screen version are separate. Use Settings › Export backup / Import backup to move loops, notes and progress between them (videos need to be chosen again).
- The tuner needs microphone access; GitHub Pages serves over HTTPS, so Safari will ask once.
- All paths are relative, so it works under any repo name or a custom domain.

## Credits
Key change uses [Signalsmith Stretch](https://signalsmith-audio.co.uk/code/stretch/) by Geraint Luff (MIT license), in `lib/`.

Ear-training samples are from [tonejs-instruments](https://github.com/nbrosowsky/tonejs-instruments) by Nicholaus Brosowsky (CC BY 3.0), in `samples/`.
