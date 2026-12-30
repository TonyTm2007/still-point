# Install and use Stillpoint on your phone

Stillpoint is a Progressive Web App (PWA): install it from your mobile browser and launch it from an app icon. It has no app-store package or account. Your entries stay in the browser storage on that device and do not sync automatically.

## 1. Put the app at an HTTPS address

For installation and offline use, the app must be opened from a secure **HTTPS** website. The `localhost` exception only applies to the computer running the server; a phone cannot use the computer's `localhost`.

1. Publish the contents of this app folder to a static web host that provides HTTPS. Keep `index.html`, `app.js`, `styles.css`, `manifest.json`, `sw.js`, and `icon.svg` together at the published site root.
2. Open the host's HTTPS URL on your phone and make sure the page loads.
3. If prompted, allow the browser to install the app.

You can preview it over your home Wi-Fi without installing: run `python -m http.server 8000` in the app folder on your computer, find that computer's local IP address, then visit `http://<computer-IP>:8000` on your phone while both devices are on the same Wi-Fi. This plain-HTTP preview does **not** enable PWA installation or service-worker offline caching.

## 2. Install on Android

1. Open the HTTPS app URL in **Chrome**.
2. Tap **Install app** if it appears, or open Chrome's **⋮** menu and choose **Install app** or **Add to Home screen**.
3. Confirm, then launch **Stillpoint** from your home screen or app list.
4. Open it once while online so the app shell can be cached. After that, the app can reopen offline; network-dependent hosting is still needed to receive future app-file updates.

Menu wording varies between Android browsers. Chrome is the recommended option for installation.

## 3. Install on iPhone or iPad

1. Open the HTTPS app URL in **Safari**. Installing from another iOS browser may not be available.
2. Tap **Share** (the square with the up arrow).
3. Choose **Add to Home Screen**. If shown, enable **Open as Web App**, then tap **Add**.
4. Launch **Stillpoint** from the new home-screen icon and open it once while online to cache the app shell.

## 4. Use the app

- Use the bottom bar for Today, Schedule, Training, Habits, and Focus. Tap **More** for Workshop, Nutrition, Languages, and Settings.
- Add or edit schedule blocks, subjects, workout routines, projects, meals, language queues, and habit rules in their sections. Defaults are examples, not locked templates.
- In **Training**, tap **Log** beside an exercise to enter set-by-set reps, kg, RIR, RPE, and rest. Use the Rest button for a countdown. Export workout history as CSV or JSON.
- Use **Settings & data → Export all data** to save a JSON backup. To restore it, open **Import backup** and select that file. Import replaces the current data in that browser.
- Data is local to the browser profile and device. It is not shared between phone and computer, so keep backups somewhere safe before changing or clearing browser data. Avoid private/incognito browsing for regular use.

## Troubleshooting

- **No install option:** check that you opened the HTTPS URL (not a `file://` path or a plain-HTTP local IP), then reload in Chrome on Android or Safari on iOS.
- **Offline page does not load:** open the HTTPS app once while online, then try again. Browser storage settings or private browsing can prevent offline storage.
- **Need to move to a new phone:** export a JSON backup on the old device, open Stillpoint on the new device, then import that backup.
