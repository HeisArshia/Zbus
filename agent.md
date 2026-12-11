# ZBUS LIVE GPS UPGRADE (`live-gps-agent.md`)

You are helping me upgrade my existing university bus tracking web app (**زی‌بس**) so that a **bus driver's phone (`driver.html`)** sends its real GPS location and status through a **tiny 1-file PHP relay (`api.php`)**, and **students' phones (`index.html`)** display the live bus movement, real-time ETAs, and Trip Planner results.

---

## Hard Limits (Must Follow)
- **No React, no Node, no npm, no build tools, no MySQL / SQL database.**
- **Frontend files:**
  - `index.html` (Main passenger app — already built)
  - `editor.html` (Phone data editor — already built)
  - `data.js` (All stops, routes, buses, places + `liveConfig` — already built)
  - `driver.html` (**NEW** — Driver phone GPS sender)
- **Backend relay:**
  - **Only ONE tiny PHP file: `api.php`**
  - Stores live positions in a single JSON file (`live_buses.json`) on disk using `flock()`—zero database setup required.
- Use only **CDN** links already in the project (Tailwind CSS, Leaflet, Vazirmatn font) + Vanilla JavaScript.
- Must work cleanly on phone browsers (Chrome Android & Safari iOS over **HTTPS**, since `navigator.geolocation` requires HTTPS on phones).
- **Work ONE small step at a time.**
- **Output the COMPLETE, ready-to-copy code** for every created or modified file in that step (never use `...` shortcuts that break copy-pasting on a phone).
- **After every step, give clear testing instructions (for phone / host) and STOP immediately to wait for `"next"`.**

---

## Current Project Context (Do Not Break Existing Features)

### Existing `data.js` Schema
- `university`: `{ name, lat, lng }`
- `stops`: `[{ id, name, lat, lng }]`
- `routes`: `[{ id, name, color, stops: [...], path: [[lat, lng], ...] }]`
- `buses`: `[{ id, number, routeId, destination, occupancy, status }]`
- `places`: `[{ id, name, icon, lat, lng }]`
- **CRITICAL (`editor.html` compatibility):** `editor.html` regenerates `data.js` from scratch inside `buildDataJs()`. Any new `liveConfig` object added to `data.js` MUST also be read and preserved by `editor.html` so exporting `data.js` from the phone editor never erases `liveConfig`.

### Existing `index.html` Features & Internals to Preserve
- Full-screen OpenStreetMap, university marker (`🎓`), stop dots, place markers, university gate rules (`GATES`, `isGate`, `stopLabel`), and `"رفتن به دانشگاه / برگشت از دانشگاه"` (`mode = 'to' | 'from'`).
- Moving buses array `busMarkers`, where each entry is:
  `{ bus, route, track, marker, s, dir, speed, moving }`
- Existing helpers already in `index.html`:
  `distM(a, b)`, `getTrack(route)`, `pointAt(t, s)`, `nextStopInfo(e)`, `toFa(n)`, `esc(s)`, `OCC`, `STATUS`, `busMarkers`, `planTrip(req)`, `drawPlan(pl)`.
- Note on `planTrip(req)` & `nextStopInfo(e)`: both already compute ETAs directly from `e.s`, `e.dir`, `e.speed`, and `e.moving` in `busMarkers`. Updating those values from live GPS automatically makes ETAs and the Moovit-style Trip Planner live.

---

## Tiny PHP Relay Spec (`api.php`)

### Storage & Security
- Stores bus records in `live_buses.json` in the same folder as `api.php` (auto-created on first `POST`).
- Uses `fopen(..., 'c+')` + `flock(..., LOCK_EX)` so concurrent reads/writes from drivers and students never corrupt the JSON file.
- Defines `DRIVER_PIN` (e.g. `"1234"`) at the top of `api.php` so the PIN stays hidden on the server and is never exposed in public JS files.
- Sends CORS headers (`Access-Control-Allow-Origin: *`, `Access-Control-Allow-Methods: GET, POST, OPTIONS`, `Access-Control-Allow-Headers: Content-Type`) and handles `OPTIONS` preflight cleanly so frontend files on GitHub Pages can call `api.php` on a PHP host.

### Endpoint 1: `GET api.php`
Returns all stored live buses plus the server's current Unix timestamp in milliseconds (`serverTime`) so clock differences between driver and student phones never break freshness checks:
```json
{
  "ok": true,
  "serverTime": 1760000000000,
  "buses": {
    "1": {
      "busId": 1,
      "lat": 30.2452,
      "lng": 57.0804,
      "accuracy": 12,
      "speed": 7.5,
      "mode": "to",
      "occupancy": "available",
      "status": "active",
      "updatedAt": 1760000000000
    }
  }
}

Endpoint 2: POST api.php
Accepts JSON body from driver.html:
JSON
{
  "pin": "1234",
  "busId": 1,
  "lat": 30.2452,
  "lng": 57.0804,
  "accuracy": 12,
  "speed": 7.5,
  "mode": "to",
  "occupancy": "available",
  "status": "active",
  "stop": false
}
Checks pin === DRIVER_PIN; if wrong, responds HTTP 403 with {"ok": false, "error": "wrong_pin"}.
Validates busId (integer > 0), lat (-90..90), lng (-180..180), and sanitizes occupancy (available|nearly|full), status (active|delayed|inactive), and mode (to|from).
If "stop": true, removes that busId from live_buses.json (so students immediately see the driver ended the shift).
Otherwise saves the record with updatedAt = round(microtime(true) * 1000) and returns {"ok": true, "serverTime": ...}.
data.js Addition (liveConfig)
Add a safe configuration block to data.js:
Js
const liveConfig = {
  apiUrl: "",          // e.g. "https://yourdomain.ir/zbus/api.php" (empty = demo mode only)
  pollMs: 3500,        // how often index.html fetches live positions (ms)
  staleMs: 60000,      // signal older than this (ms) falls back to demo/offline
  fallbackToDemo: true // true = keep simulated demo for buses without a live driver
};
Technical & UX Rules (Driver & Passenger)
100% Persian + RTL (dir="rtl", Vazirmatn font, Persian digits via toFa()).
Driver App (driver.html):
Big outdoor-friendly buttons (>= 48px tall).
Select bus from buses in data.js (showing bus number + route name).
Driver PIN input (remembered in localStorage so the driver doesn't retype it every trip).
Direction toggle (رفتن به دانشگاه / برگشت از دانشگاه).
1-tap Occupancy buttons (خالی, تقریباً پر, پر) & Status buttons (فعال, با تأخیر).
Huge Start/Stop button using navigator.geolocation.watchPosition (enableHighAccuracy: true, maximumAge: 3000, timeout: 10000).
Throttle GPS POST requests to once every 3–4 seconds, but send immediately whenever the driver taps Occupancy, Status, Direction, or Stop.
Use Screen Wake Lock API (navigator.wakeLock.request('screen')) while tracking, with a clear Persian reminder to keep the screen awake and browser tab open.
Show live GPS accuracy (e.g., دقت GPS: ۱۲ متر), warning if accuracy > 80 meters, and last successful sync time.
Passenger App (index.html):
When liveConfig.apiUrl is non-empty, poll GET liveConfig.apiUrl every liveConfig.pollMs.
Snap-to-route projection: Project each live (lat, lng) onto the closest point on the line segments of e.track.pts (not just vertices) to compute exact route distance e.s in meters.
Smoothly interpolate each live bus marker toward its latest GPS position inside frame() instead of jumping abruptly.
Use the live bus's real direction (driver.mode ➔ dirFor or movement delta along e.track) so live buses always move in their true direction on the map and give true ETAs—do not overwrite a live bus's true direction when the passenger toggles mode.
Live vs. Demo Badges:
If (serverTime - updatedAt) <= liveConfig.staleMs: mark bus as LIVE, show a green "زنده · GPS" badge + "آخرین بروزرسانی: X ثانیه پیش" in the bottom sheet, and show "زنده" in the Trip Planner.
Otherwise: fall back to demo animation ("داده آزمایشی") if liveConfig.fallbackToDemo === true, or mark as "آفلاین" if false.
Implementation Steps
Step 1: Tiny PHP Relay (api.php) + Config (data.js & editor.html)
Create the complete api.php (CORS, flock JSON storage, DRIVER_PIN, GET & POST, stop handling, serverTime). Add liveConfig to data.js, and update editor.html (buildDataJs() + optional API URL field in settings/footer) so liveConfig is always preserved when downloading data.js.
Step 2: Driver GPS Sender App (driver.html)
Build the complete mobile-first Persian RTL driver.html with bus selector, PIN check/validation, direction toggle, 1-tap occupancy & status controls, Start/Stop GPS watchPosition, Wake Lock, throttled POST sync to liveConfig.apiUrl, and clear connection/accuracy feedback.
Step 3: Live Polling, Route-Snapping & Smooth Movement (index.html)
Add liveConfig polling in index.html, segment-projection math to snap live (lat, lng) onto e.track for accurate e.s, smooth marker interpolation between polls, and live syncing of occupancy, status, speed, and dir without breaking the existing map or demo mode.
Step 4: Live Badges, Hybrid Fallback, Live ETA & Trip Planner (index.html)
Update the bus bottom sheet and Moovit-style Trip Planner (planTrip) so live buses show "زنده · GPS" + seconds since last update (مثلاً ۵ ثانیه پیش), compute live ETAs from real GPS positions/speeds, and cleanly fall back to "داده آزمایشی" (or offline) when a bus goes stale (> staleMs).
Step 5: Campus Field-Test Polish & Diagnostics
Add a subtle live-connection indicator on index.html (e.g., how many buses are live vs demo, or gentle notice if API is unreachable), GPS accuracy/background warnings on driver.html, and mobile Chrome/Safari edge-case fixes.
Start with Step 1 only. Give me the complete api.php, data.js, and editor.html files plus testing instructions, then stop and wait for "next".