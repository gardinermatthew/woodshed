# Woodshed

Slow down guitar videos, loop sections, and keep practice notes. Videos stay on your device.

## Deploy to GitHub Pages
1. Create a new **public** repository on GitHub (e.g. `woodshed`). Pages on a private repo needs a paid plan.
2. Upload everything in this folder to the repo root (Add file → Upload files): `index.html`, `manifest.webmanifest`, `sw.js`, `README.md`, and the `icons` folder.
3. Settings → Pages → Source: **Deploy from a branch**, Branch: `main`, folder `/ (root)` → Save.
4. After a minute or two the app is live at `https://<your-username>.github.io/woodshed/`.

## Install on iPhone
Open the link in **Safari** → Share → **Add to Home Screen**. It opens full screen with its own icon.

## Updating
Edit `index.html`, then change `VERSION` in `sw.js` (e.g. `woodshed-v2`) so phones fetch the new version. Close and reopen the app to pick it up.

## Notes
- Clips saved in the browser version and the home-screen version are separate; add clips from whichever one you'll use.
- All paths are relative, so it works under any repo name or a custom domain.

## Credits
Key change uses [Signalsmith Stretch](https://signalsmith-audio.co.uk/code/stretch/) by Geraint Luff (MIT license), in `lib/`.
