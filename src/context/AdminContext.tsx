import { createContext, useContext, useState, useCallback, type ReactNode } from "react";

// ─── TYPES ───────────────────────────────────────────
export interface AdminOrder {
  id: string;
  customerName: string;
  phone: string;
  email?: string;
  address: string;
  district: string;
  upazila: string;
  items: { name: string; qty: number; price: number }[];
  subtotal: number;
  delivery: number;
  total: number;
  status: "pending" | "confirmed" | "processing" | "shipped" | "delivered" | "cancelled";
  date: string;
  notes?: string;
}

export interface AdminProduct {
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
  sold: number;
  rating: number;
  image: string;
}

export interface AdminCategory {
  id: string;
  name: string;
  icon: string;
  productCount: number;
}

interface AdminContextType {
  orders: AdminOrder[];
  addOrder: (order: AdminOrder) => void;
  updateOrderStatus: (id: string, status: AdminOrder["status"]) => void;
  deleteOrder: (id: string) => void;
  products: AdminProduct[];
  addProduct: (product: Omit<AdminProduct, "id">) => void;
  updateProduct: (id: number, updates: Partial<AdminProduct>) => void;
  deleteProduct: (id: number) => void;
  categories: AdminCategory[];
  addCategory: (category: Omit<AdminCategory, "id" | "productCount">) => void;
  updateCategory: (id: string, updates: Partial<AdminCategory>) => void;
  deleteCategory: (id: string) => void;
  totalRevenue: number;
  pendingOrders: number;
  confirmedOrders: number;
  deliveredOrders: number;
  dailyRevenue: { date: string; amount: number }[];
  monthlyRevenue: { month: string; amount: number }[];
  topProducts: { name: string; sold: number; revenue: number }[];
  recentOrders: AdminOrder[];
}

const AdminContext = createContext<AdminContextType | null>(null);

// ─── REAL PRODUCT DATA ───────────────────────────────
const defaultProducts: AdminProduct[] = [
  { id: 1, name: "Yokohama 185/65R15 ES32", category: "Tyres", price: 14200, stock: 45, sold: 210, rating: 4.9, image: "/images/hero-tire.jpg" },
  { id: 2, name: "Yokohama 265/65R17 G015", category: "Tyres", price: 24200, stock: 18, sold: 289, rating: 4.8, image: "/images/suv-tire.jpg" },
  { id: 3, name: "Yokohama 185/55R15 AE51", category: "Tyres", price: 13800, stock: 35, sold: 132, rating: 4.7, image: "/images/hero-tire.jpg" },
  { id: 4, name: "Yokohama 205/55R16 AE51/ES32", category: "Tyres", price: 17200, stock: 22, sold: 234, rating: 4.9, image: "/images/hero-tire.jpg" },
  { id: 5, name: "Yokohama 215/45R17 ES32", category: "Tyres", price: 18800, stock: 15, sold: 134, rating: 4.7, image: "/images/hero-tire.jpg" },
  { id: 6, name: "Yokohama 245/40R18 AE50/AE51", category: "Tyres", price: 23800, stock: 10, sold: 210, rating: 4.9, image: "/images/suv-tire.jpg" },
  { id: 7, name: "Michelin Primacy 4+", category: "Tyres", price: 22500, stock: 32, sold: 234, rating: 4.9, image: "/images/hero-tire.jpg" },
  { id: 8, name: "Michelin Pilot Sport 5", category: "Tyres", price: 25800, stock: 20, sold: 345, rating: 4.9, image: "/images/suv-tire.jpg" },
  { id: 9, name: "Pirelli Scorpion ATR", category: "Tyres", price: 28500, stock: 12, sold: 312, rating: 4.9, image: "/images/suv-tire.jpg" },
  { id: 10, name: "Pirelli Cinturato P7", category: "Tyres", price: 19200, stock: 28, sold: 156, rating: 4.7, image: "/images/hero-tire.jpg" },
  { id: 11, name: "Continental CrossContact", category: "Tyres", price: 27500, stock: 14, sold: 178, rating: 4.8, image: "/images/suv-tire.jpg" },
  { id: 12, name: "Bridgestone Turanza T005", category: "Tyres", price: 20500, stock: 25, sold: 198, rating: 4.8, image: "/images/hero-tire.jpg" },
  { id: 13, name: "Goodyear Wrangler AT", category: "Tyres", price: 26800, stock: 16, sold: 145, rating: 4.7, image: "/images/suv-tire.jpg" },
  { id: 14, name: "BFGoodrich All-Terrain T/A", category: "Tyres", price: 31200, stock: 8, sold: 267, rating: 4.9, image: "/images/suv-tire.jpg" },
  { id: 15, name: "Hankook Ventus S1 evo3", category: "Tyres", price: 16800, stock: 40, sold: 178, rating: 4.7, image: "/images/suv-tire.jpg" },
  { id: 16, name: "Brembo Ceramic Brake Pads", category: "Brakes", price: 8500, stock: 67, sold: 412, rating: 4.9, image: "/images/brakes.jpg" },
  { id: 17, name: "Bosch QuietCast Brake Pads", category: "Brakes", price: 6200, stock: 54, sold: 298, rating: 4.8, image: "/images/brakes.jpg" },
  { id: 18, name: "TRW Rear Brake Shoes", category: "Brakes", price: 3400, stock: 42, sold: 167, rating: 4.7, image: "/images/brakes.jpg" },
  { id: 19, name: "ATE DOT 4 Brake Fluid", category: "Brakes", price: 1200, stock: 200, sold: 523, rating: 4.9, image: "/images/brakes.jpg" },
  { id: 20, name: "Philips Ultinon Pro LED", category: "Bulbs", price: 6500, stock: 89, sold: 456, rating: 4.9, image: "/images/bulbs-lights.jpg" },
  { id: 21, name: "Osram Night Breaker LED", category: "Bulbs", price: 5500, stock: 45, sold: 312, rating: 4.8, image: "/images/bulbs-lights.jpg" },
  { id: 22, name: "Philips Xenon HID Kit", category: "Bulbs", price: 8500, stock: 30, sold: 198, rating: 4.7, image: "/images/bulbs-lights.jpg" },
  { id: 23, name: "Osram Night Breaker 200 Halogen", category: "Bulbs", price: 1800, stock: 95, sold: 678, rating: 4.6, image: "/images/bulbs-lights.jpg" },
  { id: 24, name: "NGK Ignition Coil", category: "Electricals", price: 4200, stock: 55, sold: 345, rating: 4.9, image: "/images/ignition-coil.jpg" },
  { id: 25, name: "Bosch Ignition Coil Pack", category: "Electricals", price: 15800, stock: 20, sold: 234, rating: 4.8, image: "/images/ignition-coil.jpg" },
  { id: 26, name: "Denso AC Compressor", category: "Electricals", price: 28500, stock: 8, sold: 167, rating: 4.8, image: "/images/ac-fuel-pump.jpg" },
  { id: 27, name: "Depo Projector Headlight Set", category: "Electricals", price: 18500, stock: 12, sold: 123, rating: 4.6, image: "/images/headlight-set.jpg" },
  { id: 28, name: "NGK Iridium Spark Plugs", category: "Engine", price: 3200, stock: 120, sold: 298, rating: 4.8, image: "/images/engine-parts.jpg" },
  { id: 29, name: "Bosch Engine Oil Filter", category: "Engine", price: 1250, stock: 150, sold: 412, rating: 4.9, image: "/images/engine-parts.jpg" },
  { id: 30, name: "Mann Air Filter Combo", category: "Engine", price: 2100, stock: 80, sold: 189, rating: 4.7, image: "/images/engine-parts.jpg" },
  { id: 31, name: "Exide Mileage 65Ah", category: "Battery", price: 9500, stock: 34, sold: 345, rating: 4.6, image: "/images/battery.jpg" },
  { id: 32, name: "Amaron Pro 80Ah", category: "Battery", price: 12500, stock: 22, sold: 267, rating: 4.7, image: "/images/battery.jpg" },
  { id: 33, name: "Bosch Silver 55Ah", category: "Battery", price: 8500, stock: 28, sold: 198, rating: 4.8, image: "/images/battery.jpg" },
];

const defaultCategories: AdminCategory[] = [
  { id: "tyres", name: "Tyres", icon: "🔴", productCount: 15 },
  { id: "brakes", name: "Brakes", icon: "🛑", productCount: 4 },
  { id: "bulbs", name: "Bulbs & Lights", icon: "💡", productCount: 4 },
  { id: "electricals", name: "Electrical Parts", icon: "⚡", productCount: 4 },
  { id: "engine", name: "Engine Parts", icon: "⚙️", productCount: 3 },
  { id: "battery", name: "Batteries", icon: "🔋", productCount: 3 },
];

// ─── PROVIDER ─────────────────────────────────────────
export function AdminProvider({ children }: { children: ReactNode }) {
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [products, setProducts] = useState<AdminProduct[]>(defaultProducts);
  const [categories, setCategories] = useState<AdminCategory[]>(defaultCategories);

  const addOrder = useCallback((order: AdminOrder) => {
    setOrders((prev) => [order, ...prev]);
  }, []);

  const updateOrderStatus = useCallback((id: string, status: AdminOrder["status"]) => {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
  }, []);

  const deleteOrder = useCallback((id: string) => {
    setOrders((prev) => prev.filter((o) => o.id !== id));
  }, []);

  const addProduct = useCallback((product: Omit<AdminProduct, "id">) => {
    setProducts((prev) => [...prev, { ...product, id: Date.now() }]);
  }, []);

  const updateProduct = useCallback((id: number, updates: Partial<AdminProduct>) => {
    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, ...updates } : p)));
  }, []);

  const deleteProduct = useCallback((id: number) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const addCategory = useCallback((cat: Omit<AdminCategory, "id" | "productCount">) => {
    setCategories((prev) => [...prev, { ...cat, id: cat.name.toLowerCase().replace(/\s+/g, "-"), productCount: 0 }]);
  }, []);

  const updateCategory = useCallback((id: string, updates: Partial<AdminCategory>) => {
    setCategories((prev) => prev.map((c) => (c.id === id ? { ...c, ...updates } : c)));
  }, []);

  const deleteCategory = useCallback((id: string) => {
    setCategories((prev) => prev.filter((c) => c.id !== id));
  }, []);

  // Computed
  const totalRevenue = orders.filter((o) => o.status !== "cancelled").reduce((s, o) => s + o.total, 0);
  const pendingOrders = orders.filter((o) => o.status === "pending").length;
  const confirmedOrders = orders.filter((o) => o.status === "confirmed" || o.status === "processing").length;
  const deliveredOrders = orders.filter((o) => o.status === "delivered").length;

  const dailyRevenue = (() => {
    const map = new Map<string, number>();
    for (let i = 6; i >= 0; i--) {
      const d = new Date(); d.setDate(d.getDate() - i);
      map.set(d.toISOString().split("T")[0], 0);
    }
    orders.filter((o) => o.status !== "cancelled").forEach((o) => {
      if (map.has(o.date)) map.set(o.date, (map.get(o.date) || 0) + o.total);
    });
    return Array.from(map.entries()).map(([date, amount]) => ({ date, amount }));
  })();

  const monthlyRevenue = [
    { month: "Jan", amount: 0 }, { month: "Feb", amount: 0 },
    { month: "Mar", amount: 0 }, { month: "Apr", amount: 0 },
    { month: "May", amount: 0 }, { month: "Jun", amount: 0 },
  ];

  const topProducts = products
    .map((p) => ({ name: p.name, sold: p.sold, revenue: p.sold * p.price }))
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, 5);

  const recentOrders = orders.slice(0, 10);

  return (
    <AdminContext.Provider value={{
      orders, addOrder, updateOrderStatus, deleteOrder,
      products, addProduct, updateProduct, deleteProduct,
      categories, addCategory, updateCategory, deleteCategory,
      totalRevenue, pendingOrders, confirmedOrders, deliveredOrders,
      dailyRevenue, monthlyRevenue, topProducts, recentOrders,
    }}>
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  const ctx = useContext(AdminContext);
  if (!ctx) throw new Error("useAdmin must be used within AdminProvider");
  return ctx;
}
