# Stillpoint

A dependency-free, offline-first personal planning PWA. Data is kept in this browser's LocalStorage.

## Run and install

Service workers and PWA installation require a secure context: `localhost` works for local use.

1. Open a terminal in this folder.
2. Run `python -m http.server 8000`.
3. Visit `http://localhost:8000`.
4. Choose **Install app** in the browser menu (or use the install button when available).

Opening `index.html` directly also runs the planner, but offline caching and installation will not be enabled.

## Data safety

Use **Settings & data → Export all data** for a full JSON backup. Training also provides CSV and JSON workout-history exports. Importing a backup replaces the data currently stored in this browser. No data is sent to a server.

## Files

- `index.html` — app shell
- `styles.css` — responsive dark interface
- `app.js` — editable modules and local data
- `manifest.json`, `icon.svg` — PWA metadata and icon
- `sw.js` — offline app-shell cache
