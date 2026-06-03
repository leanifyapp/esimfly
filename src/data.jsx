/* data.jsx — shared mock dataset for eSIMFly screens */

const DESTINATIONS = [
  { code: "JP", name: "Japan",          region: "Asia",     hue: 10,  from: 4.50, top: true,  nets: "5G", plans: 6 },
  { code: "US", name: "United States",  region: "Americas", hue: 250, from: 5.00, top: true,  nets: "5G", plans: 7 },
  { code: "FR", name: "France",         region: "Europe",   hue: 265, from: 3.90, top: true,  nets: "5G", plans: 5 },
  { code: "TH", name: "Thailand",       region: "Asia",     hue: 150, from: 3.20, top: true,  nets: "4G", plans: 5 },
  { code: "AE", name: "UAE",            region: "Mid. East",hue: 70,  from: 6.50, top: false, nets: "5G", plans: 4 },
  { code: "ES", name: "Spain",          region: "Europe",   hue: 40,  from: 3.90, top: false, nets: "5G", plans: 5 },
  { code: "IT", name: "Italy",          region: "Europe",   hue: 145, from: 4.10, top: false, nets: "5G", plans: 5 },
  { code: "GB", name: "United Kingdom", region: "Europe",   hue: 285, from: 4.30, top: false, nets: "5G", plans: 6 },
  { code: "SG", name: "Singapore",      region: "Asia",     hue: 0,   from: 4.80, top: false, nets: "5G", plans: 4 },
  { code: "AU", name: "Australia",      region: "Oceania",  hue: 200, from: 5.50, top: false, nets: "5G", plans: 5 },
  { code: "MX", name: "Mexico",         region: "Americas", hue: 130, from: 4.00, top: false, nets: "4G", plans: 4 },
  { code: "TR", name: "Türkiye",        region: "Europe",   hue: 25,  from: 3.50, top: false, nets: "4G", plans: 5 },
];

const REGIONS = [
  { code: "EU", name: "Europe",  count: 39, from: 5.0, hue: 265 },
  { code: "AS", name: "Asia",    count: 21, from: 4.5, hue: 150 },
  { code: "NA", name: "N. America", count: 3, from: 6.0, hue: 250 },
  { code: "GL", name: "Global",  count: 137, from: 9.0, hue: 200 },
];

/* plans for a destination (Japan-shaped sample) */
const PLANS = [
  { id: "jp-1", data: "1 GB",   days: 7,  price: 4.50,  best: false, eco: true },
  { id: "jp-3", data: "3 GB",   days: 15, price: 9.50,  best: false, eco: true },
  { id: "jp-5", data: "5 GB",   days: 30, price: 13.00, best: true,  eco: true },
  { id: "jp-10",data: "10 GB",  days: 30, price: 19.50, best: false, eco: true },
  { id: "jp-20",data: "20 GB",  days: 30, price: 29.00, best: false, eco: true },
  { id: "jp-un",data: "Unlimited", days: 30, price: 39.00, best: false, eco: true },
];

/* B2B portal clients */
const CLIENTS = [
  { id: "ES-48201", name: "Mara Devlin",   dest: "JP", data: "5 GB",  used: 2.1, total: 5,  status: "active",   days: 12, issued: "May 28" },
  { id: "ES-48198", name: "Theo Park",     dest: "FR", data: "10 GB", used: 8.7, total: 10, status: "warning",  days: 2,  issued: "May 20" },
  { id: "ES-48177", name: "Aria Nakamura", dest: "US", data: "20 GB", used: 4.0, total: 20, status: "active",   days: 24, issued: "May 25" },
  { id: "ES-48150", name: "Liam Osei",     dest: "TH", data: "3 GB",  used: 3.0, total: 3,  status: "danger",   days: 0,  issued: "May 10" },
  { id: "ES-48142", name: "Sofia Reyes",   dest: "AE", data: "5 GB",  used: 1.2, total: 5,  status: "active",   days: 19, issued: "May 24" },
  { id: "ES-48120", name: "Noah Bauer",    dest: "ES", data: "Unltd", used: 12.4,total: 30, status: "active",   days: 8,  issued: "May 22" },
  { id: "ES-48099", name: "Yuki Tanaka",   dest: "SG", data: "1 GB",  used: 0.4, total: 1,  status: "active",   days: 5,  issued: "May 29" },
  { id: "ES-48075", name: "Elena Costa",   dest: "IT", data: "10 GB", used: 9.9, total: 10, status: "warning",  days: 1,  issued: "May 18" },
];

const STAT_CARDS = [
  { label: "Active eSIMs",     value: "1,284", delta: "+12.4%",  up: true,  icon: "device-sim" },
  { label: "Issued this month",value: "3,902", delta: "+8.1%",   up: true,  icon: "qrcode" },
  { label: "Data delivered",   value: "8.4 TB", delta: "+21%",   up: true,  icon: "world" },
  { label: "MRR",              value: "$48,210",delta: "+5.6%",   up: true,  icon: "credit-card" },
];

Object.assign(window, { DESTINATIONS, REGIONS, PLANS, CLIENTS, STAT_CARDS });
