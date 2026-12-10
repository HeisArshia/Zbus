# ZBUS TRIP PLANNER UPGRADE (`agent.md`)

You are helping me upgrade my existing university bus tracking web app (**زی‌بس**) by adding a **Destination & Step-by-Step Trip Planner** (inspired by Moovit's itinerary view).

---

## Hard Limits (Must Follow)
- **No React, no Node, no npm, no backend, no build tools.**
- **Only these 3 files exist in the project:**
  - `index.html` (Main passenger app — already built)
  - `editor.html` (Phone data editor — already built)
  - `data.js` (All stops, routes, buses — already built)
- Use only **CDN** links already in the project (Tailwind CSS, Leaflet, Vazirmatn font) + Vanilla JavaScript.
- Must work cleanly on a phone browser (GitHub Pages / mobile Chrome & Safari).
- **Work ONE small step at a time.**
- **After every step, stop and wait for me to say `"next"`.**

---

## Current Project Context (Do Not Break Existing Features)

### Existing `data.js` Schema
```js
const university = {
  name: "دانشگاه آزاد کرمان",
  lat: 30.242920217216422,
  lng: 57.07753640869764
};

const stops = [
  { id: 1, name: "درب اصلی", lat: 30.244172661005553, lng: 57.07599978294611 },
  // ...
];

const routes = [
  {
    id: 1,
    name: "مسیر شهرک ایرانمنش",
    color: "#f59e0b",
    stops: [2, 3, 4, 5, 6],
    path: [[30.245277510308973, 57.08042990686565], ...]
  }
];

const buses = [
  {
    id: 1,
    number: "1",
    routeId: 1,
    destination: "میرزا آقاخان",
    occupancy: "available", // available | nearly | full
    status: "active"        // active | delayed | inactive
  }
];
```

### Existing `index.html` Features to Preserve
- Full-screen OpenStreetMap (`https://tile.openstreetmap.org/{z}/{x}/{y}.png`)
- Custom markers: university (`🎓`), colored stop dots, moving bus pills (`🚌`)
- Top glass header with `ویرایشگر` link
- `"رفتن به دانشگاه / برگشت از دانشگاه"` toggle (`mode = 'to' | 'from'`)
- Bottom sheet when tapping a bus (bus number, route, status, destination, next stop, live ETA, occupancy bars, `"داده آزمایشی"` badge)
- Existing helper functions already inside `index.html`: `distM(a, b)`, `getTrack(route)`, `pointAt(t, s)`, `nextStopInfo(e)`, `toFa(n)`, `esc(s)`, `busMarkers`.

---

## New Feature Goal: Moovit-Style Destination & Trip Plan

When a student wants to go somewhere, they choose a **Destination** (and optionally an **Origin** — defaulting to their current GPS location or nearest stop / university), and the app calculates and displays a **step-by-step travel plan (Itinerary)** both in a clean Persian RTL bottom sheet and highlighted on the map.

### What the Trip Plan Must Show (Moovit-Inspired, Mobile-First)
1. **Destination Picker UI (in `index.html`):**
   - A clean `"کجا می‌خواهید بروید؟"` (Where to?) button/bar in the top controls.
   - Allows selecting:
     - **مبدأ (Origin):** `"موقعیت فعلی من"` (GPS via `navigator.geolocation`, with fallback to University or any chosen stop) OR any stop from `stops` / `university`.
     - **مقصد (Destination):** Any stop from `stops` or `university` (plus optional saved places / landmarks if added to `data.js`).
2. **Smart Multi-Step Routing Engine (Client-Side JS):**
   - **Step 1 — Walk to Boarding Stop (`پیاده‌روی تا ایستگاه`):**
     - Finds the nearest boarding stop on a route that reaches the destination (or transfers to it).
     - Calculates walking distance in meters (`distM`) and walking time (`~80 m/min` / `5 km/h`).
   - **Step 2 — Wait & Board Bus (`سوار شدن به اتوبوس`):**
     - Shows matching bus number(s) & route color badge, live wait time (`ETA` of the nearest approaching active bus on `busMarkers`), and occupancy status.
   - **Step 3 — Ride Stops (`تعداد ایستگاه‌ها و زمان حرکت`):**
     - Lists intermediate stops count (`مثلاً ۴ ایستگاه · ۸ دقیقه`), expandable to show each stop name along the ride, and the alighting stop (`پیاده شدن در ایستگاه ...`).
     - *(Bonus if 2 routes exist)*: Support 1-transfer plans if no single direct route connects origin stop and destination stop.
   - **Step 4 — Final Walk (`پیاده‌روی تا مقصد`):**
     - Walking distance and minutes from the alighting stop to the exact destination point.
   - **Summary Header:** Total trip duration (`مثلاً ۱۱ دقیقه`), departure/arrival estimate, and `"داده آزمایشی"` badge when live bus times are simulated.
3. **Map Visualization of the Active Plan:**
   - Draws **dashed walking lines** (`dashArray: '6, 8'`) from Origin → Boarding Stop and Alighting Stop → Destination.
   - Highlights the **bus ride segment** along `route.path` in the route's color.
   - Places clear **Start (`مبدأ`)**, **Board/Alight (`سوار/پیاده`)**, and **Destination (`مقصد`)** pins, and fits map bounds to the planned itinerary.
   - Includes a `"بستن برنامه سفر"` (Close plan) button to return to the normal live map view.

---

## Design & UX Rules
- **100% Persian + RTL** (`dir="rtl"`, `Vazirmatn` font, Persian digits via `toFa()`).
- **Phone-sized tap targets** (minimum `44px` height, large readable text, clean Tailwind cards).
- **Graceful fallbacks:** If GPS permission is denied or unavailable on desktop/phone, let the user pick any stop or `"دانشگاه آزاد کرمان"` as their starting point without errors.
- Keep `editor.html` and `data.js` backward-compatible (any optional new fields in `data.js` must have safe defaults).

---

## How You Must Work
1. **Execute ONLY ONE step per response.**
2. Output the **complete, ready-to-copy code** for any modified file(s) in that step (never partial snippets with `...` that break copy-pasting on a phone).
3. Give clear instructions on **how to test that step** in the browser / phone.
4. **Stop immediately and wait for `"next"`.**

---

## Implementation Steps

- **Step 1: Destination & Origin Picker UI (`index.html`)**  
  Add the `"کجا می‌خواهید بروید؟"` trigger button under the header and a clean RTL picker sheet where the user can choose Origin (`موقعیت من` / `دانشگاه` / any stop) and Destination (`دانشگاه` / any stop), with a `"نمایش مسیر پیشنهادی"` button (logging/previewing the selected pair first).

- **Step 2: Client-Side Trip Calculation Engine (`index.html`)**  
  Implement the routing logic that finds the best direct route (and 1-transfer fallback) between Origin and Destination, computing walking segments (`distM` + minutes), live bus wait ETA from `busMarkers`, ride stop count, ride duration, and total trip minutes.

- **Step 3: Moovit-Style Step-by-Step Itinerary Sheet (`index.html`)**  
  Render the vertical timeline bottom sheet showing total time, each step (`پیاده‌روی` → `انتظار برای اتوبوس` → `حرکت با اتوبوس + لیست ایستگاه‌ها` → `پیاده‌روی تا مقصد`), route color badges, and occupancy status.

- **Step 4: Map Route Highlighting & Walking Polylines (`index.html`)**  
  Draw dashed walking lines and the highlighted bus path segment on the Leaflet map when an itinerary is open, add start/end markers, auto-fit bounds, and restore normal view when closed.

- **Step 5: Optional Saved Places / Landmarks in `editor.html` & `data.js` + Final Polish**  
  Optionally allow adding custom destinations/landmarks (like dorms, gates, faculties) in `editor.html` and polish mobile scrolling, empty states, and edge cases.

---

Start with **Step 1** only. Give me the updated `index.html` and testing instructions, then stop and wait for `"next"`.