import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useAdmin, type AdminOrder, type AdminProduct, type AdminCategory } from "../context/AdminContext";

type Tab = "overview" | "orders" | "products" | "categories" | "revenue";

// ─── SVG BAR CHART ───────────────────────────────────
function BarChart({ data, height = 200, color = "#E63946", formatY }: {
  data: { label: string; value: number }[];
  height?: number; color?: string; formatY?: (v: number) => string;
}) {
  const max = Math.max(...data.map((d) => d.value), 1);
  return (
    <svg viewBox={`0 0 ${data.length * 60} ${height}`} className="w-full" preserveAspectRatio="xMidYMid meet" style={{ maxHeight: height }}>
      {data.map((d, i) => {
        const barH = (d.value / max) * (height - 30);
        return (
          <g key={i}>
            <rect x={i * 60 + 15} y={height - 20 - barH} width={30} height={barH} rx={4} fill={color} opacity={0.85}>
              <animate attributeName="height" from="0" to={barH} dur="0.6s" begin={`${i * 0.1}s`} fill="freeze" />
            </rect>
            <text x={i * 60 + 30} y={height - 4} textAnchor="middle" fill="#666" fontSize="9">{d.label}</text>
            <text x={i * 60 + 30} y={height - 24 - barH} textAnchor="middle" fill="#999" fontSize="8">
              {formatY ? formatY(d.value) : d.value.toLocaleString()}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

// ─── SVG LINE CHART ──────────────────────────────────
function LineChart({ data, height = 200, color = "#E63946" }: {
  data: { label: string; value: number }[]; height?: number; color?: string;
}) {
  const max = Math.max(...data.map((d) => d.value), 1);
  const padX = 40; const padY = 25;
  const points = data.map((d, i) => {
    const x = padX + i * ((data.length > 1 ? (data.length * 60 - padX * 2) / (data.length - 1) : 0));
    return `${x},${height - padY - (d.value / max) * (height - padY * 2)}`;
  }).join(" ");
  const areaPoints = `${padX},${height - padY} ${points} ${padX + (data.length - 1) * ((data.length * 60 - padX * 2) / Math.max(data.length - 1, 1))},${height - padY}`;

  return (
    <svg viewBox={`0 0 ${data.length * 60} ${height}`} className="w-full" preserveAspectRatio="xMidYMid meet" style={{ maxHeight: height }}>
      <defs>
        <linearGradient id="lineGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={areaPoints} fill="url(#lineGrad)" />
      <polyline points={points} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" />
      {data.map((d, i) => {
        const x = padX + i * ((data.length > 1 ? (data.length * 60 - padX * 2) / (data.length - 1) : 0));
        return (
          <g key={i}>
            <circle cx={x} cy={height - padY - (d.value / max) * (height - padY * 2)} r="4" fill="#1A1A1A" stroke={color} strokeWidth="2" />
            <text x={x} y={height - 4} textAnchor="middle" fill="#666" fontSize="9">{d.label}</text>
          </g>
        );
      })}
    </svg>
  );
}

function StatCard({ title, value, sub, icon, trend }: { title: string; value: string; sub?: string; icon: string; trend?: string }) {
  return (
    <div className="glass-light rounded-2xl p-4 sm:p-5 border border-white/5 hover:border-auto-red/10 transition-all duration-300">
      <div className="flex items-center justify-between mb-3">
        <span className="text-2xl">{icon}</span>
        {trend && <span className="text-[10px] text-green-400 bg-green-500/10 px-2 py-0.5 rounded-full font-semibold">{trend}</span>}
      </div>
      <div className="text-2xl sm:text-3xl font-black font-orbitron text-white">{value}</div>
      <p className="text-auto-silver/40 text-[10px] sm:text-xs mt-1">{title}</p>
      {sub && <p className="text-auto-silver/20 text-[9px] mt-0.5">{sub}</p>}
    </div>
  );
}

const statusColors: Record<AdminOrder["status"], string> = {
  pending: "bg-yellow-500/15 text-yellow-400 border-yellow-500/30",
  confirmed: "bg-blue-500/15 text-blue-400 border-blue-500/30",
  processing: "bg-purple-500/15 text-purple-400 border-purple-500/30",
  shipped: "bg-cyan-500/15 text-cyan-400 border-cyan-500/30",
  delivered: "bg-green-500/15 text-green-400 border-green-500/30",
  cancelled: "bg-red-500/15 text-red-400 border-red-500/30",
};

// ═══════════════════════════════════════════════════════
export default function Dashboard({ onClose }: { onClose: () => void }) {
  const { isAuthenticated, logout } = useAuth();

  if (!isAuthenticated) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />
        <div className="relative w-full max-w-sm bg-auto-carbon border border-white/10 rounded-2xl p-8 text-center animate-scale-in">
          <span className="text-5xl block mb-4">🔒</span>
          <h3 className="text-white font-bold text-lg mb-2">Access Denied</h3>
          <p className="text-auto-silver/40 text-sm mb-6">Please login to access the admin dashboard.</p>
          <button onClick={onClose} className="px-6 py-2.5 bg-auto-red text-white font-semibold rounded-full">Close</button>
        </div>
      </div>
    );
  }

  return <DashboardContent onClose={onClose} onLogout={logout} />;
}

// ═══════════════════════════════════════════════════════
function DashboardContent({ onClose, onLogout }: { onClose: () => void; onLogout: () => void }) {
  const [tab, setTab] = useState<Tab>("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const sideItems: { id: Tab; label: string; icon: string }[] = [
    { id: "overview", label: "Overview", icon: "📊" },
    { id: "orders", label: "Orders", icon: "📋" },
    { id: "products", label: "Products", icon: "📦" },
    { id: "categories", label: "Categories", icon: "🏷️" },
    { id: "revenue", label: "Revenue", icon: "💰" },
  ];

  return (
    <div className="fixed inset-0 z-50 flex">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />
      {/* Sidebar */}
      <aside className={`relative z-10 w-56 sm:w-64 bg-auto-carbon border-r border-white/5 flex flex-col transition-transform duration-300 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0`}>
        <div className="p-5 border-b border-white/5">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-auto-red to-auto-gold flex items-center justify-center">
              <span className="text-white font-bold font-orbitron text-sm">AS</span>
            </div>
            <div>
              <p className="text-white font-bold font-orbitron text-sm">AutoStudio</p>
              <p className="text-auto-silver/30 text-[9px] uppercase tracking-wider">Admin Panel</p>
            </div>
          </div>
        </div>
        <nav className="flex-1 p-3 space-y-1">
          {sideItems.map((item) => (
            <button key={item.id} onClick={() => { setTab(item.id); setSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
                tab === item.id ? "bg-auto-red/10 text-auto-red border border-auto-red/20" : "text-auto-silver/50 hover:text-white hover:bg-white/3 border border-transparent"
              }`}>
              <span className="text-lg">{item.icon}</span> {item.label}
            </button>
          ))}
        </nav>
        <div className="p-4 border-t border-white/5 space-y-2">
          <button onClick={onLogout} className="w-full flex items-center gap-2 px-4 py-2.5 rounded-xl text-auto-silver/40 text-xs hover:text-red-400 hover:bg-red-500/5 transition-all border border-white/5">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
            Logout
          </button>
          <button onClick={onClose} className="w-full flex items-center gap-2 px-4 py-2.5 rounded-xl text-auto-silver/40 text-xs hover:text-white hover:bg-white/3 transition-all border border-white/5">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
            Back to Store
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="relative z-10 flex-1 overflow-y-auto bg-auto-dark">
        <div className="sticky top-0 z-10 bg-auto-dark/95 backdrop-blur-xl border-b border-white/5 px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="lg:hidden w-8 h-8 rounded-lg border border-white/10 flex items-center justify-center text-auto-silver/40">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
            </button>
            <h2 className="text-white font-bold font-orbitron text-base sm:text-lg capitalize">{tab}</h2>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-auto-silver/30 text-xs">autostudio26@gmail.com</span>
            <button onClick={onClose} className="w-8 h-8 rounded-lg border border-white/10 flex items-center justify-center text-auto-silver/40 hover:text-white transition-all">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>
        </div>

        <div className="p-4 sm:p-6 lg:p-8">
          {tab === "overview" && <OverviewTab />}
          {tab === "orders" && <OrdersTab />}
          {tab === "products" && <ProductsTab />}
          {tab === "categories" && <CategoriesTab />}
          {tab === "revenue" && <RevenueTab />}
        </div>
      </div>
    </div>
  );
}

// ═══════════════════ OVERVIEW TAB ═══════════════════
function OverviewTab() {
  const admin = useAdmin();
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
        <StatCard icon="💰" value={`৳${(admin.totalRevenue / 1000).toFixed(1)}K`} title="Total Revenue" sub={`${admin.orders.filter(o => o.status !== "cancelled").length} orders`} trend="+12.5%" />
        <StatCard icon="📋" value={String(admin.pendingOrders)} title="Pending Orders" sub="Awaiting confirmation" />
        <StatCard icon="✅" value={String(admin.confirmedOrders)} title="In Progress" sub="Processing & shipping" />
        <StatCard icon="📦" value={String(admin.deliveredOrders)} title="Delivered" sub="Successfully completed" />
      </div>

      <div className="grid lg:grid-cols-2 gap-4 sm:gap-6">
        <div className="glass-light rounded-2xl p-4 sm:p-6 border border-white/5">
          <h3 className="text-white font-bold text-sm mb-4">Daily Revenue (7 Days)</h3>
          {admin.dailyRevenue.every(d => d.amount === 0) ? (
            <p className="text-auto-silver/40 text-xs text-center py-12">Revenue will appear here when orders are placed.</p>
          ) : (
            <BarChart data={admin.dailyRevenue.map((d) => ({ label: new Date(d.date).toLocaleDateString("en", { weekday: "short" }), value: d.amount }))} formatY={(v) => `৳${(v / 1000).toFixed(0)}K`} height={200} />
          )}
        </div>
        <div className="glass-light rounded-2xl p-4 sm:p-6 border border-white/5">
          <h3 className="text-white font-bold text-sm mb-4">Top Selling Products</h3>
          <div className="space-y-3">
            {admin.topProducts.map((p, i) => (
              <div key={p.name} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-auto-silver/30 font-orbitron text-xs w-5">{i + 1}</span>
                  <span className="text-white text-xs sm:text-sm truncate max-w-[180px]">{p.name}</span>
                </div>
                <div className="flex items-center gap-4 text-xs">
                  <span className="text-auto-silver/40">{p.sold} sold</span>
                  <span className="text-auto-red font-bold font-orbitron">৳{p.revenue.toLocaleString()}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="glass-light rounded-2xl p-4 sm:p-6 border border-white/5">
        <h3 className="text-white font-bold text-sm mb-4">Recent Orders</h3>
        {admin.recentOrders.length === 0 ? (
          <p className="text-auto-silver/40 text-xs text-center py-8">No orders yet. Orders from checkout will appear here.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead><tr className="text-auto-silver/30 text-left border-b border-white/5"><th className="pb-3 font-medium">Order ID</th><th className="pb-3 font-medium">Customer</th><th className="pb-3 font-medium">Total</th><th className="pb-3 font-medium">Status</th><th className="pb-3 font-medium">Date</th></tr></thead>
              <tbody>
                {admin.recentOrders.slice(0, 6).map((o) => (
                  <tr key={o.id} className="border-b border-white/5 hover:bg-white/3 transition-colors">
                    <td className="py-3 text-auto-red font-orbitron font-bold">{o.id}</td>
                    <td className="py-3 text-white">{o.customerName}</td>
                    <td className="py-3 text-white font-bold">৳{o.total.toLocaleString()}</td>
                    <td className="py-3"><span className={`px-2 py-0.5 rounded-full text-[9px] font-semibold border ${statusColors[o.status]}`}>{o.status}</span></td>
                    <td className="py-3 text-auto-silver/40">{o.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

// ═══════════════════ ORDERS TAB ═══════════════════
function OrdersTab() {
  const { orders, updateOrderStatus, deleteOrder } = useAdmin();
  const [filter, setFilter] = useState<AdminOrder["status"] | "all">("all");
  const [search, setSearch] = useState("");

  const filtered = orders.filter((o) => {
    if (filter !== "all" && o.status !== filter) return false;
    if (search && !o.id.toLowerCase().includes(search.toLowerCase()) && !o.customerName.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2 items-center justify-between">
        <div className="flex flex-wrap gap-1.5">
          {(["all", "pending", "confirmed", "processing", "shipped", "delivered", "cancelled"] as const).map((s) => (
            <button key={s} onClick={() => setFilter(s)} className={`px-3 py-1.5 rounded-full text-[10px] font-semibold capitalize transition-all border ${filter === s ? "bg-auto-red text-white border-auto-red" : "bg-white/3 text-auto-silver/40 border-white/5 hover:text-white"}`}>{s}</button>
          ))}
        </div>
        <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search..." className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-white text-xs placeholder:text-auto-silver/30 focus:outline-none focus:border-auto-red/50 w-48" />
      </div>

      {filtered.length === 0 ? (
        <div className="glass-light rounded-2xl p-12 text-center border border-white/5">
          <span className="text-5xl block mb-4">📋</span>
          <p className="text-white font-semibold mb-2">No orders yet</p>
          <p className="text-auto-silver/40 text-xs">Orders placed through checkout will appear here.</p>
        </div>
      ) : (
        <div className="glass-light rounded-2xl border border-white/5 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead><tr className="text-auto-silver/30 text-left border-b border-white/5 bg-white/3"><th className="py-3 px-4 font-medium">Order ID</th><th className="py-3 px-4 font-medium">Customer</th><th className="py-3 px-4 font-medium">Phone</th><th className="py-3 px-4 font-medium">Items</th><th className="py-3 px-4 font-medium">Total</th><th className="py-3 px-4 font-medium">Status</th><th className="py-3 px-4 font-medium">Date</th><th className="py-3 px-4 font-medium">Actions</th></tr></thead>
              <tbody>
                {filtered.map((o) => (
                  <tr key={o.id} className="border-b border-white/5 hover:bg-white/3 transition-colors">
                    <td className="py-3 px-4 text-auto-red font-orbitron font-bold whitespace-nowrap">{o.id}</td>
                    <td className="py-3 px-4 text-white">{o.customerName}</td>
                    <td className="py-3 px-4 text-auto-silver/50">{o.phone}</td>
                    <td className="py-3 px-4 text-auto-silver/50">{o.items.length}</td>
                    <td className="py-3 px-4 text-white font-bold">৳{o.total.toLocaleString()}</td>
                    <td className="py-3 px-4">
                      <select value={o.status} onChange={(e) => updateOrderStatus(o.id, e.target.value as AdminOrder["status"])}
                        className={`px-2 py-0.5 rounded-full text-[9px] font-semibold border cursor-pointer ${statusColors[o.status]}`}>
                        {Object.keys(statusColors).map((s) => <option key={s} value={s} className="bg-auto-carbon text-white capitalize">{s}</option>)}
                      </select>
                    </td>
                    <td className="py-3 px-4 text-auto-silver/40 whitespace-nowrap">{o.date}</td>
                    <td className="py-3 px-4">
                      <button onClick={() => deleteOrder(o.id)} className="text-auto-silver/30 hover:text-auto-red transition-colors" title="Delete">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

// ═══════════════════ PRODUCTS TAB ═══════════════════
function ProductsTab() {
  const { products, updateProduct, deleteProduct, addProduct } = useAdmin();
  const [editing, setEditing] = useState<number | null>(null);
  const [editForm, setEditForm] = useState({ name: "", category: "", price: 0, stock: 0 });
  const [showAddForm, setShowAddForm] = useState(false);
  const [newForm, setNewForm] = useState({ name: "", category: "", price: 0, stock: 0, image: "/images/hero-tire.jpg" });

  const startEdit = (p: AdminProduct) => {
    setEditing(p.id);
    setEditForm({ name: p.name, category: p.category, price: p.price, stock: p.stock });
  };

  const saveEdit = () => {
    if (editing) {
      updateProduct(editing, editForm);
      setEditing(null);
    }
  };

  const handleAdd = () => {
    if (newForm.name && newForm.category && newForm.price > 0) {
      addProduct({ ...newForm, sold: 0, rating: 0, image: newForm.image });
      setNewForm({ name: "", category: "", price: 0, stock: 0, image: "/images/hero-tire.jpg" });
      setShowAddForm(false);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex justify-between items-center">
        <h3 className="text-white font-bold text-sm">{products.length} Products</h3>
        <button onClick={() => setShowAddForm(!showAddForm)}
          className="px-4 py-2 bg-auto-red text-white text-xs font-semibold rounded-xl hover:shadow-lg hover:shadow-auto-red/20 transition-all">
          {showAddForm ? "Cancel" : "+ Add Product"}
        </button>
      </div>

      {showAddForm && (
        <div className="glass-light rounded-2xl p-4 border border-auto-red/20 animate-scale-in space-y-3">
          <h4 className="text-white font-bold text-sm">New Product</h4>
          <div className="grid sm:grid-cols-4 gap-3">
            <input value={newForm.name} onChange={(e) => setNewForm({ ...newForm, name: e.target.value })} placeholder="Product name" className="px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-xs focus:outline-none focus:border-auto-red/50" />
            <input value={newForm.category} onChange={(e) => setNewForm({ ...newForm, category: e.target.value })} placeholder="Category" className="px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-xs focus:outline-none focus:border-auto-red/50" />
            <input type="number" value={newForm.price || ""} onChange={(e) => setNewForm({ ...newForm, price: Number(e.target.value) })} placeholder="Price (৳)" className="px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-xs focus:outline-none focus:border-auto-red/50" />
            <input type="number" value={newForm.stock || ""} onChange={(e) => setNewForm({ ...newForm, stock: Number(e.target.value) })} placeholder="Stock" className="px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-xs focus:outline-none focus:border-auto-red/50" />
          </div>
          <button onClick={handleAdd} className="px-4 py-2 bg-green-500 text-white text-xs font-semibold rounded-xl hover:bg-green-600 transition-all">Save Product</button>
        </div>
      )}

      <div className="glass-light rounded-2xl border border-white/5 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead><tr className="text-auto-silver/30 text-left border-b border-white/5 bg-white/3"><th className="py-3 px-4 font-medium">Product</th><th className="py-3 px-4 font-medium">Category</th><th className="py-3 px-4 font-medium">Price</th><th className="py-3 px-4 font-medium">Stock</th><th className="py-3 px-4 font-medium">Sold</th><th className="py-3 px-4 font-medium">Revenue</th><th className="py-3 px-4 font-medium">Actions</th></tr></thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id} className="border-b border-white/5 hover:bg-white/3 transition-colors">
                  <td className="py-3 px-4 flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg overflow-hidden border border-white/5 flex-shrink-0"><img src={p.image} alt={p.name} className="w-full h-full object-cover" /></div>
                    {editing === p.id ? (
                      <input value={editForm.name} onChange={(e) => setEditForm({ ...editForm, name: e.target.value })} className="px-2 py-1 bg-white/5 border border-white/10 rounded text-white text-xs w-40 focus:outline-none focus:border-auto-red/50" />
                    ) : <span className="text-white line-clamp-1">{p.name}</span>}
                  </td>
                  <td className="py-3 px-4">
                    {editing === p.id ? (
                      <input value={editForm.category} onChange={(e) => setEditForm({ ...editForm, category: e.target.value })} className="px-2 py-1 bg-white/5 border border-white/10 rounded text-white text-xs w-20 focus:outline-none focus:border-auto-red/50" />
                    ) : <span className="text-auto-silver/50">{p.category}</span>}
                  </td>
                  <td className="py-3 px-4">
                    {editing === p.id ? (
                      <input type="number" value={editForm.price} onChange={(e) => setEditForm({ ...editForm, price: Number(e.target.value) })} className="px-2 py-1 bg-white/5 border border-white/10 rounded text-white text-xs w-20 focus:outline-none focus:border-auto-red/50" />
                    ) : <span className="text-white font-bold">৳{p.price.toLocaleString()}</span>}
                  </td>
                  <td className="py-3 px-4">
                    {editing === p.id ? (
                      <input type="number" value={editForm.stock} onChange={(e) => setEditForm({ ...editForm, stock: Number(e.target.value) })} className="px-2 py-1 bg-white/5 border border-white/10 rounded text-white text-xs w-16 focus:outline-none focus:border-auto-red/50" />
                    ) : <span className={`font-bold ${p.stock < 15 ? "text-auto-red" : "text-auto-teal"}`}>{p.stock}</span>}
                  </td>
                  <td className="py-3 px-4 text-auto-silver/50">{p.sold}</td>
                  <td className="py-3 px-4 text-auto-gold font-bold">৳{(p.sold * p.price).toLocaleString()}</td>
                  <td className="py-3 px-4 flex gap-2">
                    {editing === p.id ? (
                      <>
                        <button onClick={saveEdit} className="text-green-400 hover:text-green-300" title="Save">✓</button>
                        <button onClick={() => setEditing(null)} className="text-auto-silver/40 hover:text-white" title="Cancel">✕</button>
                      </>
                    ) : (
                      <>
                        <button onClick={() => startEdit(p)} className="text-auto-silver/30 hover:text-auto-blue transition-colors" title="Edit">
                          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                        </button>
                        <button onClick={() => deleteProduct(p.id)} className="text-auto-silver/30 hover:text-auto-red transition-colors" title="Delete">
                          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Low stock alerts */}
      <div className="glass-light rounded-2xl p-5 border border-white/5">
        <h3 className="text-white font-bold text-sm mb-3">Low Stock Alerts ⚠️</h3>
        {products.filter(p => p.stock < 20).map(p => (
          <div key={p.id} className="flex items-center justify-between text-xs"><span className="text-white">{p.name}</span><span className="text-auto-red font-bold">{p.stock} left</span></div>
        ))}
        {products.filter(p => p.stock < 20).length === 0 && <p className="text-auto-silver/40 text-xs">All products well-stocked ✓</p>}
      </div>
    </div>
  );
}

// ═══════════════════ CATEGORIES TAB ═══════════════════
function CategoriesTab() {
  const { categories, addCategory, updateCategory, deleteCategory } = useAdmin();
  const [newCat, setNewCat] = useState({ name: "", icon: "🔴" });
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState({ name: "", icon: "" });

  const handleAdd = () => {
    if (newCat.name) {
      addCategory(newCat);
      setNewCat({ name: "", icon: "🔴" });
    }
  };

  const startEdit = (c: AdminCategory) => {
    setEditingId(c.id);
    setEditForm({ name: c.name, icon: c.icon });
  };

  const saveEdit = () => {
    if (editingId) {
      updateCategory(editingId, editForm);
      setEditingId(null);
    }
  };

  const iconOptions = ["🔴", "🛑", "💡", "⚡", "⚙️", "🔋", "🛞", "🔧", "🚗", "🏍️", "💎", "⭐"];

  return (
    <div className="space-y-5">
      {/* Add Category */}
      <div className="glass-light rounded-2xl p-4 border border-white/5 space-y-3">
        <h4 className="text-white font-bold text-sm">Add New Category</h4>
        <div className="flex flex-wrap gap-3 items-end">
          <div>
            <label className="block text-[10px] text-auto-silver/40 mb-1">Name</label>
            <input value={newCat.name} onChange={(e) => setNewCat({ ...newCat, name: e.target.value })} placeholder="Category name" className="px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-xs w-40 focus:outline-none focus:border-auto-red/50" />
          </div>
          <div>
            <label className="block text-[10px] text-auto-silver/40 mb-1">Icon</label>
            <div className="flex flex-wrap gap-1">
              {iconOptions.map((icon) => (
                <button key={icon} onClick={() => setNewCat({ ...newCat, icon })} className={`w-8 h-8 rounded-lg text-sm flex items-center justify-center transition-all ${newCat.icon === icon ? "bg-auto-red/20 border border-auto-red/50 scale-110" : "bg-white/5 border border-white/5 hover:border-white/20"}`}>{icon}</button>
              ))}
            </div>
          </div>
          <button onClick={handleAdd} className="px-4 py-2 bg-auto-red text-white text-xs font-semibold rounded-xl hover:shadow-lg hover:shadow-auto-red/20 transition-all">Add</button>
        </div>
      </div>

      {/* Categories List */}
      <div className="glass-light rounded-2xl border border-white/5 p-4">
        <h4 className="text-white font-bold text-sm mb-4">All Categories</h4>
        <div className="space-y-3">
          {categories.map((c) => (
            <div key={c.id} className="flex items-center gap-3 p-3 bg-white/3 rounded-xl border border-white/5">
              {editingId === c.id ? (
                <>
                  <input value={editForm.icon} onChange={(e) => setEditForm({ ...editForm, icon: e.target.value })} className="w-10 h-10 text-center bg-white/5 border border-white/10 rounded-lg text-lg focus:outline-none" />
                  <input value={editForm.name} onChange={(e) => setEditForm({ ...editForm, name: e.target.value })} className="flex-1 px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:border-auto-red/50" />
                  <button onClick={saveEdit} className="text-green-400 hover:text-green-300 px-2">✓ Save</button>
                  <button onClick={() => setEditingId(null)} className="text-auto-silver/40 hover:text-white px-2">✕</button>
                </>
              ) : (
                <>
                  <span className="text-2xl">{c.icon}</span>
                  <div className="flex-1">
                    <span className="text-white font-semibold text-sm">{c.name}</span>
                    <p className="text-auto-silver/40 text-[10px]">{c.productCount} products</p>
                  </div>
                  <button onClick={() => startEdit(c)} className="text-auto-silver/30 hover:text-auto-blue transition-colors p-1">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                  </button>
                  <button onClick={() => deleteCategory(c.id)} className="text-auto-silver/30 hover:text-auto-red transition-colors p-1">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                  </button>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ═══════════════════ REVENUE TAB ═══════════════════
function RevenueTab() {
  const { totalRevenue, dailyRevenue, monthlyRevenue, orders } = useAdmin();
  const delivered = orders.filter((o) => o.status === "delivered");
  const cancelled = orders.filter((o) => o.status === "cancelled");
  const avgOrder = delivered.length > 0 ? delivered.reduce((s, o) => s + o.total, 0) / delivered.length : 0;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
        <StatCard icon="💰" value={`৳${(totalRevenue / 1000).toFixed(1)}K`} title="Total Revenue" />
        <StatCard icon="📦" value={String(delivered.length)} title="Completed Orders" />
        <StatCard icon="📊" value={`৳${(avgOrder / 1000).toFixed(1)}K`} title="Avg. Order Value" />
        <StatCard icon="❌" value={String(cancelled.length)} title="Cancelled" sub={`৳${cancelled.reduce((s, o) => s + o.total, 0).toLocaleString()} lost`} />
      </div>

      <div className="glass-light rounded-2xl p-4 sm:p-6 border border-white/5">
        <h3 className="text-white font-bold text-sm mb-4">Daily Revenue (7 Days)</h3>
        {dailyRevenue.every(d => d.amount === 0) ? (
          <p className="text-auto-silver/40 text-xs text-center py-12">Data will appear when orders are placed.</p>
        ) : (
          <BarChart data={dailyRevenue.map((d) => ({ label: new Date(d.date).toLocaleDateString("en", { weekday: "short" }), value: d.amount }))} formatY={(v) => `৳${(v / 1000).toFixed(0)}K`} height={220} />
        )}
      </div>

      <div className="glass-light rounded-2xl p-4 sm:p-6 border border-white/5">
        <h3 className="text-white font-bold text-sm mb-4">Monthly Revenue</h3>
        <LineChart data={monthlyRevenue.map((m) => ({ label: m.month, value: m.amount }))} color="#F4A261" height={220} />
      </div>

      <div className="glass-light rounded-2xl p-4 sm:p-6 border border-white/5">
        <h3 className="text-white font-bold text-sm mb-4">Revenue by Status</h3>
        <div className="space-y-3">
          {(["delivered", "shipped", "processing", "confirmed", "pending", "cancelled"] as AdminOrder["status"][]).map((s) => {
            const sum = orders.filter((o) => o.status === s).reduce((acc, o) => acc + o.total, 0);
            const count = orders.filter((o) => o.status === s).length;
            const pct = totalRevenue > 0 ? (sum / totalRevenue) * 100 : 0;
            return (
              <div key={s} className="flex items-center gap-3">
                <span className="w-20 text-auto-silver/40 text-[10px] capitalize">{s}</span>
                <div className="flex-1 h-2 bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full rounded-full transition-all duration-1000" style={{
                    width: `${pct}%`,
                    backgroundColor: s === "delivered" ? "#22c55e" : s === "cancelled" ? "#ef4444" : s === "shipped" ? "#06b6d4" : s === "processing" ? "#a855f7" : s === "confirmed" ? "#3b82f6" : "#eab308",
                  }} />
                </div>
                <span className="text-white text-[10px] font-bold w-16 text-right">৳{sum.toLocaleString()}</span>
                <span className="text-auto-silver/30 text-[10px] w-12 text-right">{count} ord</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
