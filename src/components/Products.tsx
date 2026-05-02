import { useState } from "react";
import { useCart } from "../context/CartContext";
import { TyreIcon, BrakeIcon, BulbIcon, ElectricalIcon, EngineIcon, BatteryIcon } from "./CategoryIcons";

// ═══════════════════════════════════════════════════════
// DATA LAYER
// ═══════════════════════════════════════════════════════

// ─── PARTNER TYRE BRANDS ────────────────────────────
const partnerBrands = [
  { name: "Michelin", icon: "🇫🇷" },
  { name: "Continental", icon: "🇩🇪" },
  { name: "Pirelli", icon: "🇮🇹" },
  { name: "Bridgestone", icon: "🇯🇵" },
  { name: "Hankook", icon: "🇰🇷" },
  { name: "Goodyear", icon: "🇺🇸" },
  { name: "Dunlop", icon: "🇬🇧" },
  { name: "Falken", icon: "🇯🇵" },
  { name: "Nexen", icon: "🇰🇷" },
  { name: "Cooper", icon: "🇺🇸" },
  { name: "BFGoodrich", icon: "🇺🇸" },
];

// ─── PARTNER TYRE DATA ──────────────────────────────
interface PartnerTyre {
  id: number;
  brand: string;
  size: string;
  width: number;
  ratio: number;
  rim: number;
  li_ss: string;
  pattern: string;
  price: number;
  rating: number;
  reviews: number;
  badge?: string;
  image: string;
  stock: string;
  category: string;
}

const partnerTyres: PartnerTyre[] = [
  { id: 1001, brand: "Michelin", size: "205/55R16", width: 205, ratio: 55, rim: 16, li_ss: "91V", pattern: "Primacy 4+", price: 22500, rating: 4.9, reviews: 234, badge: "Best Seller", image: "/images/hero-tire.jpg", stock: "In Stock", category: "PCR" },
  { id: 1002, brand: "Michelin", size: "245/40R18", width: 245, ratio: 40, rim: 18, li_ss: "97Y", pattern: "Pilot Sport 5", price: 25800, rating: 4.9, reviews: 345, badge: "New", image: "/images/suv-tire.jpg", stock: "In Stock", category: "PCR" },
  { id: 1003, brand: "Michelin", size: "225/45R17", width: 225, ratio: 45, rim: 17, li_ss: "91W", pattern: "Primacy 4+", price: 23500, rating: 4.8, reviews: 189, image: "/images/hero-tire.jpg", stock: "Limited", category: "PCR" },
  { id: 1004, brand: "Continental", size: "205/55R16", width: 205, ratio: 55, rim: 16, li_ss: "91V", pattern: "UltraContact", price: 19500, rating: 4.8, reviews: 189, image: "/images/hero-tire.jpg", stock: "In Stock", category: "PCR" },
  { id: 1005, brand: "Continental", size: "255/55R19", width: 255, ratio: 55, rim: 19, li_ss: "107W", pattern: "CrossContact", price: 27500, rating: 4.8, reviews: 178, image: "/images/suv-tire.jpg", stock: "In Stock", category: "LVR" },
  { id: 1006, brand: "Pirelli", size: "275/55R20", width: 275, ratio: 55, rim: 20, li_ss: "113V", pattern: "Scorpion ATR", price: 28500, rating: 4.9, reviews: 312, badge: "Premium", image: "/images/suv-tire.jpg", stock: "In Stock", category: "LVR" },
  { id: 1007, brand: "Pirelli", size: "205/55R16", width: 205, ratio: 55, rim: 16, li_ss: "91V", pattern: "Cinturato P7", price: 19200, rating: 4.7, reviews: 156, badge: "Eco", image: "/images/hero-tire.jpg", stock: "In Stock", category: "PCR" },
  { id: 1008, brand: "Bridgestone", size: "215/55R17", width: 215, ratio: 55, rim: 17, li_ss: "94W", pattern: "Turanza T005", price: 20500, rating: 4.8, reviews: 198, image: "/images/hero-tire.jpg", stock: "In Stock", category: "PCR" },
  { id: 1009, brand: "Hankook", size: "225/45R17", width: 225, ratio: 45, rim: 17, li_ss: "91Y", pattern: "Ventus S1 evo3", price: 16800, rating: 4.7, reviews: 178, image: "/images/suv-tire.jpg", stock: "In Stock", category: "PCR" },
  { id: 1010, brand: "Goodyear", size: "265/70R18", width: 265, ratio: 70, rim: 18, li_ss: "116H", pattern: "Wrangler AT", price: 26800, rating: 4.7, reviews: 145, badge: "Popular", image: "/images/suv-tire.jpg", stock: "In Stock", category: "LVR" },
  { id: 1011, brand: "Dunlop", size: "225/45R18", width: 225, ratio: 45, rim: 18, li_ss: "95Y", pattern: "SP Sport LM705", price: 18200, rating: 4.6, reviews: 123, image: "/images/hero-tire.jpg", stock: "Limited", category: "PCR" },
  { id: 1012, brand: "Falken", size: "245/40R18", width: 245, ratio: 40, rim: 18, li_ss: "97W", pattern: "Azenis FK510", price: 17500, rating: 4.6, reviews: 112, image: "/images/suv-tire.jpg", stock: "In Stock", category: "PCR" },
  { id: 1013, brand: "Nexen", size: "205/55R16", width: 205, ratio: 55, rim: 16, li_ss: "91V", pattern: "N'Fera SU1", price: 14200, rating: 4.5, reviews: 98, image: "/images/hero-tire.jpg", stock: "In Stock", category: "PCR" },
  { id: 1014, brand: "Cooper", size: "195/65R15", width: 195, ratio: 65, rim: 15, li_ss: "91H", pattern: "Evolution Tour", price: 15800, rating: 4.5, reviews: 89, image: "/images/hero-tire.jpg", stock: "Limited", category: "PCR" },
  { id: 1015, brand: "BFGoodrich", size: "285/70R17", width: 285, ratio: 70, rim: 17, li_ss: "121Q", pattern: "All-Terrain T/A", price: 31200, rating: 4.9, reviews: 267, badge: "Extreme", image: "/images/suv-tire.jpg", stock: "In Stock", category: "LVR" },
];

// ─── MAIN CATEGORIES ────────────────────────────────
const mainCategories = [
  { id: "tyres", label: "Tyres", icon: TyreIcon },
  { id: "brakes", label: "Brakes", icon: BrakeIcon },
  { id: "bulbs", label: "Bulbs & Lights", icon: BulbIcon },
  { id: "electricals", label: "Electricals", icon: ElectricalIcon },
  { id: "engine", label: "Engine Parts", icon: EngineIcon },
  { id: "battery", label: "Batteries", icon: BatteryIcon },
];

// ─── AUTO PARTS DATA ────────────────────────────────
interface PartProduct {
  id: number;
  category: string;
  subCategory: string;
  name: string;
  sub: string;
  price: number;
  rating: number;
  reviews: number;
  badge?: string;
  image: string;
  specs: string[];
}

const partsProducts: PartProduct[] = [
  // ── BRAKES ─────────────────────────────────────
  { id: 2001, category: "brakes", subCategory: "Brake Pad", name: "Brembo Ceramic Brake Pads", sub: "Front Set – Low Dust Performance", price: 8500, rating: 4.9, reviews: 412, badge: "Performance", image: "/images/brakes.jpg", specs: ["Ceramic", "Low Dust", "40,000 km"] },
  { id: 2002, category: "brakes", subCategory: "Brake Pad", name: "Bosch QuietCast Brake Pads", sub: "Rear Set – OE Equivalent", price: 6200, rating: 4.8, reviews: 298, image: "/images/brakes.jpg", specs: ["Semi-Metallic", "OE Spec", "35,000 km"] },
  { id: 2003, category: "brakes", subCategory: "Brake Shoe", name: "TRW Rear Brake Shoes", sub: "Drum Brake Set – Japanese Cars", price: 3400, rating: 4.7, reviews: 167, image: "/images/brakes.jpg", specs: ["Drum Type", "OE Standard", "50,000 km"] },
  { id: 2004, category: "brakes", subCategory: "Brake Shoe", name: "ATE Parking Brake Shoes", sub: "Premium Drum Brake Set", price: 2800, rating: 4.6, reviews: 134, image: "/images/brakes.jpg", specs: ["Drum", "European", "45,000 km"] },
  { id: 2005, category: "brakes", subCategory: "Brake Fluid", name: "ATE DOT 4 Brake Fluid", sub: "High-Performance 1L", price: 1200, rating: 4.9, reviews: 523, badge: "Essential", image: "/images/brakes.jpg", specs: ["DOT 4", "265°C", "1 Litre"] },
  { id: 2006, category: "brakes", subCategory: "Brake Fluid", name: "Bosch DOT 5.1 Brake Fluid", sub: "Racing Spec 500mL", price: 1800, rating: 4.8, reviews: 289, image: "/images/brakes.jpg", specs: ["DOT 5.1", "270°C", "500 mL"] },
  // ── BULBS & LIGHTS ─────────────────────────────
  { id: 2007, category: "bulbs", subCategory: "LED", name: "Philips Ultinon Pro LED", sub: "H7 LED Kit – Pair", price: 6500, rating: 4.9, reviews: 456, badge: "Brightest", image: "/images/bulbs-lights.jpg", specs: ["6000K White", "3000 Lumens", "Plug & Play"] },
  { id: 2008, category: "bulbs", subCategory: "LED", name: "Osram Night Breaker LED", sub: "H4 LED Conversion Kit", price: 5500, rating: 4.8, reviews: 312, image: "/images/bulbs-lights.jpg", specs: ["6500K", "2500 Lumens", "CANbus Ready"] },
  { id: 2009, category: "bulbs", subCategory: "HID", name: "Philips Xenon HID Kit", sub: "D2S 35W – Pair", price: 8500, rating: 4.7, reviews: 198, image: "/images/bulbs-lights.jpg", specs: ["4300K", "3200 Lumens", "OEM Quality"] },
  { id: 2010, category: "bulbs", subCategory: "HID", name: "Osram Xenarc Night Breaker", sub: "D1S HID Bulbs", price: 9200, rating: 4.8, reviews: 145, badge: "OEM+", image: "/images/bulbs-lights.jpg", specs: ["4500K", "3500 Lumens", "German Made"] },
  { id: 2011, category: "bulbs", subCategory: "Halogen", name: "Osram Night Breaker 200", sub: "H4 Halogen – Pair", price: 1800, rating: 4.6, reviews: 678, image: "/images/bulbs-lights.jpg", specs: ["+200% Bright", "3400K", "Long Life"] },
  { id: 2012, category: "bulbs", subCategory: "Halogen", name: "Philips X-tremeVision Pro", sub: "H7 Halogen – Pair", price: 2200, rating: 4.7, reviews: 534, badge: "Popular", image: "/images/bulbs-lights.jpg", specs: ["+130% Vision", "3600K", "UV Filter"] },
  // ── ELECTRICALS ────────────────────────────────
  { id: 2013, category: "electricals", subCategory: "Ignition Coil", name: "NGK Ignition Coil", sub: "Single – Japanese Cars", price: 4200, rating: 4.9, reviews: 345, badge: "Genuine", image: "/images/ignition-coil.jpg", specs: ["OE Spec", "100K km life", "Direct Fit"] },
  { id: 2014, category: "electricals", subCategory: "Ignition Coil", name: "Bosch Ignition Coil Pack", sub: "Set of 4 – European Cars", price: 15800, rating: 4.8, reviews: 234, image: "/images/ignition-coil.jpg", specs: ["OE Equivalent", "High Output", "4-Pack"] },
  { id: 2015, category: "electricals", subCategory: "AC Fuel Pump", name: "Denso AC Compressor", sub: "Complete Assembly – Toyota", price: 28500, rating: 4.8, reviews: 167, badge: "OEM", image: "/images/ac-fuel-pump.jpg", specs: ["OEM Denso", "R134a", "With Clutch"] },
  { id: 2016, category: "electricals", subCategory: "AC Fuel Pump", name: "Bosch Electric Fuel Pump", sub: "In-Tank – Universal", price: 9500, rating: 4.7, reviews: 289, image: "/images/ac-fuel-pump.jpg", specs: ["255 LPH", "Universal", "12V DC"] },
  { id: 2017, category: "electricals", subCategory: "Head Light Set", name: "Depo Projector Headlight Set", sub: "Complete Pair – Civic/Corolla", price: 18500, rating: 4.6, reviews: 123, image: "/images/headlight-set.jpg", specs: ["Projector Lens", "Pair L+R", "Plug & Play"] },
  { id: 2018, category: "electricals", subCategory: "Head Light Set", name: "TYC LED Headlight Assembly", sub: "Full Set – SUV Application", price: 22500, rating: 4.7, reviews: 98, badge: "Premium", image: "/images/headlight-set.jpg", specs: ["LED DRL", "SAE/DOT", "Complete Pair"] },
  // ── ENGINE PARTS ───────────────────────────────
  { id: 2019, category: "engine", subCategory: "Engine Parts", name: "Bosch Engine Oil Filter", sub: "High-Performance Filtration", price: 1250, rating: 4.9, reviews: 412, badge: "Genuine", image: "/images/engine-parts.jpg", specs: ["OE Equivalent", "99.9% Filtration", "15K km"] },
  { id: 2020, category: "engine", subCategory: "Engine Parts", name: "NGK Iridium Spark Plugs", sub: "Set of 4 Plugs", price: 3200, rating: 4.8, reviews: 298, image: "/images/engine-parts.jpg", specs: ["Iridium Tip", "100K km life", "Fuel Efficient"] },
  { id: 2021, category: "engine", subCategory: "Engine Parts", name: "Mann Air Filter Combo", sub: "Cabin & Engine Filter", price: 2100, rating: 4.7, reviews: 189, image: "/images/engine-parts.jpg", specs: ["Activated Carbon", "OE Quality", "Combo Pack"] },
  // ── BATTERY ────────────────────────────────────
  { id: 2022, category: "battery", subCategory: "Battery", name: "Exide Mileage 65Ah", sub: "Maintenance-Free Battery", price: 9500, rating: 4.6, reviews: 345, image: "/images/battery.jpg", specs: ["65Ah", "48-month warranty", "Free Install"] },
  { id: 2023, category: "battery", subCategory: "Battery", name: "Amaron Pro 80Ah", sub: "High-Capacity Battery", price: 12500, rating: 4.7, reviews: 267, badge: "Heavy Duty", image: "/images/battery.jpg", specs: ["80Ah", "60-month warranty", "SUV/Truck"] },
  { id: 2024, category: "battery", subCategory: "Battery", name: "Bosch Silver 55Ah", sub: "Premium Compact Battery", price: 8500, rating: 4.8, reviews: 198, image: "/images/battery.jpg", specs: ["55Ah", "36-month warranty", "Maintenance-free"] },
];

// ─── YOKOHAMA TYRE DATA (KEPT AS MAIN COLLECTION) ───
interface TyreProduct {
  id: number; size: string; width: number; ratio: number; rim: number; li_ss: string;
  pattern: string; unit: string; origin: string; category: string; subBrand: string;
  price: number; rating: number; reviews: number; badge?: string; image: string; stock: string;
}

const tyreProducts: TyreProduct[] = [
  // ── JAPAN ORIGIN – BLUE EARTH PCR ──
  { id: 1, size: "185/70R14", width: 185, ratio: 70, rim: 14, li_ss: "88H", pattern: "AE50", unit: "TL", origin: "Japan Origin", category: "PCR", subBrand: "BLUE EARTH", price: 12500, rating: 4.8, reviews: 156, image: "/images/hero-tire.jpg", stock: "In Stock" },
  { id: 2, size: "185/55R15", width: 185, ratio: 55, rim: 15, li_ss: "82V", pattern: "AE51", unit: "TL", origin: "Japan Origin", category: "PCR", subBrand: "BLUE EARTH", price: 13800, rating: 4.7, reviews: 132, badge: "Popular", image: "/images/hero-tire.jpg", stock: "In Stock" },
  { id: 3, size: "185/65R15", width: 185, ratio: 65, rim: 15, li_ss: "88H", pattern: "ES32", unit: "TL", origin: "Japan Origin", category: "PCR", subBrand: "BLUE EARTH", price: 14200, rating: 4.9, reviews: 210, badge: "Best Seller", image: "/images/hero-tire.jpg", stock: "In Stock" },
  { id: 4, size: "195/60R15", width: 195, ratio: 60, rim: 15, li_ss: "88V", pattern: "AE50/AE51", unit: "TL", origin: "Japan Origin", category: "PCR", subBrand: "BLUE EARTH", price: 14800, rating: 4.8, reviews: 178, image: "/images/hero-tire.jpg", stock: "In Stock" },
  { id: 5, size: "175/65R15", width: 175, ratio: 65, rim: 15, li_ss: "84H", pattern: "AE51", unit: "TL", origin: "Japan Origin", category: "PCR", subBrand: "BLUE EARTH", price: 13200, rating: 4.6, reviews: 98, image: "/images/hero-tire.jpg", stock: "In Stock" },
  { id: 6, size: "195/65R15", width: 195, ratio: 65, rim: 15, li_ss: "91V", pattern: "AE51", unit: "TL", origin: "Japan Origin", category: "PCR", subBrand: "BLUE EARTH", price: 15200, rating: 4.8, reviews: 187, image: "/images/hero-tire.jpg", stock: "In Stock" },
  { id: 7, size: "205/65R15", width: 205, ratio: 65, rim: 15, li_ss: "94V", pattern: "AE51", unit: "TL", origin: "Japan Origin", category: "PCR", subBrand: "BLUE EARTH", price: 16200, rating: 4.7, reviews: 145, image: "/images/suv-tire.jpg", stock: "In Stock" },
  { id: 8, size: "185/55R16", width: 185, ratio: 55, rim: 16, li_ss: "83V", pattern: "AE51", unit: "TL", origin: "Japan Origin", category: "PCR", subBrand: "BLUE EARTH", price: 15800, rating: 4.7, reviews: 112, image: "/images/hero-tire.jpg", stock: "Limited" },
  { id: 9, size: "195/55R16", width: 195, ratio: 55, rim: 16, li_ss: "87V", pattern: "ES32", unit: "TL", origin: "Japan Origin", category: "PCR", subBrand: "BLUE EARTH", price: 16500, rating: 4.8, reviews: 167, image: "/images/hero-tire.jpg", stock: "In Stock" },
  { id: 10, size: "205/55R16", width: 205, ratio: 55, rim: 16, li_ss: "94V", pattern: "AE51/ES32", unit: "TL", origin: "Japan Origin", category: "PCR", subBrand: "BLUE EARTH", price: 17200, rating: 4.9, reviews: 234, badge: "Premium", image: "/images/hero-tire.jpg", stock: "In Stock" },
  { id: 11, size: "205/60R16", width: 205, ratio: 60, rim: 16, li_ss: "92V", pattern: "AE51", unit: "TL", origin: "Japan Origin", category: "PCR", subBrand: "BLUE EARTH", price: 16800, rating: 4.7, reviews: 156, image: "/images/hero-tire.jpg", stock: "In Stock" },
  { id: 12, size: "215/55R16", width: 215, ratio: 55, rim: 16, li_ss: "97W", pattern: "ES32", unit: "TL", origin: "Japan Origin", category: "PCR", subBrand: "BLUE EARTH", price: 17800, rating: 4.8, reviews: 189, image: "/images/suv-tire.jpg", stock: "In Stock" },
  { id: 13, size: "215/60R16", width: 215, ratio: 60, rim: 16, li_ss: "99V", pattern: "AE51", unit: "TL", origin: "Japan Origin", category: "PCR", subBrand: "BLUE EARTH", price: 17500, rating: 4.7, reviews: 143, image: "/images/suv-tire.jpg", stock: "Limited" },
  { id: 14, size: "225/60R16", width: 225, ratio: 60, rim: 16, li_ss: "98W", pattern: "AE50/AE51", unit: "TL", origin: "Japan Origin", category: "PCR", subBrand: "BLUE EARTH", price: 18200, rating: 4.9, reviews: 201, image: "/images/suv-tire.jpg", stock: "In Stock" },
  { id: 15, size: "215/45R17", width: 215, ratio: 45, rim: 17, li_ss: "91Y", pattern: "ES32", unit: "TL", origin: "Japan Origin", category: "PCR", subBrand: "BLUE EARTH", price: 18800, rating: 4.7, reviews: 134, image: "/images/hero-tire.jpg", stock: "In Stock" },
  { id: 16, size: "215/50R17", width: 215, ratio: 50, rim: 17, li_ss: "95W", pattern: "AE51", unit: "TL", origin: "Japan Origin", category: "PCR", subBrand: "BLUE EARTH", price: 19200, rating: 4.8, reviews: 167, image: "/images/suv-tire.jpg", stock: "In Stock" },
  { id: 17, size: "235/45R17", width: 235, ratio: 45, rim: 17, li_ss: "97W", pattern: "AE51", unit: "TL", origin: "Japan Origin", category: "PCR", subBrand: "BLUE EARTH", price: 19800, rating: 4.8, reviews: 145, image: "/images/suv-tire.jpg", stock: "In Stock" },
  { id: 18, size: "245/45R17", width: 245, ratio: 45, rim: 17, li_ss: "97W", pattern: "AE51", unit: "TL", origin: "Japan Origin", category: "PCR", subBrand: "BLUE EARTH", price: 20800, rating: 4.9, reviews: 178, badge: "Premium", image: "/images/suv-tire.jpg", stock: "Limited" },
  { id: 19, size: "215/40R18", width: 215, ratio: 40, rim: 18, li_ss: "89W", pattern: "AE51", unit: "TL", origin: "Japan Origin", category: "PCR", subBrand: "BLUE EARTH", price: 21500, rating: 4.7, reviews: 98, image: "/images/hero-tire.jpg", stock: "In Stock" },
  { id: 20, size: "225/45R18", width: 225, ratio: 45, rim: 18, li_ss: "91E", pattern: "AE51", unit: "TL", origin: "Japan Origin", category: "PCR", subBrand: "BLUE EARTH", price: 22200, rating: 4.8, reviews: 167, badge: "New", image: "/images/suv-tire.jpg", stock: "In Stock" },
  { id: 21, size: "245/40R18", width: 245, ratio: 40, rim: 18, li_ss: "97W", pattern: "AE50/AE51", unit: "TL", origin: "Japan Origin", category: "PCR", subBrand: "BLUE EARTH", price: 23800, rating: 4.9, reviews: 210, image: "/images/suv-tire.jpg", stock: "In Stock" },
  { id: 22, size: "245/45R19", width: 245, ratio: 45, rim: 19, li_ss: "98W", pattern: "AE51", unit: "TL", origin: "Japan Origin", category: "PCR", subBrand: "BLUE EARTH", price: 25200, rating: 4.7, reviews: 112, image: "/images/suv-tire.jpg", stock: "On Order" },
  // ── ADVAN ──
  { id: 23, size: "275/30ZR20", width: 275, ratio: 30, rim: 20, li_ss: "97Y", pattern: "V105", unit: "TL", origin: "Japan Origin", category: "PCR", subBrand: "ADVAN", price: 38500, rating: 4.9, reviews: 89, badge: "Ultra Perf", image: "/images/suv-tire.jpg", stock: "Limited" },
  { id: 24, size: "235/45R17", width: 235, ratio: 45, rim: 17, li_ss: "94Y", pattern: "V551", unit: "TL", origin: "Japan Origin", category: "PCR", subBrand: "ADVAN Sport", price: 22500, rating: 4.8, reviews: 167, image: "/images/suv-tire.jpg", stock: "In Stock" },
  // ── Delivery Star LTR ──
  { id: 25, size: "165R13C-8", width: 165, ratio: 80, rim: 13, li_ss: "94/92P", pattern: "RY818", unit: "BL TL", origin: "Japan Origin", category: "LTR", subBrand: "Delivery Star", price: 10500, rating: 4.6, reviews: 234, badge: "Commercial", image: "/images/hero-tire.jpg", stock: "In Stock" },
  { id: 26, size: "195R15C-6", width: 195, ratio: 80, rim: 15, li_ss: "103/101R", pattern: "Y356", unit: "BL TL", origin: "Japan Origin", category: "LTR", subBrand: "Delivery Star", price: 12800, rating: 4.7, reviews: 189, image: "/images/hero-tire.jpg", stock: "In Stock" },
  { id: 27, size: "205R16C-8", width: 205, ratio: 80, rim: 16, li_ss: "110N", pattern: "Y828", unit: "BL TL", origin: "Japan Origin", category: "LTR", subBrand: "Delivery Star", price: 14500, rating: 4.8, reviews: 212, image: "/images/suv-tire.jpg", stock: "In Stock" },
  // ── Truck Bus TBR ──
  { id: 28, size: "1000R20-16", width: 1000, ratio: 100, rim: 20, li_ss: "16 K", pattern: "Y785R", unit: "TT", origin: "Japan Origin", category: "TBR", subBrand: "Truck Bus", price: 42500, rating: 4.8, reviews: 167, badge: "Heavy Duty", image: "/images/suv-tire.jpg", stock: "On Order" },
  { id: 29, size: "1100R20-16", width: 1100, ratio: 100, rim: 20, li_ss: "150/146 L", pattern: "RY237", unit: "TT", origin: "Japan Origin", category: "TBR", subBrand: "Truck Bus", price: 46500, rating: 4.9, reviews: 145, image: "/images/suv-tire.jpg", stock: "On Order" },
  // ── GEOLANDAR A/T LVR ──
  { id: 30, size: "215/70R16", width: 215, ratio: 70, rim: 16, li_ss: "100S", pattern: "G033V", unit: "RBL TL", origin: "Japan Origin", category: "LVR", subBrand: "GEOLANDAR A/T", price: 18500, rating: 4.8, reviews: 234, badge: "Popular", image: "/images/suv-tire.jpg", stock: "In Stock" },
  { id: 31, size: "265/70R16", width: 265, ratio: 70, rim: 16, li_ss: "112T", pattern: "G012", unit: "RBL TL", origin: "Japan Origin", category: "LVR", subBrand: "GEOLANDAR A/T", price: 22500, rating: 4.9, reviews: 312, badge: "Best Seller", image: "/images/suv-tire.jpg", stock: "In Stock" },
  { id: 32, size: "265/65R17", width: 265, ratio: 65, rim: 17, li_ss: "B2H", pattern: "G902", unit: "RBL TL", origin: "Japan Origin", category: "LVR", subBrand: "GEOLANDAR A/T", price: 24200, rating: 4.8, reviews: 289, image: "/images/suv-tire.jpg", stock: "In Stock" },
  // ── PARADA Spec-X LVR ──
  { id: 33, size: "265/40R22", width: 265, ratio: 40, rim: 22, li_ss: "106V", pattern: "PA02", unit: "RPB TL", origin: "Japan Origin", category: "LVR", subBrand: "PARADA Spec-X", price: 38500, rating: 4.8, reviews: 89, badge: "Luxury", image: "/images/suv-tire.jpg", stock: "On Order" },
  { id: 34, size: "285/35R22", width: 285, ratio: 35, rim: 22, li_ss: "110V", pattern: "PA02", unit: "RPB TL", origin: "Japan Origin", category: "LVR", subBrand: "PARADA Spec-X", price: 42500, rating: 4.9, reviews: 67, badge: "Premium", image: "/images/suv-tire.jpg", stock: "On Order" },

  // ── PHILIPPINES ORIGIN ──
  { id: 35, size: "175/70R13", width: 175, ratio: 70, rim: 13, li_ss: "82H", pattern: "ES32", unit: "TL", origin: "Philippines Origin", category: "PCR", subBrand: "A.DRIVE", price: 9800, rating: 4.5, reviews: 345, badge: "Budget", image: "/images/hero-tire.jpg", stock: "In Stock" },
  { id: 36, size: "175/65R14", width: 175, ratio: 65, rim: 14, li_ss: "82H", pattern: "ES32", unit: "TL", origin: "Philippines Origin", category: "PCR", subBrand: "A.DRIVE", price: 10500, rating: 4.5, reviews: 289, image: "/images/hero-tire.jpg", stock: "In Stock" },
  { id: 37, size: "185/70R14", width: 185, ratio: 70, rim: 14, li_ss: "88H", pattern: "ES32", unit: "TL", origin: "Philippines Origin", category: "PCR", subBrand: "A.DRIVE", price: 11200, rating: 4.7, reviews: 356, badge: "Popular", image: "/images/hero-tire.jpg", stock: "In Stock" },
  { id: 38, size: "195/65R15", width: 195, ratio: 65, rim: 15, li_ss: "91H", pattern: "ES32", unit: "TL", origin: "Philippines Origin", category: "PCR", subBrand: "A.DRIVE", price: 13800, rating: 4.8, reviews: 345, badge: "Best Seller", image: "/images/hero-tire.jpg", stock: "In Stock" },

  // ── THAILAND ORIGIN ──
  { id: 39, size: "265/70R15", width: 265, ratio: 70, rim: 15, li_ss: "112H", pattern: "G015", unit: "TL", origin: "Thailand Origin", category: "LVR", subBrand: "GEOLANDAR A/T", price: 19500, rating: 4.8, reviews: 234, badge: "Popular", image: "/images/suv-tire.jpg", stock: "Limited" },
  { id: 40, size: "265/70R16", width: 265, ratio: 70, rim: 16, li_ss: "112H", pattern: "G015", unit: "TL", origin: "Thailand Origin", category: "LVR", subBrand: "GEOLANDAR A/T", price: 22500, rating: 4.9, reviews: 289, badge: "Best Seller", image: "/images/suv-tire.jpg", stock: "In Stock" },
  { id: 41, size: "265/65R17", width: 265, ratio: 65, rim: 17, li_ss: "112H", pattern: "G015", unit: "TL", origin: "Thailand Origin", category: "LVR", subBrand: "GEOLANDAR A/T", price: 23800, rating: 4.8, reviews: 245, image: "/images/suv-tire.jpg", stock: "In Stock" },
  { id: 42, size: "275/70R16", width: 275, ratio: 70, rim: 16, li_ss: "114H", pattern: "G015", unit: "TL", origin: "Thailand Origin", category: "LVR", subBrand: "GEOLANDAR A/T", price: 23500, rating: 4.9, reviews: 167, image: "/images/suv-tire.jpg", stock: "In Stock" },
  { id: 43, size: "275/65R17", width: 275, ratio: 65, rim: 17, li_ss: "112H", pattern: "G015", unit: "TL", origin: "Thailand Origin", category: "LVR", subBrand: "GEOLANDAR A/T", price: 25800, rating: 4.8, reviews: 178, image: "/images/suv-tire.jpg", stock: "Limited" },
  { id: 44, size: "215/70R16", width: 215, ratio: 70, rim: 16, li_ss: "100H", pattern: "G055/G058", unit: "TL", origin: "Thailand Origin", category: "LVR", subBrand: "GEOLANDAR A/T", price: 17200, rating: 4.8, reviews: 212, badge: "Versatile", image: "/images/suv-tire.jpg", stock: "In Stock" },
];

// ═══════════════════════════════════════════════════════
// FILTER CONSTANTS
// ═══════════════════════════════════════════════════════
const originsAll = ["Japan Origin", "Philippines Origin", "Thailand Origin"];
const tyreSubBrands = ["BLUE EARTH", "ADVAN", "ADVAN Sport", "AVS DB", "GEOLANDAR A/T", "GEOLANDAR H/T", "PARADA Spec-X", "Delivery Star", "Truck Bus", "A.DRIVE"];
// tyreCategories used implicitly in product data

// ═══════════════════════════════════════════════════════
// COMPONENT
// ═══════════════════════════════════════════════════════
export default function Products() {
  const { addItem } = useCart();
  const [activeCategory, setActiveCategory] = useState("tyres");
  const [tyreView, setTyreView] = useState<"yokohama" | "partners">("yokohama");
  const [selOrigin, setSelOrigin] = useState<string | null>(null);
  const [selRim, setSelRim] = useState<number | null>(null);
  const [selSubBrand, setSelSubBrand] = useState<string | null>(null);
  const [selPartnerBrand, setSelPartnerBrand] = useState<string | null>(null);
  const [, setHoveredId] = useState<number | null>(null);
  const [addedIds, setAddedIds] = useState<Set<number>>(new Set());
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const clearFilters = () => { setSelOrigin(null); setSelRim(null); setSelSubBrand(null); setSelPartnerBrand(null); };
  const hasFilter = selOrigin || selRim || selSubBrand || selPartnerBrand;

  // ── FILTER YOKOHAMA TYRES ──
  let filteredYoko = tyreProducts;
  if (selOrigin) filteredYoko = filteredYoko.filter((t) => t.origin === selOrigin);
  if (selRim) filteredYoko = filteredYoko.filter((t) => t.rim === selRim);
  if (selSubBrand) filteredYoko = filteredYoko.filter((t) => t.subBrand === selSubBrand);

  // ── FILTER PARTNER TYRES ──
  let filteredPartners = partnerTyres;
  if (selPartnerBrand) filteredPartners = filteredPartners.filter((t) => t.brand === selPartnerBrand);
  if (selRim) filteredPartners = filteredPartners.filter((t) => t.rim === selRim);

  // ── FILTER AUTO PARTS ──
  let filteredParts = partsProducts.filter((p) => p.category === activeCategory);

  const availableRimsYoko = [...new Set(tyreProducts.map((t) => t.rim))].sort((a, b) => a - b);
  const availableRimsPartner = [...new Set(partnerTyres.map((t) => t.rim))].sort((a, b) => a - b);

  const isTyreCat = activeCategory === "tyres";

  return (
    <section id="products" className="relative bg-auto-carbon py-20 lg:py-28">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-auto-red/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-auto-red/20 to-transparent" />
      </div>

      <div className="relative max-w-7xl mx-auto px-3 sm:px-4 lg:px-6">
        {/* ── HEADER ─────────────────────────── */}
        <div className="text-center mb-8 lg:mb-12">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-auto-red/20 bg-auto-red/5 text-auto-red text-[10px] font-semibold tracking-widest uppercase mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-auto-red animate-pulse" />
            {isTyreCat ? "BT Limited Official Catalog" : "Genuine Auto Parts"}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-orbitron text-white mb-3">
            {isTyreCat ? (
              <>{tyreView === "yokohama" ? "Yokohama" : "Partner"} <span className="text-gradient">Tyre Collection</span></>
            ) : (
              <>Premium <span className="text-gradient">{mainCategories.find(c => c.id === activeCategory)?.label}</span></>
            )}
          </h2>
          <p className="text-auto-silver/50 max-w-xl mx-auto text-xs sm:text-sm">
            {isTyreCat
              ? `${tyreView === "yokohama" ? "Japan • Philippines • Thailand Origin — PCR, LTR, TBR & LVR" : "Michelin • Pirelli • Continental • Bridgestone & more global brands"}`
              : "Genuine OEM-quality parts with warranty — delivered nationwide"}
          </p>
        </div>

        {/* ── MAIN CATEGORIES ────────────────── */}
        <div className="flex flex-wrap gap-1.5 justify-center mb-6">
          {mainCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => { setActiveCategory(cat.id); clearFilters(); setTyreView("yokohama"); }}
              className={`px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 flex items-center gap-1.5 ${
                activeCategory === cat.id
                  ? "bg-auto-red text-white shadow-lg shadow-auto-red/25"
                  : "bg-white/5 text-auto-silver/50 hover:text-white hover:bg-white/10 border border-white/5"
              }`}
            >
              <span className="w-5 h-5"><cat.icon /></span>
              <span className="hidden sm:inline">{cat.label}</span>
            </button>
          ))}
        </div>

        {/* ═══════════ TYRE FILTER SYSTEM ═══════════ */}
        {isTyreCat && (
          <div className="mb-6">
            {/* Yokohama / Partner Toggle */}
            <div className="flex justify-center gap-2 mb-5">
              <button
                onClick={() => { setTyreView("yokohama"); setSelPartnerBrand(null); }}
                className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 border flex items-center gap-2 ${
                  tyreView === "yokohama"
                    ? "bg-auto-red text-white border-auto-red shadow-lg shadow-auto-red/25 scale-105"
                    : "bg-white/3 text-auto-silver/40 border-white/5 hover:text-white"
                }`}
              >
                <span>🇯🇵</span> Yokohama Collection
              </button>
              <button
                onClick={() => { setTyreView("partners"); setSelOrigin(null); setSelSubBrand(null); }}
                className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 border flex items-center gap-2 ${
                  tyreView === "partners"
                    ? "bg-auto-red text-white border-auto-red shadow-lg shadow-auto-red/25 scale-105"
                    : "bg-white/3 text-auto-silver/40 border-white/5 hover:text-white"
                }`}
              >
                <span>🌍</span> Partner Brands
              </button>
            </div>

            {/* ── YOKOHAMA FILTERS ── */}
            {tyreView === "yokohama" && (
              <div className="space-y-4">
                {/* Origin Filter */}
                <div className="flex flex-wrap gap-1.5 justify-center">
                  <button onClick={() => setSelOrigin(null)} className={`px-3 py-1.5 rounded-full text-[10px] sm:text-xs font-semibold transition-all border ${!selOrigin ? "bg-auto-gold/10 text-auto-gold border-auto-gold/30" : "bg-white/3 text-auto-silver/40 border-white/5 hover:text-white"}`}>All Origins</button>
                  {originsAll.map((o) => (
                    <button key={o} onClick={() => setSelOrigin(selOrigin === o ? null : o)}
                      className={`px-3 py-1.5 rounded-full text-[10px] sm:text-xs font-semibold transition-all border ${selOrigin === o ? "bg-auto-red text-white border-auto-red scale-105" : "bg-white/3 text-auto-silver/40 border-white/5 hover:text-white"}`}>
                      {o === "Japan Origin" ? "🇯🇵" : o === "Philippines Origin" ? "🇵🇭" : "🇹🇭"} {o}
                    </button>
                  ))}
                </div>
                {/* Sub-Brand */}
                <div className="flex flex-wrap gap-1 justify-center">
                  {tyreSubBrands.map((s) => (
                    <button key={s} onClick={() => setSelSubBrand(selSubBrand === s ? null : s)}
                      className={`px-2.5 py-1 rounded-full text-[9px] font-semibold transition-all border ${selSubBrand === s ? "bg-auto-red/10 text-auto-red border-auto-red/30" : "bg-white/3 text-auto-silver/40 border-white/5 hover:text-white"}`}>
                      {s}
                    </button>
                  ))}
                </div>
                {/* Rim Size */}
                <div className="flex flex-wrap gap-1.5 justify-center">
                  {availableRimsYoko.map((r) => (
                    <button key={r} onClick={() => setSelRim(selRim === r ? null : r)}
                      className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl text-xs sm:text-sm font-bold font-orbitron transition-all border flex items-center justify-center ${selRim === r ? "bg-auto-red text-white border-auto-red scale-110" : "bg-white/3 text-auto-silver/40 border-white/5 hover:text-white"}`}>
                      {r}<span className="text-[8px] ml-0.5">"</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* ── PARTNER BRAND FILTERS ── */}
            {tyreView === "partners" && (
              <div className="space-y-4">
                <div className="flex flex-wrap gap-1.5 justify-center">
                  <button onClick={() => setSelPartnerBrand(null)} className={`px-3 py-1.5 rounded-full text-[10px] sm:text-xs font-semibold transition-all border ${!selPartnerBrand ? "bg-auto-gold/10 text-auto-gold border-auto-gold/30" : "bg-white/3 text-auto-silver/40 border-white/5 hover:text-white"}`}>All Brands</button>
                  {partnerBrands.map((b) => (
                    <button key={b.name} onClick={() => setSelPartnerBrand(selPartnerBrand === b.name ? null : b.name)}
                      className={`px-3 py-1.5 rounded-full text-[10px] sm:text-xs font-semibold transition-all border flex items-center gap-1 ${selPartnerBrand === b.name ? "bg-auto-red text-white border-auto-red scale-105" : "bg-white/3 text-auto-silver/40 border-white/5 hover:text-white"}`}>
                      {b.icon} {b.name}
                    </button>
                  ))}
                </div>
                <div className="flex flex-wrap gap-1.5 justify-center">
                  {availableRimsPartner.map((r) => (
                    <button key={r} onClick={() => setSelRim(selRim === r ? null : r)}
                      className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl text-xs sm:text-sm font-bold font-orbitron transition-all border flex items-center justify-center ${selRim === r ? "bg-auto-red text-white border-auto-red scale-110" : "bg-white/3 text-auto-silver/40 border-white/5 hover:text-white"}`}>
                      {r}<span className="text-[8px] ml-0.5">"</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {hasFilter && (
              <div className="text-center mt-4">
                <button onClick={clearFilters} className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-auto-red/10 border border-auto-red/20 text-auto-red text-xs rounded-full hover:bg-auto-red/20 transition-all">✕ Clear Filters</button>
              </div>
            )}
          </div>
        )}

        {/* ── RESULTS BAR ──────────────────────── */}
        <div className="flex items-center justify-between mb-5">
          <p className="text-auto-silver/30 text-xs">
            <span className="text-white font-bold">
              {isTyreCat ? (tyreView === "yokohama" ? filteredYoko.length : filteredPartners.length) : filteredParts.length}
            </span> products found
          </p>
          <div className="flex items-center gap-2">
            <button onClick={() => setViewMode("grid")} className={`w-7 h-7 rounded-md flex items-center justify-center transition-all ${viewMode === "grid" ? "bg-auto-red/20 text-auto-red" : "text-auto-silver/30 hover:text-white"}`}>
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 16 16"><rect x="1" y="1" width="6" height="6" rx="1"/><rect x="9" y="1" width="6" height="6" rx="1"/><rect x="1" y="9" width="6" height="6" rx="1"/><rect x="9" y="9" width="6" height="6" rx="1"/></svg>
            </button>
            <button onClick={() => setViewMode("list")} className={`w-7 h-7 rounded-md flex items-center justify-center transition-all ${viewMode === "list" ? "bg-auto-red/20 text-auto-red" : "text-auto-silver/30 hover:text-white"}`}>
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 16 16"><rect x="1" y="2" width="14" height="3" rx="1"/><rect x="1" y="7" width="14" height="3" rx="1"/><rect x="1" y="12" width="14" height="3" rx="1"/></svg>
            </button>
          </div>
        </div>

        {/* ═══════════ PRODUCT RENDERING ═══════════ */}
        {isTyreCat ? (
          <TyreGrid
            tyres={tyreView === "yokohama" ? filteredYoko : []}
            partnerTyres={tyreView === "partners" ? filteredPartners : []}
            viewMode={viewMode} addedIds={addedIds} addItem={addItem}
            setAddedIds={setAddedIds} setHoveredId={setHoveredId}
            isYokohama={tyreView === "yokohama"}
          />
        ) : (
          <PartsGrid
            parts={filteredParts} viewMode={viewMode}
            addedIds={addedIds} addItem={addItem} setAddedIds={setAddedIds}
          />
        )}

        {/* Empty State */}
        {((isTyreCat && tyreView === "yokohama" && filteredYoko.length === 0) ||
          (isTyreCat && tyreView === "partners" && filteredPartners.length === 0) ||
          (!isTyreCat && filteredParts.length === 0)) && (
          <div className="text-center py-20">
            <span className="text-6xl block mb-4">🔍</span>
            <p className="text-white font-bold text-lg mb-1">No products match</p>
            <p className="text-auto-silver/40 text-sm mb-6">Try different filter combinations</p>
            <button onClick={clearFilters} className="px-6 py-2.5 bg-auto-red text-white font-semibold rounded-full hover:shadow-xl hover:shadow-auto-red/25 transition-all">Reset Filters</button>
          </div>
        )}

        {/* CTA */}
        <div className="text-center mt-10">
          <a href="#contact" className="inline-flex items-center gap-2 px-7 py-3 border border-auto-red/30 text-auto-red text-sm font-semibold rounded-full hover:bg-auto-red hover:text-white transition-all duration-300">
            {isTyreCat ? "Bulk Order / Dealer Inquiry" : "Get Custom Quote"}
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
          </a>
        </div>
      </div>
    </section>
  );
}

// ═══════════════════════════════════════════════════════
// TYRE GRID SUB-COMPONENT
// ═══════════════════════════════════════════════════════
function TyreGrid({ tyres, partnerTyres, viewMode, addedIds, addItem, setAddedIds, setHoveredId, isYokohama }: {
  tyres: TyreProduct[]; partnerTyres: PartnerTyre[]; viewMode: "grid" | "list";
  addedIds: Set<number>; addItem: Function; setAddedIds: Function; setHoveredId: Function;
  isYokohama: boolean;
}) {
  const items = isYokohama ? tyres : partnerTyres;

  if (viewMode === "grid") {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-2.5 sm:gap-4">
        {items.map((t, idx) => (
          <div key={t.id + (isYokohama ? "y" : "p")} className="group relative bg-auto-gray/20 backdrop-blur-sm rounded-2xl border border-white/5 overflow-hidden hover:border-auto-red/20 transition-all duration-500 hover:-translate-y-1 card-3d"
            style={{ animationDelay: `${idx * 0.03}s` }} onMouseEnter={() => setHoveredId(t.id)} onMouseLeave={() => setHoveredId(null)}>
            <div className="relative h-36 sm:h-44 bg-gradient-to-br from-auto-dark to-auto-gray overflow-hidden">
              <img src={t.image} alt={t.size} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-auto-dark/90 via-transparent to-transparent" />
              {isYokohama && <span className="absolute top-2 left-2 text-sm z-10">{"origin" in t ? (t.origin === "Japan Origin" ? "🇯🇵" : t.origin === "Philippines Origin" ? "🇵🇭" : "🇹🇭") : "🌍"}</span>}
              {!isYokohama && <span className="absolute top-2 left-2 text-sm z-10">{partnerBrands.find(b => b.name === (t as PartnerTyre).brand)?.icon || "🌍"}</span>}
              <span className={`absolute top-2 right-2 px-2 py-0.5 rounded-full text-[9px] font-semibold z-10 ${t.stock === "In Stock" ? "bg-green-500/20 text-green-400" : t.stock === "Limited" ? "bg-yellow-500/20 text-yellow-400" : "bg-red-500/20 text-red-400"}`}>{t.stock}</span>
              {t.badge && <span className="absolute bottom-2 right-2 px-2 py-0.5 bg-auto-red text-white text-[9px] font-bold rounded-full uppercase z-10">{t.badge}</span>}
              <span className="absolute bottom-2 left-2 px-2 py-0.5 bg-black/50 backdrop-blur-sm text-white/70 text-[9px] rounded-md z-10 font-semibold">
                {isYokohama ? `${(t as TyreProduct).category} • ${(t as TyreProduct).subBrand}` : (t as PartnerTyre).category}
              </span>
            </div>
            <div className="p-3 sm:p-4">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-white font-bold text-xs sm:text-sm">{isYokohama ? "Yokohama" : (t as PartnerTyre).brand}</span>
                <span className="text-auto-red font-orbitron text-[10px] font-bold">{t.pattern}</span>
              </div>
              <div className="text-xl sm:text-2xl font-black font-orbitron text-white mb-1 tracking-tight">{t.size}</div>
              <p className="text-auto-silver/50 text-[10px] mb-3">LI/SS: {t.li_ss}</p>
              <div className="grid grid-cols-3 gap-1 mb-3">
                <div className="bg-white/3 rounded-lg px-2 py-1.5 text-center"><span className="block text-[8px] text-auto-silver/40 uppercase">Width</span><span className="text-white text-xs font-bold">{t.width}<span className="text-[8px] text-auto-silver/40">mm</span></span></div>
                <div className="bg-white/3 rounded-lg px-2 py-1.5 text-center"><span className="block text-[8px] text-auto-silver/40 uppercase">Ratio</span><span className="text-white text-xs font-bold">{t.ratio}<span className="text-[8px] text-auto-silver/40">%</span></span></div>
                <div className="bg-white/3 rounded-lg px-2 py-1.5 text-center"><span className="block text-[8px] text-auto-silver/40 uppercase">Rim</span><span className="text-white text-xs font-bold">{t.rim}<span className="text-[8px] text-auto-silver/40">"</span></span></div>
              </div>
              <div className="flex items-center justify-between">
                <div><span className="text-[9px] text-auto-silver/40">Price</span><div className="text-base sm:text-lg font-bold text-white font-orbitron">৳{t.price.toLocaleString()}</div></div>
                <button onClick={(e) => { e.stopPropagation(); addItem({ id: t.id, name: `${isYokohama ? "Yokohama" : (t as PartnerTyre).brand} ${t.size} ${t.pattern}`, price: t.price, image: t.image }); setAddedIds((prev: Set<number>) => new Set(prev).add(t.id)); setTimeout(() => setAddedIds((prev: Set<number>) => { const n = new Set(prev); n.delete(t.id); return n; }), 1500); }}
                  className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-[10px] sm:text-xs font-bold transition-all ${addedIds.has(t.id) ? "bg-green-500 text-white scale-105" : "bg-auto-red text-white hover:bg-white hover:text-auto-dark"}`}>
                  {addedIds.has(t.id) ? "✓ Added" : "Add"}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  // LIST VIEW
  return (
    <div className="space-y-2.5">
      {items.map((t, idx) => {
        const brandName = isYokohama ? "Yokohama" : (t as PartnerTyre).brand;
        const brandFlag = isYokohama ? ("origin" in t ? (t.origin === "Japan Origin" ? "🇯🇵" : t.origin === "Philippines Origin" ? "🇵🇭" : "🇹🇭") : "🌍") : partnerBrands.find(b => b.name === (t as PartnerTyre).brand)?.icon || "🌍";
        const stockColor = t.stock === "In Stock" ? "bg-green-500/20 text-green-400" : t.stock === "Limited" ? "bg-yellow-500/20 text-yellow-400" : "bg-red-500/20 text-red-400";
        return (
          <div key={t.id + (isYokohama ? "y" : "p")} className="flex items-center gap-2 sm:gap-4 bg-auto-gray/10 border border-white/5 rounded-xl p-2.5 sm:p-3 hover:border-auto-red/20 transition-all duration-300" style={{ animationDelay: `${idx * 0.02}s` }}>
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-lg overflow-hidden flex-shrink-0 border border-white/5"><img src={t.image} alt={t.size} className="w-full h-full object-cover" loading="lazy" /></div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap"><span className="text-xs">{brandFlag}</span><span className="text-white font-bold text-xs sm:text-sm">{brandName}</span><span className="text-auto-red font-orbitron text-[10px] font-bold">{t.pattern}</span>{isYokohama && <span className="text-xs text-auto-silver/40">{(t as TyreProduct).category}</span>}{t.badge && <span className="px-1.5 py-0.5 bg-auto-red/10 text-auto-red text-[9px] rounded-full">{t.badge}</span>}</div>
              <div className="text-lg sm:text-xl font-black font-orbitron text-white my-0.5">{t.size}</div>
              <div className="flex items-center gap-2 text-[10px] text-auto-silver/40"><span>LI/SS: {t.li_ss}</span><span>•</span><span>W:{t.width}mm</span><span>•</span><span>R:{t.ratio}%</span><span>•</span><span>Rim:{t.rim}"</span><span className={`px-1.5 py-0.5 rounded-full text-[9px] font-semibold ${stockColor}`}>{t.stock}</span></div>
            </div>
            <div className="text-right flex-shrink-0"><div className="text-sm sm:text-lg font-bold text-white font-orbitron">৳{t.price.toLocaleString()}</div>
              <button onClick={() => { addItem({ id: t.id, name: `${brandName} ${t.size}`, price: t.price, image: t.image }); setAddedIds((prev: Set<number>) => new Set(prev).add(t.id)); setTimeout(() => setAddedIds((prev: Set<number>) => { const n = new Set(prev); n.delete(t.id); return n; }), 1500); }}
                className={`mt-1 px-3 py-1 rounded-full text-[10px] font-bold transition-all ${addedIds.has(t.id) ? "bg-green-500 text-white" : "bg-auto-red text-white hover:bg-white hover:text-auto-dark"}`}>{addedIds.has(t.id) ? "✓" : "+"}</button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ═══════════════════════════════════════════════════════
// AUTO PARTS GRID
// ═══════════════════════════════════════════════════════
function PartsGrid({ parts, viewMode, addedIds, addItem, setAddedIds }: {
  parts: PartProduct[]; viewMode: "grid" | "list"; addedIds: Set<number>; addItem: Function; setAddedIds: Function;
}) {
  if (parts.length === 0) return null;

  if (viewMode === "grid") {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-2.5 sm:gap-4">
        {parts.map((p, idx) => (
          <div key={p.id} className="group relative bg-auto-gray/20 backdrop-blur-sm rounded-2xl border border-white/5 overflow-hidden hover:border-auto-red/20 transition-all duration-500 hover:-translate-y-1 card-3d" style={{ animationDelay: `${idx * 0.03}s` }}>
            <div className="relative h-36 sm:h-44 bg-gradient-to-br from-auto-dark to-auto-gray overflow-hidden">
              <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-auto-dark/90 via-transparent to-transparent" />
              {p.badge && <span className="absolute top-2 left-2 px-2 py-0.5 bg-auto-red text-white text-[9px] font-bold rounded-full uppercase z-10">{p.badge}</span>}
              <span className="absolute bottom-2 left-2 px-2 py-0.5 bg-black/50 backdrop-blur-sm text-white/70 text-[9px] rounded-md z-10 font-semibold">{p.subCategory}</span>
            </div>
            <div className="p-3 sm:p-4">
              <h3 className="text-white font-bold text-xs sm:text-sm mb-1 group-hover:text-auto-red transition-colors line-clamp-1">{p.name}</h3>
              <p className="text-auto-silver/40 text-[10px] mb-3 line-clamp-1">{p.sub}</p>
              <div className="flex flex-wrap gap-1 mb-3">
                {p.specs.map((s) => <span key={s} className="px-2 py-0.5 bg-white/3 text-auto-silver/50 text-[9px] rounded-md">{s}</span>)}
              </div>
              <div className="flex items-center justify-between">
                <div><span className="text-[9px] text-auto-silver/40">Price</span><div className="text-base sm:text-lg font-bold text-white font-orbitron">৳{p.price.toLocaleString()}</div></div>
                <button onClick={(e) => { e.stopPropagation(); addItem({ id: p.id, name: p.name, price: p.price, image: p.image }); setAddedIds((prev: Set<number>) => new Set(prev).add(p.id)); setTimeout(() => setAddedIds((prev: Set<number>) => { const n = new Set(prev); n.delete(p.id); return n; }), 1500); }}
                  className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-[10px] sm:text-xs font-bold transition-all ${addedIds.has(p.id) ? "bg-green-500 text-white scale-105" : "bg-auto-red text-white hover:bg-white hover:text-auto-dark"}`}>
                  {addedIds.has(p.id) ? "✓ Added" : "Add"}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  // LIST
  return (
    <div className="space-y-2.5">
      {parts.map((p, idx) => (
        <div key={p.id} className="flex items-center gap-2 sm:gap-4 bg-auto-gray/10 border border-white/5 rounded-xl p-2.5 sm:p-3 hover:border-auto-red/20 transition-all duration-300" style={{ animationDelay: `${idx * 0.02}s` }}>
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-lg overflow-hidden flex-shrink-0 border border-white/5"><img src={p.image} alt={p.name} className="w-full h-full object-cover" loading="lazy" /></div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap"><span className="text-white font-bold text-xs sm:text-sm">{p.name}</span><span className="text-auto-silver/40 text-[10px]">{p.subCategory}</span>{p.badge && <span className="px-1.5 py-0.5 bg-auto-red/10 text-auto-red text-[9px] rounded-full">{p.badge}</span>}</div>
            <p className="text-auto-silver/40 text-[10px]">{p.sub}</p>
            <div className="flex flex-wrap gap-1 mt-1">{p.specs.map(s => <span key={s} className="px-1.5 py-0.5 bg-white/3 text-auto-silver/40 text-[9px] rounded">{s}</span>)}</div>
          </div>
          <div className="text-right flex-shrink-0"><div className="text-sm sm:text-lg font-bold text-white font-orbitron">৳{p.price.toLocaleString()}</div>
            <button onClick={() => { addItem({ id: p.id, name: p.name, price: p.price, image: p.image }); setAddedIds((prev: Set<number>) => new Set(prev).add(p.id)); setTimeout(() => setAddedIds((prev: Set<number>) => { const n = new Set(prev); n.delete(p.id); return n; }), 1500); }}
              className={`mt-1 px-3 py-1 rounded-full text-[10px] font-bold transition-all ${addedIds.has(p.id) ? "bg-green-500 text-white" : "bg-auto-red text-white hover:bg-white hover:text-auto-dark"}`}>{addedIds.has(p.id) ? "✓" : "+"}</button>
          </div>
        </div>
      ))}
    </div>
  );
}
