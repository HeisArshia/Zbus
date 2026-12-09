# ZBUS PHONE LITE (Free Claude Version)

You are helping me build a simple university bus tracking app that I can fully manage on my phone.

**Hard Limits:**
- No React, no Node, no npm, no backend
- Only these files: `index.html`, `editor.html`, `data.js`
- Use only CDN (HTML + Tailwind + Leaflet)
- Must work by opening the HTML files in phone browser
- One small step at a time
- After every step, stop and wait for me

---

## Goal

Two pages:

1. **index.html** → The main beautiful bus tracking app (for students)
2. **editor.html** → A simple editor where I can:
   - See all bus stops, routes, and buses
   - Add new ones
   - Edit existing ones
   - Delete them
   - Download a new `data.js` file

After I download `data.js` from the editor, I replace the old file and the main app updates.

---

## File Structure

- `index.html`     → Main passenger app
- `editor.html`    → Data editor (add/edit/delete + download)
- `data.js`        → All data (stops, routes, buses)

---

## Tech (Forced)
- Plain HTML
- Tailwind CSS (CDN)
- Leaflet (CDN)
- CartoDB Positron tiles
- Vazirmatn font
- Vanilla JavaScript

---

## Main App (index.html) Must Have
- Full screen modern map
- University marker
- Bus stops
- 2 routes with lines
- 3 moving buses
- Click bus → nice bottom sheet showing:
  - Bus number
  - Destination
  - Next stop
  - ETA
  - Occupancy (خالی / تقریباً پر / پر)
  - Status
  - “داده آزمایشی” badge
- “رفتن به دانشگاه / برگشت از دانشگاه” toggle
- Fully Persian + RTL
- Clean premium look

---

## Editor (editor.html) Must Have

A simple and clean page where I can manage data:

### Stops Section
- List of all stops (name + lat + lng)
- Button to Add new stop
- Edit and Delete buttons for each stop

### Routes Section
- List of routes
- Ability to add/edit route name, color, and list of stops
- Ability to define the path (list of coordinates)

### Buses Section
- List of buses
- Add/Edit: number, route, destination, occupancy, status

### Important Button
- **“دانلود data.js”** button  
  When clicked, it generates and downloads a complete `data.js` file with all current data.

The editor must be fully Persian + RTL and easy to use on phone.

---

## data.js Format (Must Follow)

```js
const university = {
  name: "دانشگاه آزاد کرمان",
  lat: 30.28,
  lng: 57.05
};

const stops = [
  { id: 1, name: "ایستگاه مرکزی", lat: 30.281, lng: 57.048 },
  // ...
];

const routes = [
  {
    id: 1,
    name: "مسیر دانشگاه",
    color: "#3b82f6",
    stops: [1, 2, 3],
    path: [[30.28, 57.05], [30.282, 57.047], ...]
  }
];

const buses = [
  {
    id: 1,
    number: "۱۲",
    routeId: 1,
    destination: "دانشگاه",
    occupancy: "available", // available | nearly | full
    status: "active"
  }
];
```

---

## Design
- Soft modern look
- Custom bus markers
- Elegant bottom sheet in main app
- Clean form-style editor
- Big readable text for phone

Map tiles:
`https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png`

---

## How to Work
1. Do only one step
2. Give me the full code of the files
3. Tell me how to test on my phone
4. Stop and wait for “next”

---

## Steps

**Step 1:** Create basic `index.html` + empty `data.js`  
(RTL, Tailwind, font, full-screen map, header)

**Step 2:** Create `editor.html` with working Stops management  
(list + add + edit + delete)

**Step 3:** Add Routes and Buses management to the editor  
+ make the “Download data.js” button work

**Step 4:** Connect real data from `data.js` to the map in `index.html`  
(show stops, routes, static buses)

**Step 5:** Make beautiful bottom sheet with full bus information

**Step 6:** Make buses move + live ETA

**Step 7:** Final polish + To/From toggle

---

Start with **Step 1** only.  
Give me the files and stop.
