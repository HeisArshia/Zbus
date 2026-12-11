const university = {
  name: "دانشگاه آزاد کرمان",
  lat: 30.242920217216422,
  lng: 57.07753640869764
};


const stops = [
  {
    id: 1,
    name: "درب اصلی",
    lat: 30.244172661005553,
    lng: 57.07599978294611
  },
  {
    id: 2,
    name: "پارکنیگ",
    lat: 30.245277510308973,
    lng: 57.08042990686565
  },
  {
    id: 3,
    name: "میدان شهرک ایرانمنش",
    lat: 30.24477918887987,
    lng: 57.08464310845626
  },
  {
    id: 4,
    name: "پیچ شهرک ایانمنش",
    lat: 30.247297493513592,
    lng: 57.08518443495826
  },
  {
    id: 5,
    name: "میدان آخر شهرک ایرانمنش",
    lat: 30.249560204396925,
    lng: 57.0833919359624
  },
  {
    id: 6,
    name: "ن و قلم",
    lat: 30.252114142344322,
    lng: 57.08044668184822
  },
  {
    id: 7,
    name: "خوابگاه پسران علوم پزشکی",
    lat: 30.25583226134802,
    lng: 57.082629557331884
  }
];

const routes = [
  {
    id: 1,
    name: "مسیر شهرک ایرانمنش",
    color: "#f59e0b",
    stops: [2, 3, 4, 5, 6],
    path: [
      [30.245277510308973, 57.08042990686565],
      [30.24477918887987, 57.08464310845626],
      [30.247297493513592, 57.08518443495826],
      [30.249560204396925, 57.0833919359624],
      [30.250520605080347, 57.07961112187569],
      [30.252114142344322, 57.08044668184822]
    ]
  }
];

const buses = [
  {
    id: 1,
    number: "1",
    routeId: 1,
    destination: "میرزا آقاخان",
    occupancy: "available",
    status: "active"
  }
];

// Optional: saved places / landmarks (dorms, faculties, library ...).
// icon is optional (default 📍). Edit or delete the sample below from the editor.
const places = [
  {
    id: 1,
    name: "کتابخانه دانشگاه (نمونه)",
    icon: "📚",
    lat: 30.2437,
    lng: 57.0771
  }
];

// Live GPS settings (used by driver.html and index.html).
// apiUrl empty = demo mode only (no live GPS).
const liveConfig = {
  apiUrl: "",          // e.g. "https://yourdomain.ir/zbus/api.php"
  pollMs: 3500,        // how often index.html fetches live positions (ms)
  staleMs: 60000,      // signal older than this (ms) falls back to demo/offline
  fallbackToDemo: true // true = keep simulated demo for buses without a live driver
};
