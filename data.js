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
    name: "پارکینگ",
    lat: 30.245277510308973,
    lng: 57.08042990686565
  },
  {
    id: 3,
    name: "میدان ملاصدرا",
    lat: 30.244737,
    lng: 57.084638
  },
  {
    id: 4,
    name: "ایرج بسطامی",
    lat: 30.247285,
    lng: 57.085164
  },
  {
    id: 5,
    name: "قبل از میدان گوهر هشتم",
    lat: 30.248475,
    lng: 57.084325
  },
  {
    id: 6,
    name: "ن و القلم",
    lat: 30.252114142344322,
    lng: 57.08044668184822
  },
  {
    id: 8,
    name: "شهاب ۵۵",
    lat: 30.263147,
    lng: 57.08733
  },
  {
    id: 9,
    name: "شهاب ۴۷",
    lat: 30.266045,
    lng: 57.085313
  },
  {
    id: 10,
    name: "شهاب ۳۷",
    lat: 30.269369,
    lng: 57.082978
  },
  {
    id: 11,
    name: "شهاب ۲۵-۲۳",
    lat: 30.272872,
    lng: 57.080544
  },
  {
    id: 12,
    name: "صدا سیما",
    lat: 30.274313,
    lng: 57.079528
  },
  {
    id: 13,
    name: "شهاب ۱۱-۱۳",
    lat: 30.277023,
    lng: 57.077643
  },
  {
    id: 14,
    name: "شهاب ۳-۵",
    lat: 30.279152,
    lng: 57.076119
  },
  {
    id: 15,
    name: "قرنی برگشت از دانشگاه",
    lat: 30.283654,
    lng: 57.073031
  },
  {
    id: 16,
    name: "چهارراه معلم-سپه",
    lat: 30.287412,
    lng: 57.070428
  },
  {
    id: 17,
    name: "باغ ملی",
    lat: 30.291269,
    lng: 57.068762
  },
  {
    id: 18,
    name: "پارک ریاضایت - کتابخانه ملی (مرکزی)",
    lat: 30.292995,
    lng: 57.067176
  },
  {
    id: 19,
    name: "انتهای بلوار ملاصدرا",
    lat: 30.249839,
    lng: 57.082107
  },
  {
    id: 20,
    name: "قرنی ۱۰-۱۲",
    lat: 30.286913,
    lng: 57.070564
  },
  {
    id: 21,
    name: "قرنی رفت به دانشگاه",
    lat: 30.283619,
    lng: 57.072799
  },
  {
    id: 22,
    name: "شهاب ۶-۸",
    lat: 30.278541,
    lng: 57.076378
  },
  {
    id: 23,
    name: "شهاب ۱۲-رازی",
    lat: 30.276989,
    lng: 57.077437
  },
  {
    id: 24,
    name: "شهاب ۱۸",
    lat: 30.274433,
    lng: 57.07925
  },
  {
    id: 25,
    name: "شهاب ۳۰-۳۲ (هشت‌متری)",
    lat: 30.271929,
    lng: 57.080981
  },
  {
    id: 26,
    name: "شهاب ۴۰",
    lat: 30.269024,
    lng: 57.082941
  },
  {
    id: 27,
    name: "شهاب ۵۴",
    lat: 30.26598,
    lng: 57.085057
  },
  {
    id: 28,
    name: "پارک هدایت",
    lat: 30.263641,
    lng: 57.086454
  },
  {
    id: 29,
    name: "حافظان قرآن",
    lat: 30.251253,
    lng: 57.079498
  },
  {
    id: 30,
    name: "بعثت",
    lat: 30.243968,
    lng: 57.075433
  }
];

const routes = [];

const buses = [];

// Optional: saved places / landmarks
const places = [];

// Live GPS settings (used by driver.html and index.html).
// apiUrl empty = demo mode only (no live GPS).
const liveConfig = {
  apiUrl: "https://zbus-api.onrender.com/api.php",          // e.g. "https://yourdomain.ir/zbus/api.php"
  pollMs: 3500,        // how often index.html fetches live positions (ms)
  staleMs: 60000,      // signal older than this (ms) falls back to demo/offline
  fallbackToDemo: true // true = keep simulated demo for buses without a live driver
};
