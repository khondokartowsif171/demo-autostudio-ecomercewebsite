import { useState, useMemo } from "react";
import { useCart } from "../context/CartContext";

// ─── ALL TYRE DATA COMBINED ────────────────────────
interface SearchTyre {
  id: number;
  size: string;
  width: number;
  ratio: number;
  rim: number;
  li_ss: string;
  pattern: string;
  brand: string;
  origin: string;
  category: string;
  subBrand: string;
  price: number;
  rating: number;
  reviews: number;
  badge?: string;
  image: string;
  stock: string;
}

// Collect all tyres from both Yokohama and partner brands
const allTyres: SearchTyre[] = [
  // Yokohama Japan Origin – BLUE EARTH PCR
  { id: 1, size: "185/70R14", width: 185, ratio: 70, rim: 14, li_ss: "88H", pattern: "AE50", brand: "Yokohama", origin: "Japan", category: "Car", subBrand: "BLUE EARTH", price: 12500, rating: 4.8, reviews: 156, image: "/images/hero-tire.jpg", stock: "In Stock" },
  { id: 2, size: "185/55R15", width: 185, ratio: 55, rim: 15, li_ss: "82V", pattern: "AE51", brand: "Yokohama", origin: "Japan", category: "Car", subBrand: "BLUE EARTH", price: 13800, rating: 4.7, reviews: 132, badge: "Popular", image: "/images/hero-tire.jpg", stock: "In Stock" },
  { id: 3, size: "185/65R15", width: 185, ratio: 65, rim: 15, li_ss: "88H", pattern: "ES32", brand: "Yokohama", origin: "Japan", category: "Car", subBrand: "BLUE EARTH", price: 14200, rating: 4.9, reviews: 210, badge: "Best Seller", image: "/images/hero-tire.jpg", stock: "In Stock" },
  { id: 4, size: "195/60R15", width: 195, ratio: 60, rim: 15, li_ss: "88V", pattern: "AE50/AE51", brand: "Yokohama", origin: "Japan", category: "Car", subBrand: "BLUE EARTH", price: 14800, rating: 4.8, reviews: 178, image: "/images/hero-tire.jpg", stock: "In Stock" },
  { id: 5, size: "175/65R15", width: 175, ratio: 65, rim: 15, li_ss: "84H", pattern: "AE51", brand: "Yokohama", origin: "Japan", category: "Car", subBrand: "BLUE EARTH", price: 13200, rating: 4.6, reviews: 98, image: "/images/hero-tire.jpg", stock: "In Stock" },
  { id: 6, size: "195/65R15", width: 195, ratio: 65, rim: 15, li_ss: "91V", pattern: "AE51", brand: "Yokohama", origin: "Japan", category: "Car", subBrand: "BLUE EARTH", price: 15200, rating: 4.8, reviews: 187, image: "/images/hero-tire.jpg", stock: "In Stock" },
  { id: 7, size: "205/65R15", width: 205, ratio: 65, rim: 15, li_ss: "94V", pattern: "AE51", brand: "Yokohama", origin: "Japan", category: "SUV", subBrand: "BLUE EARTH", price: 16200, rating: 4.7, reviews: 145, image: "/images/suv-tire.jpg", stock: "In Stock" },
  { id: 8, size: "185/55R16", width: 185, ratio: 55, rim: 16, li_ss: "83V", pattern: "AE51", brand: "Yokohama", origin: "Japan", category: "Car", subBrand: "BLUE EARTH", price: 15800, rating: 4.7, reviews: 112, image: "/images/hero-tire.jpg", stock: "Limited" },
  { id: 9, size: "195/55R16", width: 195, ratio: 55, rim: 16, li_ss: "87V", pattern: "ES32", brand: "Yokohama", origin: "Japan", category: "Car", subBrand: "BLUE EARTH", price: 16500, rating: 4.8, reviews: 167, image: "/images/hero-tire.jpg", stock: "In Stock" },
  { id: 10, size: "205/55R16", width: 205, ratio: 55, rim: 16, li_ss: "94V", pattern: "AE51/ES32", brand: "Yokohama", origin: "Japan", category: "Car", subBrand: "BLUE EARTH", price: 17200, rating: 4.9, reviews: 234, badge: "Premium", image: "/images/hero-tire.jpg", stock: "In Stock" },
  { id: 11, size: "205/60R16", width: 205, ratio: 60, rim: 16, li_ss: "92V", pattern: "AE51", brand: "Yokohama", origin: "Japan", category: "Car", subBrand: "BLUE EARTH", price: 16800, rating: 4.7, reviews: 156, image: "/images/hero-tire.jpg", stock: "In Stock" },
  { id: 12, size: "215/55R16", width: 215, ratio: 55, rim: 16, li_ss: "97W", pattern: "ES32", brand: "Yokohama", origin: "Japan", category: "SUV", subBrand: "BLUE EARTH", price: 17800, rating: 4.8, reviews: 189, image: "/images/suv-tire.jpg", stock: "In Stock" },
  { id: 13, size: "215/60R16", width: 215, ratio: 60, rim: 16, li_ss: "99V", pattern: "AE51", brand: "Yokohama", origin: "Japan", category: "SUV", subBrand: "BLUE EARTH", price: 17500, rating: 4.7, reviews: 143, image: "/images/suv-tire.jpg", stock: "Limited" },
  { id: 14, size: "225/60R16", width: 225, ratio: 60, rim: 16, li_ss: "98W", pattern: "AE50/AE51", brand: "Yokohama", origin: "Japan", category: "SUV", subBrand: "BLUE EARTH", price: 18200, rating: 4.9, reviews: 201, image: "/images/suv-tire.jpg", stock: "In Stock" },
  { id: 15, size: "225/55R16", width: 225, ratio: 55, rim: 16, li_ss: "99W", pattern: "AE51", brand: "Yokohama", origin: "Japan", category: "SUV", subBrand: "BLUE EARTH", price: 18500, rating: 4.8, reviews: 178, image: "/images/suv-tire.jpg", stock: "In Stock" },
  { id: 16, size: "195/60R16", width: 195, ratio: 60, rim: 16, li_ss: "89H", pattern: "ES32", brand: "Yokohama", origin: "Japan", category: "Car", subBrand: "BLUE EARTH", price: 15500, rating: 4.6, reviews: 89, image: "/images/hero-tire.jpg", stock: "In Stock" },
  { id: 17, size: "215/45R17", width: 215, ratio: 45, rim: 17, li_ss: "91Y", pattern: "ES32", brand: "Yokohama", origin: "Japan", category: "Car", subBrand: "BLUE EARTH", price: 18800, rating: 4.7, reviews: 134, image: "/images/hero-tire.jpg", stock: "In Stock" },
  { id: 18, size: "215/50R17", width: 215, ratio: 50, rim: 17, li_ss: "95W", pattern: "AE51", brand: "Yokohama", origin: "Japan", category: "SUV", subBrand: "BLUE EARTH", price: 19200, rating: 4.8, reviews: 167, image: "/images/suv-tire.jpg", stock: "In Stock" },
  { id: 19, size: "235/45R17", width: 235, ratio: 45, rim: 17, li_ss: "97W", pattern: "AE51", brand: "Yokohama", origin: "Japan", category: "SUV", subBrand: "BLUE EARTH", price: 19800, rating: 4.8, reviews: 145, image: "/images/suv-tire.jpg", stock: "In Stock" },
  { id: 20, size: "245/45R17", width: 245, ratio: 45, rim: 17, li_ss: "97W", pattern: "AE51", brand: "Yokohama", origin: "Japan", category: "SUV", subBrand: "BLUE EARTH", price: 20800, rating: 4.9, reviews: 178, badge: "Premium", image: "/images/suv-tire.jpg", stock: "Limited" },
  { id: 21, size: "215/60R17", width: 215, ratio: 60, rim: 17, li_ss: "89V", pattern: "AE61", brand: "Yokohama", origin: "Japan", category: "SUV", subBrand: "BLUE EARTH", price: 19500, rating: 4.7, reviews: 123, image: "/images/suv-tire.jpg", stock: "In Stock" },
  { id: 22, size: "225/55R17", width: 225, ratio: 55, rim: 17, li_ss: "A1W", pattern: "AE51", brand: "Yokohama", origin: "Japan", category: "SUV", subBrand: "BLUE EARTH", price: 20200, rating: 4.8, reviews: 156, image: "/images/suv-tire.jpg", stock: "In Stock" },
  { id: 23, size: "215/40R18", width: 215, ratio: 40, rim: 18, li_ss: "89W", pattern: "AE51", brand: "Yokohama", origin: "Japan", category: "Car", subBrand: "BLUE EARTH", price: 21500, rating: 4.7, reviews: 98, image: "/images/hero-tire.jpg", stock: "In Stock" },
  { id: 24, size: "225/45R18", width: 225, ratio: 45, rim: 18, li_ss: "91E", pattern: "AE51", brand: "Yokohama", origin: "Japan", category: "SUV", subBrand: "BLUE EARTH", price: 22200, rating: 4.8, reviews: 167, badge: "New", image: "/images/suv-tire.jpg", stock: "In Stock" },
  { id: 25, size: "245/40R18", width: 245, ratio: 40, rim: 18, li_ss: "97W", pattern: "AE50/AE51", brand: "Yokohama", origin: "Japan", category: "SUV", subBrand: "BLUE EARTH", price: 23800, rating: 4.9, reviews: 210, image: "/images/suv-tire.jpg", stock: "In Stock" },
  { id: 26, size: "245/45R18", width: 245, ratio: 45, rim: 18, li_ss: "97W", pattern: "AE51", brand: "Yokohama", origin: "Japan", category: "SUV", subBrand: "BLUE EARTH", price: 23500, rating: 4.8, reviews: 189, image: "/images/suv-tire.jpg", stock: "Limited" },
  { id: 27, size: "245/35R19", width: 245, ratio: 35, rim: 19, li_ss: "93W", pattern: "AE51", brand: "Yokohama", origin: "Japan", category: "SUV", subBrand: "BLUE EARTH", price: 25800, rating: 4.8, reviews: 145, badge: "Premium", image: "/images/suv-tire.jpg", stock: "On Order" },
  { id: 28, size: "245/45R19", width: 245, ratio: 45, rim: 19, li_ss: "98W", pattern: "AE51", brand: "Yokohama", origin: "Japan", category: "SUV", subBrand: "BLUE EARTH", price: 25200, rating: 4.7, reviews: 112, image: "/images/suv-tire.jpg", stock: "On Order" },
  // ADVAN
  { id: 29, size: "275/30ZR20", width: 275, ratio: 30, rim: 20, li_ss: "97Y", pattern: "V105", brand: "Yokohama", origin: "Japan", category: "Performance", subBrand: "ADVAN", price: 38500, rating: 4.9, reviews: 89, badge: "Ultra Perf", image: "/images/suv-tire.jpg", stock: "Limited" },
  { id: 30, size: "235/45R17", width: 235, ratio: 45, rim: 17, li_ss: "94Y", pattern: "V551", brand: "Yokohama", origin: "Japan", category: "SUV", subBrand: "ADVAN Sport", price: 22500, rating: 4.8, reviews: 167, image: "/images/suv-tire.jpg", stock: "In Stock" },
  // LTR
  { id: 31, size: "165R13C-8", width: 165, ratio: 80, rim: 13, li_ss: "94/92P", pattern: "RY818", brand: "Yokohama", origin: "Japan", category: "Commercial", subBrand: "Delivery Star", price: 10500, rating: 4.6, reviews: 234, badge: "Commercial", image: "/images/hero-tire.jpg", stock: "In Stock" },
  { id: 32, size: "195R15C-6", width: 195, ratio: 80, rim: 15, li_ss: "103/101R", pattern: "Y356", brand: "Yokohama", origin: "Japan", category: "Commercial", subBrand: "Delivery Star", price: 12800, rating: 4.7, reviews: 189, image: "/images/hero-tire.jpg", stock: "In Stock" },
  { id: 33, size: "205R16C-8", width: 205, ratio: 80, rim: 16, li_ss: "110N", pattern: "Y828", brand: "Yokohama", origin: "Japan", category: "Commercial", subBrand: "Delivery Star", price: 14500, rating: 4.8, reviews: 212, image: "/images/suv-tire.jpg", stock: "In Stock" },
  // Truck
  { id: 34, size: "1000R20-16", width: 1000, ratio: 100, rim: 20, li_ss: "16 K", pattern: "Y785R", brand: "Yokohama", origin: "Japan", category: "Truck", subBrand: "Truck Bus", price: 42500, rating: 4.8, reviews: 167, badge: "Heavy Duty", image: "/images/suv-tire.jpg", stock: "On Order" },
  // GEOLANDAR
  { id: 35, size: "215/70R16", width: 215, ratio: 70, rim: 16, li_ss: "100S", pattern: "G033V", brand: "Yokohama", origin: "Japan", category: "SUV", subBrand: "GEOLANDAR A/T", price: 18500, rating: 4.8, reviews: 234, badge: "Popular", image: "/images/suv-tire.jpg", stock: "In Stock" },
  { id: 36, size: "265/70R16", width: 265, ratio: 70, rim: 16, li_ss: "112T", pattern: "G012", brand: "Yokohama", origin: "Japan", category: "SUV", subBrand: "GEOLANDAR A/T", price: 22500, rating: 4.9, reviews: 312, badge: "Best Seller", image: "/images/suv-tire.jpg", stock: "In Stock" },
  { id: 37, size: "265/65R17", width: 265, ratio: 65, rim: 17, li_ss: "B2H", pattern: "G902", brand: "Yokohama", origin: "Japan", category: "SUV", subBrand: "GEOLANDAR A/T", price: 24200, rating: 4.8, reviews: 289, image: "/images/suv-tire.jpg", stock: "In Stock" },
  { id: 38, size: "265/40R22", width: 265, ratio: 40, rim: 22, li_ss: "106V", pattern: "PA02", brand: "Yokohama", origin: "Japan", category: "SUV", subBrand: "PARADA Spec-X", price: 38500, rating: 4.8, reviews: 89, badge: "Luxury", image: "/images/suv-tire.jpg", stock: "On Order" },
  // Philippines
  { id: 39, size: "175/70R13", width: 175, ratio: 70, rim: 13, li_ss: "82H", pattern: "ES32", brand: "Yokohama", origin: "Philippines", category: "Car", subBrand: "A.DRIVE", price: 9800, rating: 4.5, reviews: 345, badge: "Budget", image: "/images/hero-tire.jpg", stock: "In Stock" },
  { id: 40, size: "175/65R14", width: 175, ratio: 65, rim: 14, li_ss: "82H", pattern: "ES32", brand: "Yokohama", origin: "Philippines", category: "Car", subBrand: "A.DRIVE", price: 10500, rating: 4.5, reviews: 289, image: "/images/hero-tire.jpg", stock: "In Stock" },
  { id: 41, size: "185/70R14", width: 185, ratio: 70, rim: 14, li_ss: "88H", pattern: "ES32", brand: "Yokohama", origin: "Philippines", category: "Car", subBrand: "A.DRIVE", price: 11200, rating: 4.7, reviews: 356, badge: "Popular", image: "/images/hero-tire.jpg", stock: "In Stock" },
  { id: 42, size: "195/65R15", width: 195, ratio: 65, rim: 15, li_ss: "91H", pattern: "ES32", brand: "Yokohama", origin: "Philippines", category: "Car", subBrand: "A.DRIVE", price: 13800, rating: 4.8, reviews: 345, badge: "Best Seller", image: "/images/hero-tire.jpg", stock: "In Stock" },
  // Thailand
  { id: 43, size: "265/70R15", width: 265, ratio: 70, rim: 15, li_ss: "112H", pattern: "G015", brand: "Yokohama", origin: "Thailand", category: "SUV", subBrand: "GEOLANDAR A/T", price: 19500, rating: 4.8, reviews: 234, badge: "Popular", image: "/images/suv-tire.jpg", stock: "Limited" },
  { id: 44, size: "265/70R16", width: 265, ratio: 70, rim: 16, li_ss: "112H", pattern: "G015", brand: "Yokohama", origin: "Thailand", category: "SUV", subBrand: "GEOLANDAR A/T", price: 22500, rating: 4.9, reviews: 289, badge: "Best Seller", image: "/images/suv-tire.jpg", stock: "In Stock" },
  { id: 45, size: "265/65R17", width: 265, ratio: 65, rim: 17, li_ss: "112H", pattern: "G015", brand: "Yokohama", origin: "Thailand", category: "SUV", subBrand: "GEOLANDAR A/T", price: 23800, rating: 4.8, reviews: 245, image: "/images/suv-tire.jpg", stock: "In Stock" },
  { id: 46, size: "275/70R16", width: 275, ratio: 70, rim: 16, li_ss: "114H", pattern: "G015", brand: "Yokohama", origin: "Thailand", category: "SUV", subBrand: "GEOLANDAR A/T", price: 23500, rating: 4.9, reviews: 167, image: "/images/suv-tire.jpg", stock: "In Stock" },
  { id: 47, size: "275/65R17", width: 275, ratio: 65, rim: 17, li_ss: "112H", pattern: "G015", brand: "Yokohama", origin: "Thailand", category: "SUV", subBrand: "GEOLANDAR A/T", price: 25800, rating: 4.8, reviews: 178, image: "/images/suv-tire.jpg", stock: "Limited" },
  { id: 48, size: "215/70R16", width: 215, ratio: 70, rim: 16, li_ss: "100H", pattern: "G055/G058", brand: "Yokohama", origin: "Thailand", category: "SUV", subBrand: "GEOLANDAR A/T", price: 17200, rating: 4.8, reviews: 212, badge: "Versatile", image: "/images/suv-tire.jpg", stock: "In Stock" },
  // Partner brands
  { id: 101, size: "205/55R16", width: 205, ratio: 55, rim: 16, li_ss: "91V", pattern: "Primacy 4+", brand: "Michelin", origin: "France", category: "Car", subBrand: "Primacy", price: 22500, rating: 4.9, reviews: 234, badge: "Best Seller", image: "/images/hero-tire.jpg", stock: "In Stock" },
  { id: 102, size: "245/40R18", width: 245, ratio: 40, rim: 18, li_ss: "97Y", pattern: "Pilot Sport 5", brand: "Michelin", origin: "France", category: "Performance", subBrand: "Pilot Sport", price: 25800, rating: 4.9, reviews: 345, badge: "New", image: "/images/suv-tire.jpg", stock: "In Stock" },
  { id: 103, size: "225/45R17", width: 225, ratio: 45, rim: 17, li_ss: "91W", pattern: "Primacy 4+", brand: "Michelin", origin: "France", category: "SUV", subBrand: "Primacy", price: 23500, rating: 4.8, reviews: 189, image: "/images/hero-tire.jpg", stock: "Limited" },
  { id: 104, size: "205/55R16", width: 205, ratio: 55, rim: 16, li_ss: "91V", pattern: "UltraContact", brand: "Continental", origin: "Germany", category: "Car", subBrand: "UltraContact", price: 19500, rating: 4.8, reviews: 189, image: "/images/hero-tire.jpg", stock: "In Stock" },
  { id: 105, size: "255/55R19", width: 255, ratio: 55, rim: 19, li_ss: "107W", pattern: "CrossContact", brand: "Continental", origin: "Germany", category: "SUV", subBrand: "CrossContact", price: 27500, rating: 4.8, reviews: 178, image: "/images/suv-tire.jpg", stock: "In Stock" },
  { id: 106, size: "275/55R20", width: 275, ratio: 55, rim: 20, li_ss: "113V", pattern: "Scorpion ATR", brand: "Pirelli", origin: "Italy", category: "SUV", subBrand: "Scorpion", price: 28500, rating: 4.9, reviews: 312, badge: "Premium", image: "/images/suv-tire.jpg", stock: "In Stock" },
  { id: 107, size: "205/55R16", width: 205, ratio: 55, rim: 16, li_ss: "91V", pattern: "Cinturato P7", brand: "Pirelli", origin: "Italy", category: "Car", subBrand: "Cinturato", price: 19200, rating: 4.7, reviews: 156, badge: "Eco", image: "/images/hero-tire.jpg", stock: "In Stock" },
  { id: 108, size: "215/55R17", width: 215, ratio: 55, rim: 17, li_ss: "94W", pattern: "Turanza T005", brand: "Bridgestone", origin: "Japan", category: "Car", subBrand: "Turanza", price: 20500, rating: 4.8, reviews: 198, image: "/images/hero-tire.jpg", stock: "In Stock" },
  { id: 109, size: "225/45R17", width: 225, ratio: 45, rim: 17, li_ss: "91Y", pattern: "Ventus S1 evo3", brand: "Hankook", origin: "Korea", category: "SUV", subBrand: "Ventus", price: 16800, rating: 4.7, reviews: 178, image: "/images/suv-tire.jpg", stock: "In Stock" },
  { id: 110, size: "265/70R18", width: 265, ratio: 70, rim: 18, li_ss: "116H", pattern: "Wrangler AT", brand: "Goodyear", origin: "USA", category: "SUV", subBrand: "Wrangler", price: 26800, rating: 4.7, reviews: 145, badge: "Popular", image: "/images/suv-tire.jpg", stock: "In Stock" },
  { id: 111, size: "225/45R18", width: 225, ratio: 45, rim: 18, li_ss: "95Y", pattern: "SP Sport LM705", brand: "Dunlop", origin: "UK", category: "Car", subBrand: "SP Sport", price: 18200, rating: 4.6, reviews: 123, image: "/images/hero-tire.jpg", stock: "Limited" },
  { id: 112, size: "245/40R18", width: 245, ratio: 40, rim: 18, li_ss: "97W", pattern: "Azenis FK510", brand: "Falken", origin: "Japan", category: "SUV", subBrand: "Azenis", price: 17500, rating: 4.6, reviews: 112, image: "/images/suv-tire.jpg", stock: "In Stock" },
  { id: 113, size: "205/55R16", width: 205, ratio: 55, rim: 16, li_ss: "91V", pattern: "N'Fera SU1", brand: "Nexen", origin: "Korea", category: "Car", subBrand: "N'Fera", price: 14200, rating: 4.5, reviews: 98, image: "/images/hero-tire.jpg", stock: "In Stock" },
  { id: 114, size: "195/65R15", width: 195, ratio: 65, rim: 15, li_ss: "91H", pattern: "Evolution Tour", brand: "Cooper", origin: "USA", category: "Car", subBrand: "Evolution", price: 15800, rating: 4.5, reviews: 89, image: "/images/hero-tire.jpg", stock: "Limited" },
  { id: 115, size: "285/70R17", width: 285, ratio: 70, rim: 17, li_ss: "121Q", pattern: "All-Terrain T/A", brand: "BFGoodrich", origin: "USA", category: "SUV", subBrand: "All-Terrain", price: 31200, rating: 4.9, reviews: 267, badge: "Extreme", image: "/images/suv-tire.jpg", stock: "In Stock" },
];

// ─── DERIVED LISTS ──────────────────────────────────
const vehicleTypes = ["All Vehicles", "Car", "SUV", "Performance", "Commercial", "Truck"];
const tyreTypes = ["All Types", "Touring", "All-Terrain", "Performance", "Mud-Terrain", "Commercial"];
const allWidths = [...new Set(allTyres.map((t) => t.width))].sort((a, b) => a - b);
const allRatios = [...new Set(allTyres.map((t) => t.ratio))].sort((a, b) => a - b);
const allRims = [...new Set(allTyres.map((t) => t.rim))].sort((a, b) => a - b);

// ─── COMPONENT ──────────────────────────────────────
export default function TyreSearchWidget() {
  const { addItem } = useCart();
  const [vehicleType, setVehicleType] = useState("All Vehicles");
  const [tyreType, setTyreType] = useState("All Types");
  const [width, setWidth] = useState<number | null>(null);
  const [ratio, setRatio] = useState<number | null>(null);
  const [rim, setRim] = useState<number | null>(null);
  const [addedIds, setAddedIds] = useState<Set<number>>(new Set());
  const [showResults, setShowResults] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  // ── FILTER ────────────────────────────────────────
  const filtered = useMemo(() => {
    let f = allTyres;
    if (vehicleType !== "All Vehicles") f = f.filter((t) => t.category === vehicleType);
    if (tyreType !== "All Types") f = f.filter((t) => t.category === tyreType);
    if (width) f = f.filter((t) => t.width === width);
    if (ratio) f = f.filter((t) => t.ratio === ratio);
    if (rim) f = f.filter((t) => t.rim === rim);
    return f;
  }, [vehicleType, tyreType, width, ratio, rim]);

  const hasAnyFilter = vehicleType !== "All Vehicles" || tyreType !== "All Types" || width || ratio || rim;

  const handleQuickSelect = (w: number, r: number, ri: number) => {
    setWidth(w); setRatio(r); setRim(ri); setShowResults(true);
  };

  return (
    <div className="relative z-20 w-full max-w-3xl mx-auto px-3 sm:px-0">
      {/* ── SEARCH CARD ────────────────────────────── */}
      <div className="glass rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 border border-white/8 shadow-2xl shadow-black/40">
        {/* Title */}
        <div className="mb-5">
          <h3 className="text-white font-bold font-orbitron text-lg sm:text-xl lg:text-2xl mb-1">
            Tyre Search <span className="text-gradient">by Dimensions</span>
          </h3>
          <p className="text-auto-silver/50 text-xs sm:text-sm">
            Find the perfect tyres with the help of your tyre dimensions
          </p>
        </div>

        {/* ── MAIN SEARCH ROW ──────────────────────── */}
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 mb-4">
          {/* Width selector */}
          <div className="flex-1">
            <label className="block text-[9px] text-auto-silver/40 uppercase tracking-wider mb-1">
              Width
            </label>
            <select
              value={width ?? ""}
              onChange={(e) => { setWidth(e.target.value ? Number(e.target.value) : null); setShowResults(true); }}
              className="w-full px-3 py-2.5 sm:py-3 bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-auto-red/50 transition-all appearance-none cursor-pointer"
              style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' fill='%23666' viewBox='0 0 16 16'%3E%3Cpath d='M8 11L3 6h10z'/%3E%3C/svg%3E\")", backgroundRepeat: "no-repeat", backgroundPosition: "right 10px center" }}
            >
              <option value="" className="bg-auto-carbon">Width</option>
              {allWidths.map((w) => (
                <option key={w} value={w} className="bg-auto-carbon text-white">{w} mm</option>
              ))}
            </select>
          </div>

          {/* Ratio selector */}
          <div className="flex-1">
            <label className="block text-[9px] text-auto-silver/40 uppercase tracking-wider mb-1">
              Height
            </label>
            <select
              value={ratio ?? ""}
              onChange={(e) => { setRatio(e.target.value ? Number(e.target.value) : null); setShowResults(true); }}
              className="w-full px-3 py-2.5 sm:py-3 bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-auto-red/50 transition-all appearance-none cursor-pointer"
              style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' fill='%23666' viewBox='0 0 16 16'%3E%3Cpath d='M8 11L3 6h10z'/%3E%3C/svg%3E\")", backgroundRepeat: "no-repeat", backgroundPosition: "right 10px center" }}
            >
              <option value="" className="bg-auto-carbon">Height</option>
              {allRatios.map((r) => (
                <option key={r} value={r} className="bg-auto-carbon text-white">{r} %</option>
              ))}
            </select>
          </div>

          {/* Rim selector */}
          <div className="flex-1">
            <label className="block text-[9px] text-auto-silver/40 uppercase tracking-wider mb-1">
              Diameter
            </label>
            <select
              value={rim ?? ""}
              onChange={(e) => { setRim(e.target.value ? Number(e.target.value) : null); setShowResults(true); }}
              className="w-full px-3 py-2.5 sm:py-3 bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-auto-red/50 transition-all appearance-none cursor-pointer"
              style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' fill='%23666' viewBox='0 0 16 16'%3E%3Cpath d='M8 11L3 6h10z'/%3E%3C/svg%3E\")", backgroundRepeat: "no-repeat", backgroundPosition: "right 10px center" }}
            >
              <option value="" className="bg-auto-carbon">Diameter</option>
              {allRims.map((r) => (
                <option key={r} value={r} className="bg-auto-carbon text-white">R{r}"</option>
              ))}
            </select>
          </div>
        </div>

        {/* Size preview + Search button */}
        <div className="flex items-center gap-3 mb-4">
          <div className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-center">
            <span className="text-white font-bold font-orbitron text-lg sm:text-xl tracking-wider">
              {width ? width : "---"}/{ratio ? ratio : "---"} R{rim ? rim : "--"}
            </span>
          </div>
          <button
            onClick={() => setShowResults(true)}
            className="px-6 sm:px-8 py-3 bg-auto-red text-white font-bold rounded-xl hover:bg-auto-red-dark transition-all duration-300 hover:shadow-xl hover:shadow-auto-red/25 flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
            <span className="font-semibold text-sm">Search</span>
          </button>
        </div>

        {/* Result count */}
        <div className="flex items-center justify-between">
          <p className="text-auto-silver/40 text-xs">
            {hasAnyFilter ? (
              <>
                <span className="text-white font-bold">{filtered.length}</span> result{filtered.length !== 1 ? "s" : ""} found
              </>
            ) : (
              "Select dimensions to search"
            )}
          </p>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="text-auto-silver/40 hover:text-white text-xs transition-colors flex items-center gap-1"
          >
            {showFilters ? "Less options ▲" : "More options ▼"}
          </button>
        </div>

        {/* ── MORE OPTIONS ──────────────────────────── */}
        {showFilters && (
          <div className="mt-4 pt-4 border-t border-white/5 grid grid-cols-2 gap-3 animate-scale-in">
            <div>
              <label className="block text-[9px] text-auto-silver/40 uppercase tracking-wider mb-1">Vehicle type</label>
              <select value={vehicleType} onChange={(e) => setVehicleType(e.target.value)}
                className="w-full px-3 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-auto-red/50 transition-all appearance-none cursor-pointer">
                {vehicleTypes.map((v) => <option key={v} value={v} className="bg-auto-carbon text-white">{v}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-[9px] text-auto-silver/40 uppercase tracking-wider mb-1">Tyre type</label>
              <select value={tyreType} onChange={(e) => setTyreType(e.target.value)}
                className="w-full px-3 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-auto-red/50 transition-all appearance-none cursor-pointer">
                {tyreTypes.map((t) => <option key={t} value={t} className="bg-auto-carbon text-white">{t}</option>)}
              </select>
            </div>

            {/* Quick size chips */}
            <div className="col-span-2">
              <p className="text-[9px] text-auto-silver/40 uppercase tracking-wider mb-2">Popular sizes</p>
              <div className="flex flex-wrap gap-1.5">
                {[
                  { w: 205, r: 55, ri: 16 },
                  { w: 195, r: 65, ri: 15 },
                  { w: 225, r: 45, ri: 17 },
                  { w: 265, r: 65, ri: 17 },
                  { w: 245, r: 40, ri: 18 },
                ].map((s, i) => (
                  <button
                    key={i}
                    onClick={() => handleQuickSelect(s.w, s.r, s.ri)}
                    className={`px-3 py-1.5 rounded-full text-[10px] sm:text-xs font-semibold transition-all duration-300 border ${
                      width === s.w && ratio === s.r && rim === s.ri
                        ? "bg-auto-red text-white border-auto-red scale-105 shadow-lg shadow-auto-red/20"
                        : "bg-white/3 text-auto-silver/50 border-white/5 hover:border-auto-red/30 hover:text-white"
                    }`}
                  >
                    {s.w}/{s.r}R{s.ri}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Clear */}
        {hasAnyFilter && (
          <div className="mt-3 text-center">
            <button
              onClick={() => { setVehicleType("All Vehicles"); setTyreType("All Types"); setWidth(null); setRatio(null); setRim(null); setShowResults(false); }}
              className="text-auto-silver/30 hover:text-auto-red text-[10px] transition-colors"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>

      {/* ═══════ RESULTS PANEL ═══════ */}
      {showResults && hasAnyFilter && (
        <div className="mt-4 glass rounded-2xl border border-white/8 p-4 max-h-[420px] overflow-y-auto animate-scale-in">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-white font-bold text-sm">
              {filtered.length} tyre{filtered.length !== 1 ? "s" : ""} match{filtered.length === 1 ? "es" : ""}
            </h4>
            <button onClick={() => setShowResults(false)} className="text-auto-silver/30 hover:text-white text-xs">✕ Close</button>
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-8">
              <span className="text-4xl block mb-3">🔍</span>
              <p className="text-white font-semibold text-sm">No tyres found</p>
              <p className="text-auto-silver/40 text-xs mt-1">Try different dimensions</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {filtered.slice(0, 8).map((t) => (
                <div key={t.id} className="flex items-center gap-3 bg-white/3 rounded-xl p-2.5 border border-white/5 hover:border-auto-red/20 transition-all duration-300">
                  {/* Image */}
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-lg overflow-hidden flex-shrink-0 border border-white/5">
                    <img src={t.image} alt={t.size} className="w-full h-full object-cover" />
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-white font-bold text-xs">{t.brand}</span>
                      <span className="text-auto-red font-orbitron text-[9px] font-bold">{t.pattern}</span>
                      {t.badge && <span className="px-1.5 py-0.5 bg-auto-red/10 text-auto-red text-[8px] rounded-full font-semibold">{t.badge}</span>}
                    </div>
                    <div className="text-base sm:text-lg font-black font-orbitron text-white my-0.5">{t.size}</div>
                    <div className="flex items-center gap-1.5 text-[9px] text-auto-silver/40">
                      <span>{t.li_ss}</span>
                      <span>•</span>
                      <span>{t.category}</span>
                      <span>•</span>
                      <span className={t.stock === "In Stock" ? "text-green-400" : t.stock === "Limited" ? "text-yellow-400" : "text-red-400"}>{t.stock}</span>
                    </div>
                  </div>

                  {/* Price + Add */}
                  <div className="text-right flex-shrink-0">
                    <div className="text-sm font-bold text-white font-orbitron">৳{t.price.toLocaleString()}</div>
                    <button
                      onClick={() => {
                        addItem({ id: t.id, name: `${t.brand} ${t.size} ${t.pattern}`, price: t.price, image: t.image });
                        setAddedIds((prev) => new Set(prev).add(t.id));
                        setTimeout(() => setAddedIds((prev) => { const n = new Set(prev); n.delete(t.id); return n; }), 1500);
                      }}
                      className={`mt-1 px-2.5 py-1 rounded-full text-[10px] font-bold transition-all ${
                        addedIds.has(t.id) ? "bg-green-500 text-white" : "bg-auto-red text-white hover:bg-white hover:text-auto-dark"
                      }`}
                    >
                      {addedIds.has(t.id) ? "✓" : "+"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {filtered.length > 8 && (
            <p className="text-center mt-3 text-auto-silver/30 text-[10px]">
              Showing 8 of {filtered.length} results. Narrow your search for more precision.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
