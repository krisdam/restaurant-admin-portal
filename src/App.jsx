import { useState, useEffect, useRef } from "react";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area } from "recharts";

// ============================================================
// MOCK DATA
// ============================================================

const BRANDS = {
  firegrill: {
    name: "FireGrill",
    tagline: "Modern American Grill",
    color: "#E85D3A",
    colorLight: "#FFF0EC",
    icon: "🔥",
    stores: 48,
    avgTicket: 34.5,
    satisfaction: 4.3,
  },
  harbor: {
    name: "Harbor Seafood",
    tagline: "Coastal Fine Dining",
    color: "#2B7A9E",
    colorLight: "#EAF5FA",
    icon: "⚓",
    stores: 22,
    avgTicket: 62.8,
    satisfaction: 4.6,
  },
  sunrise: {
    name: "Sunrise Café",
    tagline: "Breakfast & Brunch",
    color: "#E8A838",
    colorLight: "#FDF6E8",
    icon: "☀️",
    stores: 65,
    avgTicket: 18.2,
    satisfaction: 4.1,
  },
};

const revenueData = [
  { month: "Aug", firegrill: 4.2, harbor: 2.8, sunrise: 3.1 },
  { month: "Sep", firegrill: 4.5, harbor: 2.6, sunrise: 3.4 },
  { month: "Oct", firegrill: 4.8, harbor: 3.1, sunrise: 3.2 },
  { month: "Nov", firegrill: 5.1, harbor: 3.3, sunrise: 2.9 },
  { month: "Dec", firegrill: 5.6, harbor: 3.8, sunrise: 2.7 },
  { month: "Jan", firegrill: 4.9, harbor: 3.2, sunrise: 3.5 },
  { month: "Feb", firegrill: 5.2, harbor: 3.5, sunrise: 3.8 },
];

const orderChannels = [
  { name: "Dine-in", value: 42, color: "#2B7A9E" },
  { name: "Delivery", value: 28, color: "#E85D3A" },
  { name: "Takeout", value: 18, color: "#E8A838" },
  { name: "Catering", value: 12, color: "#6B8F71" },
];

const hourlyTraffic = Array.from({ length: 15 }, (_, i) => ({
  hour: `${i + 7}:00`,
  orders: Math.round(
    20 +
      Math.random() * 30 +
      (i >= 4 && i <= 6 ? 60 : 0) +
      (i >= 10 && i <= 12 ? 45 : 0)
  ),
}));

const inventoryAlerts = [
  { item: "Atlantic Salmon", brand: "harbor", level: 12, threshold: 20, unit: "lbs", urgency: "critical" },
  { item: "Wagyu Patties", brand: "firegrill", level: 35, threshold: 50, unit: "ct", urgency: "warning" },
  { item: "Organic Eggs", brand: "sunrise", level: 8, threshold: 15, unit: "doz", urgency: "critical" },
  { item: "Sourdough Bread", brand: "sunrise", level: 22, threshold: 30, unit: "loaves", urgency: "warning" },
  { item: "Shrimp (16/20)", brand: "harbor", level: 18, threshold: 25, unit: "lbs", urgency: "warning" },
];

const laborData = [
  { day: "Mon", scheduled: 145, actual: 142, optimal: 140 },
  { day: "Tue", scheduled: 138, actual: 135, optimal: 132 },
  { day: "Wed", scheduled: 142, actual: 148, optimal: 138 },
  { day: "Thu", scheduled: 150, actual: 147, optimal: 145 },
  { day: "Fri", scheduled: 168, actual: 172, optimal: 165 },
  { day: "Sat", scheduled: 185, actual: 188, optimal: 180 },
  { day: "Sun", scheduled: 160, actual: 155, optimal: 158 },
];

const integrations = [
  { name: "Toast POS", category: "Point of Sale", status: "connected", lastSync: "2 min ago", dataFlow: "Orders, payments, menu items", icon: "📟", health: 99.8 },
  { name: "DoorDash Drive", category: "Delivery", status: "connected", lastSync: "5 min ago", dataFlow: "Orders, delivery status, ratings", icon: "🚗", health: 98.2 },
  { name: "UberEats", category: "Delivery", status: "connected", lastSync: "3 min ago", dataFlow: "Orders, menu sync, promotions", icon: "🛵", health: 97.5 },
  { name: "OpenTable", category: "Reservations", status: "connected", lastSync: "1 min ago", dataFlow: "Reservations, guest profiles, waitlist", icon: "📋", health: 99.1 },
  { name: "MarketMan", category: "Inventory", status: "warning", lastSync: "45 min ago", dataFlow: "Inventory levels, purchase orders, waste", icon: "📦", health: 87.3 },
  { name: "7shifts", category: "Labor", status: "connected", lastSync: "10 min ago", dataFlow: "Schedules, timecards, labor costs", icon: "👥", health: 99.4 },
  { name: "Olo", category: "Online Ordering", status: "connected", lastSync: "1 min ago", dataFlow: "Digital orders, loyalty, dispatch", icon: "📱", health: 98.9 },
  { name: "Stripe", category: "Payments", status: "connected", lastSync: "Real-time", dataFlow: "Transactions, refunds, disputes", icon: "💳", health: 99.9 },
  { name: "Snowflake", category: "Data Warehouse", status: "syncing", lastSync: "Running...", dataFlow: "Analytics, reporting, ML features", icon: "❄️", health: 95.0 },
  { name: "Yelp for Business", category: "Reputation", status: "connected", lastSync: "1 hr ago", dataFlow: "Reviews, ratings, response mgmt", icon: "⭐", health: 99.0 },
];

const roadmapItems = [
  { id: 1, feature: "AI-Powered Demand Forecasting", reach: 9, impact: 9, confidence: 7, effort: 8, status: "in-progress", quarter: "Q1 2026", brand: "all", description: "ML model predicting daily covers per location using weather, events, and historical data to optimize prep and labor." },
  { id: 2, feature: "Unified Customer 360 Profile", reach: 8, impact: 8, confidence: 8, effort: 6, status: "planned", quarter: "Q1 2026", brand: "all", description: "Cross-brand guest profile aggregating visit history, preferences, dietary restrictions, and lifetime value." },
  { id: 3, feature: "Dynamic Menu Pricing Engine", reach: 7, impact: 9, confidence: 6, effort: 9, status: "planned", quarter: "Q2 2026", brand: "firegrill", description: "Time-of-day and demand-based pricing adjustments for delivery channels, with A/B testing framework." },
  { id: 4, feature: "Kitchen Display System v2", reach: 9, impact: 7, confidence: 9, effort: 4, status: "in-progress", quarter: "Q1 2026", brand: "all", description: "Real-time order routing with prep time estimates, allergen flags, and cross-station coordination." },
  { id: 5, feature: "Multi-Brand Loyalty Program", reach: 10, impact: 8, confidence: 7, effort: 7, status: "discovery", quarter: "Q2 2026", brand: "all", description: "Points-based system allowing earn/redeem across all Meridian brands with tiered rewards." },
  { id: 6, feature: "Automated Inventory Reordering", reach: 6, impact: 7, confidence: 8, effort: 5, status: "planned", quarter: "Q2 2026", brand: "all", description: "PAR-level based auto-PO generation with supplier API integration and cost optimization." },
  { id: 7, feature: "Guest Sentiment Dashboard", reach: 5, impact: 6, confidence: 9, effort: 3, status: "in-progress", quarter: "Q1 2026", brand: "all", description: "NLP analysis of reviews across Yelp, Google, DoorDash aggregated by location and theme." },
  { id: 8, feature: "Catering Order Management", reach: 4, impact: 8, confidence: 8, effort: 6, status: "discovery", quarter: "Q3 2026", brand: "firegrill", description: "End-to-end catering workflow: quote builder, event scheduling, prep lists, and delivery coordination." },
];

const storePerformance = [
  { store: "FireGrill - Buckhead", revenue: 892000, trend: 12, orders: 18400, satisfaction: 4.5 },
  { store: "Harbor - Midtown", revenue: 1240000, trend: 8, orders: 12800, satisfaction: 4.7 },
  { store: "Sunrise - Decatur", revenue: 445000, trend: 15, orders: 22100, satisfaction: 4.2 },
  { store: "FireGrill - Alpharetta", revenue: 756000, trend: -3, orders: 15600, satisfaction: 4.1 },
  { store: "Sunrise - Marietta", revenue: 398000, trend: 6, orders: 19800, satisfaction: 4.3 },
  { store: "Harbor - Sandy Springs", revenue: 1080000, trend: 11, orders: 11200, satisfaction: 4.8 },
];

// ============================================================
// COMPONENTS
// ============================================================

const NAV_ITEMS = [
  { id: "dashboard", label: "Dashboard", icon: "◫" },
  { id: "operations", label: "Operations", icon: "⚙" },
  { id: "integrations", label: "Integrations", icon: "⬡" },
  { id: "roadmap", label: "Roadmap", icon: "◈" },
];

function Sidebar({ active, onNavigate }) {
  return (
    <div style={{
      width: 240, minHeight: "100vh", background: "#0F1923",
      display: "flex", flexDirection: "column", padding: "24px 0",
      position: "fixed", left: 0, top: 0, zIndex: 100,
    }}>
      <div style={{ padding: "0 24px", marginBottom: 40 }}>
        <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 3, color: "#5B8A9A", textTransform: "uppercase", marginBottom: 4 }}>Meridian</div>
        <div style={{ fontSize: 18, fontWeight: 700, color: "#F0F4F8", letterSpacing: -0.5 }}>Restaurant Admin</div>
        <div style={{ fontSize: 11, color: "#5B8A9A", marginTop: 2 }}>3 brands · 135 locations</div>
      </div>
      <nav style={{ flex: 1 }}>
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            style={{
              display: "flex", alignItems: "center", gap: 12,
              width: "100%", padding: "12px 24px", border: "none",
              background: active === item.id ? "rgba(43, 122, 158, 0.15)" : "transparent",
              color: active === item.id ? "#5EC4E8" : "#7A8FA0",
              fontSize: 14, fontWeight: active === item.id ? 600 : 400,
              cursor: "pointer", textAlign: "left", transition: "all 0.2s",
              borderLeft: active === item.id ? "3px solid #5EC4E8" : "3px solid transparent",
              fontFamily: "'DM Sans', sans-serif",
            }}
          >
            <span style={{ fontSize: 18, opacity: active === item.id ? 1 : 0.6 }}>{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>
      <div style={{ padding: "16px 24px", borderTop: "1px solid rgba(91,138,154,0.15)" }}>
        <div style={{ fontSize: 11, color: "#5B8A9A", lineHeight: 1.5 }}>
          Portfolio Demo by<br />
          <span style={{ color: "#F0F4F8", fontWeight: 600 }}>Krishna Damaraju</span>
        </div>
      </div>
    </div>
  );
}

function MetricCard({ label, value, change, prefix = "", suffix = "", color }) {
  const isPositive = change > 0;
  return (
    <div style={{
      background: "#FFFFFF", borderRadius: 12, padding: "20px 24px",
      border: "1px solid #E8EDF2",
      boxShadow: "0 1px 3px rgba(15,25,35,0.04)",
      transition: "box-shadow 0.2s",
    }}>
      <div style={{ fontSize: 12, fontWeight: 500, color: "#7A8FA0", marginBottom: 8, textTransform: "uppercase", letterSpacing: 0.8 }}>{label}</div>
      <div style={{ fontSize: 28, fontWeight: 700, color: "#0F1923", letterSpacing: -1, fontFamily: "'DM Sans', sans-serif" }}>
        {prefix}{value}{suffix}
      </div>
      <div style={{ fontSize: 13, marginTop: 6, color: isPositive ? "#2D8B5F" : "#D14343", fontWeight: 500 }}>
        {isPositive ? "↑" : "↓"} {Math.abs(change)}% vs last month
      </div>
    </div>
  );
}

function BrandPill({ brand, selected, onClick }) {
  const b = BRANDS[brand];
  return (
    <button
      onClick={onClick}
      style={{
        display: "inline-flex", alignItems: "center", gap: 6,
        padding: "6px 14px", borderRadius: 20,
        border: selected ? `2px solid ${b.color}` : "2px solid #E8EDF2",
        background: selected ? b.colorLight : "#FFF",
        color: selected ? b.color : "#7A8FA0",
        fontSize: 13, fontWeight: 600, cursor: "pointer",
        transition: "all 0.2s", fontFamily: "'DM Sans', sans-serif",
      }}
    >
      <span>{b.icon}</span> {b.name}
    </button>
  );
}

// ============================================================
// PAGES
// ============================================================

function DashboardPage() {
  const [selectedBrand, setSelectedBrand] = useState("all");

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 32 }}>
        <div>
          <h1 style={{ fontSize: 26, fontWeight: 700, color: "#0F1923", margin: 0, letterSpacing: -0.5 }}>Portfolio Overview</h1>
          <p style={{ color: "#7A8FA0", margin: "4px 0 0", fontSize: 14 }}>Meridian Restaurant Group — All brands, real-time</p>
        </div>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <button
            onClick={() => setSelectedBrand("all")}
            style={{
              padding: "6px 14px", borderRadius: 20, fontSize: 13, fontWeight: 600, cursor: "pointer",
              border: selectedBrand === "all" ? "2px solid #0F1923" : "2px solid #E8EDF2",
              background: selectedBrand === "all" ? "#0F1923" : "#FFF",
              color: selectedBrand === "all" ? "#FFF" : "#7A8FA0",
              fontFamily: "'DM Sans', sans-serif",
            }}
          >All Brands</button>
          {Object.keys(BRANDS).map((k) => (
            <BrandPill key={k} brand={k} selected={selectedBrand === k} onClick={() => setSelectedBrand(k)} />
          ))}
        </div>
      </div>

      {/* KPI Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 32 }}>
        <MetricCard label="Total Revenue (MTD)" value="12.4M" prefix="$" change={8.3} />
        <MetricCard label="Total Orders" value="186K" change={5.7} />
        <MetricCard label="Avg Ticket Size" value="38.50" prefix="$" change={2.1} />
        <MetricCard label="Guest Satisfaction" value="4.3" suffix="/5" change={1.4} />
      </div>

      {/* Charts Row */}
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 20, marginBottom: 24 }}>
        {/* Revenue Trend */}
        <div style={{ background: "#FFF", borderRadius: 12, padding: 24, border: "1px solid #E8EDF2" }}>
          <h3 style={{ margin: "0 0 20px", fontSize: 15, fontWeight: 600, color: "#0F1923" }}>Revenue by Brand ($M)</h3>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="gradFG" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#E85D3A" stopOpacity={0.15} />
                  <stop offset="100%" stopColor="#E85D3A" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gradHS" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#2B7A9E" stopOpacity={0.15} />
                  <stop offset="100%" stopColor="#2B7A9E" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gradSC" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#E8A838" stopOpacity={0.15} />
                  <stop offset="100%" stopColor="#E8A838" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#F0F3F7" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#7A8FA0" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: "#7A8FA0" }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ borderRadius: 8, border: "1px solid #E8EDF2", boxShadow: "0 4px 12px rgba(0,0,0,0.08)", fontSize: 13 }}
              />
              <Area type="monotone" dataKey="firegrill" stroke="#E85D3A" fill="url(#gradFG)" strokeWidth={2.5} name="FireGrill" />
              <Area type="monotone" dataKey="harbor" stroke="#2B7A9E" fill="url(#gradHS)" strokeWidth={2.5} name="Harbor Seafood" />
              <Area type="monotone" dataKey="sunrise" stroke="#E8A838" fill="url(#gradSC)" strokeWidth={2.5} name="Sunrise Café" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Order Channels */}
        <div style={{ background: "#FFF", borderRadius: 12, padding: 24, border: "1px solid #E8EDF2" }}>
          <h3 style={{ margin: "0 0 20px", fontSize: 15, fontWeight: 600, color: "#0F1923" }}>Order Channels</h3>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie data={orderChannels} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3} dataKey="value">
                {orderChannels.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: 8, border: "1px solid #E8EDF2", fontSize: 13 }} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center" }}>
            {orderChannels.map((ch) => (
              <div key={ch.name} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12 }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: ch.color }} />
                <span style={{ color: "#5A6B7A" }}>{ch.name}</span>
                <span style={{ fontWeight: 600, color: "#0F1923" }}>{ch.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Store Performance Table */}
      <div style={{ background: "#FFF", borderRadius: 12, padding: 24, border: "1px solid #E8EDF2" }}>
        <h3 style={{ margin: "0 0 20px", fontSize: 15, fontWeight: 600, color: "#0F1923" }}>Top Performing Locations</h3>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
          <thead>
            <tr style={{ borderBottom: "2px solid #F0F3F7" }}>
              {["Location", "Revenue (YTD)", "Trend", "Orders", "Satisfaction"].map((h) => (
                <th key={h} style={{ textAlign: "left", padding: "10px 12px", color: "#7A8FA0", fontWeight: 600, fontSize: 11, textTransform: "uppercase", letterSpacing: 0.6 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {storePerformance.map((s, i) => (
              <tr key={i} style={{ borderBottom: "1px solid #F5F7FA" }}>
                <td style={{ padding: "12px", fontWeight: 500, color: "#0F1923" }}>{s.store}</td>
                <td style={{ padding: "12px", color: "#0F1923" }}>${(s.revenue / 1000).toFixed(0)}K</td>
                <td style={{ padding: "12px" }}>
                  <span style={{
                    display: "inline-flex", alignItems: "center", gap: 4,
                    padding: "2px 8px", borderRadius: 12, fontSize: 12, fontWeight: 600,
                    background: s.trend > 0 ? "#E8F5EE" : "#FDECEC",
                    color: s.trend > 0 ? "#2D8B5F" : "#D14343",
                  }}>
                    {s.trend > 0 ? "↑" : "↓"} {Math.abs(s.trend)}%
                  </span>
                </td>
                <td style={{ padding: "12px", color: "#5A6B7A" }}>{(s.orders / 1000).toFixed(1)}K</td>
                <td style={{ padding: "12px" }}>
                  <span style={{ color: "#E8A838" }}>★</span> {s.satisfaction}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function OperationsPage() {
  return (
    <div>
      <h1 style={{ fontSize: 26, fontWeight: 700, color: "#0F1923", margin: "0 0 4px", letterSpacing: -0.5 }}>Operations Hub</h1>
      <p style={{ color: "#7A8FA0", margin: "0 0 32px", fontSize: 14 }}>Labor, inventory, and real-time order monitoring</p>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 24 }}>
        {/* Labor Chart */}
        <div style={{ background: "#FFF", borderRadius: 12, padding: 24, border: "1px solid #E8EDF2" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <h3 style={{ margin: 0, fontSize: 15, fontWeight: 600, color: "#0F1923" }}>Labor: Scheduled vs Actual vs Optimal</h3>
            <span style={{ fontSize: 12, color: "#7A8FA0", background: "#F5F7FA", padding: "4px 10px", borderRadius: 8 }}>This Week</span>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={laborData} barCategoryGap="20%">
              <CartesianGrid strokeDasharray="3 3" stroke="#F0F3F7" />
              <XAxis dataKey="day" tick={{ fontSize: 12, fill: "#7A8FA0" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: "#7A8FA0" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: 8, border: "1px solid #E8EDF2", fontSize: 13 }} />
              <Bar dataKey="scheduled" fill="#2B7A9E" radius={[4, 4, 0, 0]} name="Scheduled" />
              <Bar dataKey="actual" fill="#E85D3A" radius={[4, 4, 0, 0]} name="Actual" />
              <Bar dataKey="optimal" fill="#D4DFE4" radius={[4, 4, 0, 0]} name="Optimal (ML)" />
            </BarChart>
          </ResponsiveContainer>
          <div style={{ display: "flex", gap: 20, justifyContent: "center", marginTop: 8 }}>
            {[{ label: "Scheduled", color: "#2B7A9E" }, { label: "Actual", color: "#E85D3A" }, { label: "Optimal (ML)", color: "#D4DFE4" }].map((l) => (
              <div key={l.label} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12 }}>
                <div style={{ width: 10, height: 10, borderRadius: 2, background: l.color }} />
                <span style={{ color: "#5A6B7A" }}>{l.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Hourly Traffic */}
        <div style={{ background: "#FFF", borderRadius: 12, padding: 24, border: "1px solid #E8EDF2" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <h3 style={{ margin: 0, fontSize: 15, fontWeight: 600, color: "#0F1923" }}>Hourly Order Volume</h3>
            <span style={{ fontSize: 12, color: "#7A8FA0", background: "#F5F7FA", padding: "4px 10px", borderRadius: 8 }}>Today, Live</span>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={hourlyTraffic}>
              <defs>
                <linearGradient id="gradTraffic" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#2B7A9E" stopOpacity={0.2} />
                  <stop offset="100%" stopColor="#2B7A9E" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#F0F3F7" />
              <XAxis dataKey="hour" tick={{ fontSize: 11, fill: "#7A8FA0" }} axisLine={false} tickLine={false} interval={2} />
              <YAxis tick={{ fontSize: 12, fill: "#7A8FA0" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: 8, border: "1px solid #E8EDF2", fontSize: 13 }} />
              <Area type="monotone" dataKey="orders" stroke="#2B7A9E" fill="url(#gradTraffic)" strokeWidth={2.5} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Inventory Alerts */}
      <div style={{ background: "#FFF", borderRadius: 12, padding: 24, border: "1px solid #E8EDF2" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <h3 style={{ margin: 0, fontSize: 15, fontWeight: 600, color: "#0F1923" }}>Inventory Alerts</h3>
          <span style={{
            fontSize: 12, fontWeight: 600, padding: "4px 12px", borderRadius: 12,
            background: "#FDECEC", color: "#D14343",
          }}>
            {inventoryAlerts.filter((a) => a.urgency === "critical").length} Critical
          </span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {inventoryAlerts.map((alert, i) => {
            const b = BRANDS[alert.brand];
            const pct = Math.round((alert.level / alert.threshold) * 100);
            return (
              <div key={i} style={{
                display: "flex", alignItems: "center", gap: 16, padding: "14px 16px",
                borderRadius: 10,
                background: alert.urgency === "critical" ? "#FFF8F7" : "#FFFDF5",
                border: `1px solid ${alert.urgency === "critical" ? "#F5D0C9" : "#F5EBCB"}`,
              }}>
                <span style={{ fontSize: 20 }}>{b.icon}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: 14, color: "#0F1923" }}>{alert.item}</div>
                  <div style={{ fontSize: 12, color: "#7A8FA0" }}>{b.name} · {alert.level} {alert.unit} remaining</div>
                </div>
                <div style={{ width: 120 }}>
                  <div style={{ height: 6, borderRadius: 3, background: "#F0F3F7", overflow: "hidden" }}>
                    <div style={{
                      width: `${pct}%`, height: "100%", borderRadius: 3,
                      background: alert.urgency === "critical" ? "#D14343" : "#E8A838",
                      transition: "width 0.5s",
                    }} />
                  </div>
                  <div style={{ fontSize: 11, color: "#7A8FA0", marginTop: 3, textAlign: "right" }}>{pct}% of PAR</div>
                </div>
                <button style={{
                  padding: "6px 14px", borderRadius: 8, fontSize: 12, fontWeight: 600, cursor: "pointer",
                  border: "1px solid #E8EDF2", background: "#FFF", color: "#0F1923",
                  fontFamily: "'DM Sans', sans-serif",
                }}>
                  Reorder
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function IntegrationsPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const categories = ["all", ...new Set(integrations.map((i) => i.category))];

  const filtered = selectedCategory === "all" ? integrations : integrations.filter((i) => i.category === selectedCategory);

  return (
    <div>
      <h1 style={{ fontSize: 26, fontWeight: 700, color: "#0F1923", margin: "0 0 4px", letterSpacing: -0.5 }}>API Integrations</h1>
      <p style={{ color: "#7A8FA0", margin: "0 0 24px", fontSize: 14 }}>Connected systems powering the restaurant tech stack</p>

      {/* Integration Architecture Diagram */}
      <div style={{
        background: "linear-gradient(135deg, #0F1923 0%, #1A3040 100%)",
        borderRadius: 12, padding: 32, marginBottom: 24, position: "relative", overflow: "hidden",
      }}>
        <div style={{ position: "absolute", inset: 0, opacity: 0.05, backgroundImage: "radial-gradient(circle at 2px 2px, #FFF 1px, transparent 0)", backgroundSize: "32px 32px" }} />
        <div style={{ position: "relative", zIndex: 1 }}>
          <h3 style={{ color: "#F0F4F8", fontSize: 16, fontWeight: 600, margin: "0 0 24px", textAlign: "center" }}>Integration Architecture</h3>
          <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
            {/* External Systems */}
            <div style={{ display: "flex", flexDirection: "column", gap: 8, alignItems: "flex-end" }}>
              {integrations.slice(0, 5).map((int) => (
                <div key={int.name} style={{
                  display: "flex", alignItems: "center", gap: 8,
                  padding: "8px 14px", borderRadius: 8,
                  background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.1)",
                  color: "#B0C4D4", fontSize: 12,
                }}>
                  <span>{int.icon}</span> {int.name}
                  <span style={{ width: 24, textAlign: "center", color: "#5EC4E8" }}>→</span>
                </div>
              ))}
            </div>
            {/* Central Hub */}
            <div style={{
              width: 160, height: 160, borderRadius: "50%",
              background: "radial-gradient(circle, rgba(94,196,232,0.15), transparent)",
              border: "2px solid rgba(94,196,232,0.3)",
              display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
            }}>
              <div style={{ fontSize: 28, marginBottom: 4 }}>◈</div>
              <div style={{ color: "#5EC4E8", fontWeight: 700, fontSize: 13, textAlign: "center" }}>RAP<br />API Gateway</div>
              <div style={{ color: "#5B8A9A", fontSize: 10, marginTop: 4 }}>REST + Webhooks</div>
            </div>
            {/* Right side */}
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {integrations.slice(5).map((int) => (
                <div key={int.name} style={{
                  display: "flex", alignItems: "center", gap: 8,
                  padding: "8px 14px", borderRadius: 8,
                  background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.1)",
                  color: "#B0C4D4", fontSize: 12,
                }}>
                  <span style={{ color: "#5EC4E8" }}>←</span>
                  <span>{int.icon}</span> {int.name}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Filter */}
      <div style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            style={{
              padding: "6px 14px", borderRadius: 20, fontSize: 12, fontWeight: 600,
              cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
              border: selectedCategory === cat ? "2px solid #2B7A9E" : "2px solid #E8EDF2",
              background: selectedCategory === cat ? "#EAF5FA" : "#FFF",
              color: selectedCategory === cat ? "#2B7A9E" : "#7A8FA0",
              textTransform: "capitalize",
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Integration Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 16 }}>
        {filtered.map((int) => (
          <div key={int.name} style={{
            background: "#FFF", borderRadius: 12, padding: 20,
            border: "1px solid #E8EDF2", display: "flex", gap: 16,
          }}>
            <div style={{
              width: 48, height: 48, borderRadius: 12, display: "flex", alignItems: "center",
              justifyContent: "center", fontSize: 24, background: "#F5F7FA", flexShrink: 0,
            }}>{int.icon}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
                <div style={{ fontWeight: 600, fontSize: 15, color: "#0F1923" }}>{int.name}</div>
                <span style={{
                  display: "inline-flex", alignItems: "center", gap: 4,
                  fontSize: 11, fontWeight: 600, padding: "3px 10px", borderRadius: 12,
                  background: int.status === "connected" ? "#E8F5EE" : int.status === "warning" ? "#FFF5E5" : "#EAF5FA",
                  color: int.status === "connected" ? "#2D8B5F" : int.status === "warning" ? "#C67D15" : "#2B7A9E",
                }}>
                  <span style={{
                    width: 6, height: 6, borderRadius: "50%",
                    background: int.status === "connected" ? "#2D8B5F" : int.status === "warning" ? "#C67D15" : "#2B7A9E",
                  }} />
                  {int.status}
                </span>
              </div>
              <div style={{ fontSize: 12, color: "#7A8FA0", marginBottom: 8 }}>{int.category} · Last sync: {int.lastSync}</div>
              <div style={{ fontSize: 12, color: "#5A6B7A", marginBottom: 10 }}>
                <span style={{ fontWeight: 500 }}>Data flow:</span> {int.dataFlow}
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{ flex: 1, height: 4, borderRadius: 2, background: "#F0F3F7", overflow: "hidden" }}>
                  <div style={{
                    width: `${int.health}%`, height: "100%", borderRadius: 2,
                    background: int.health > 95 ? "#2D8B5F" : int.health > 90 ? "#E8A838" : "#D14343",
                  }} />
                </div>
                <span style={{ fontSize: 11, fontWeight: 600, color: int.health > 95 ? "#2D8B5F" : "#C67D15" }}>{int.health}%</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function RoadmapPage() {
  const [sortBy, setSortBy] = useState("rice");

  const riceScore = (item) => (item.reach * item.impact * item.confidence) / item.effort;

  const sorted = [...roadmapItems].sort((a, b) => {
    if (sortBy === "rice") return riceScore(b) - riceScore(a);
    if (sortBy === "impact") return b.impact - a.impact;
    if (sortBy === "effort") return a.effort - b.effort;
    return 0;
  });

  const statusColor = {
    "in-progress": { bg: "#EAF5FA", text: "#2B7A9E", dot: "#2B7A9E" },
    planned: { bg: "#F0F3F7", text: "#5A6B7A", dot: "#7A8FA0" },
    discovery: { bg: "#FDF6E8", text: "#C67D15", dot: "#E8A838" },
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 32 }}>
        <div>
          <h1 style={{ fontSize: 26, fontWeight: 700, color: "#0F1923", margin: "0 0 4px", letterSpacing: -0.5 }}>Product Roadmap</h1>
          <p style={{ color: "#7A8FA0", margin: 0, fontSize: 14 }}>RICE-scored features for the 12-18 month horizon</p>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          {[
            { id: "rice", label: "RICE Score" },
            { id: "impact", label: "Impact" },
            { id: "effort", label: "Lowest Effort" },
          ].map((s) => (
            <button
              key={s.id}
              onClick={() => setSortBy(s.id)}
              style={{
                padding: "6px 14px", borderRadius: 8, fontSize: 12, fontWeight: 600, cursor: "pointer",
                border: sortBy === s.id ? "2px solid #2B7A9E" : "1px solid #E8EDF2",
                background: sortBy === s.id ? "#EAF5FA" : "#FFF",
                color: sortBy === s.id ? "#2B7A9E" : "#7A8FA0",
                fontFamily: "'DM Sans', sans-serif",
              }}
            >{s.label}</button>
          ))}
        </div>
      </div>

      {/* RICE Explanation */}
      <div style={{
        background: "linear-gradient(135deg, #EAF5FA, #F5F7FA)", borderRadius: 12, padding: 20, marginBottom: 24,
        border: "1px solid #D4E8F0",
      }}>
        <div style={{ display: "flex", gap: 32, justifyContent: "center" }}>
          {[
            { letter: "R", label: "Reach", desc: "Users impacted (1-10)" },
            { letter: "I", label: "Impact", desc: "Value per user (1-10)" },
            { letter: "C", label: "Confidence", desc: "Certainty level (1-10)" },
            { letter: "E", label: "Effort", desc: "Dev months (1-10)" },
          ].map((r) => (
            <div key={r.letter} style={{ textAlign: "center" }}>
              <div style={{ fontSize: 24, fontWeight: 800, color: "#2B7A9E", fontFamily: "'DM Sans', sans-serif" }}>{r.letter}</div>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#0F1923" }}>{r.label}</div>
              <div style={{ fontSize: 11, color: "#7A8FA0" }}>{r.desc}</div>
            </div>
          ))}
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 24, fontWeight: 800, color: "#0F1923", fontFamily: "'DM Sans', sans-serif" }}>=</div>
            <div style={{ fontSize: 13, fontWeight: 600, color: "#0F1923" }}>Score</div>
            <div style={{ fontSize: 11, color: "#7A8FA0" }}>(R×I×C)÷E</div>
          </div>
        </div>
      </div>

      {/* Roadmap Items */}
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {sorted.map((item, idx) => {
          const score = riceScore(item);
          const sc = statusColor[item.status];
          return (
            <div key={item.id} style={{
              background: "#FFF", borderRadius: 12, padding: "20px 24px",
              border: "1px solid #E8EDF2", display: "flex", gap: 20, alignItems: "flex-start",
            }}>
              {/* Rank */}
              <div style={{
                width: 36, height: 36, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center",
                background: idx < 3 ? "#0F1923" : "#F5F7FA",
                color: idx < 3 ? "#FFF" : "#7A8FA0",
                fontSize: 15, fontWeight: 700, flexShrink: 0,
              }}>
                {idx + 1}
              </div>
              {/* Content */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6, flexWrap: "wrap" }}>
                  <span style={{ fontWeight: 700, fontSize: 15, color: "#0F1923" }}>{item.feature}</span>
                  <span style={{
                    fontSize: 11, fontWeight: 600, padding: "2px 10px", borderRadius: 12,
                    background: sc.bg, color: sc.text,
                    display: "inline-flex", alignItems: "center", gap: 4,
                  }}>
                    <span style={{ width: 5, height: 5, borderRadius: "50%", background: sc.dot }} />
                    {item.status}
                  </span>
                  <span style={{ fontSize: 11, color: "#7A8FA0", background: "#F5F7FA", padding: "2px 8px", borderRadius: 6 }}>{item.quarter}</span>
                  {item.brand !== "all" && (
                    <span style={{ fontSize: 11, color: BRANDS[item.brand]?.color, fontWeight: 600 }}>
                      {BRANDS[item.brand]?.icon} {BRANDS[item.brand]?.name}
                    </span>
                  )}
                </div>
                <div style={{ fontSize: 13, color: "#5A6B7A", lineHeight: 1.5, marginBottom: 10 }}>{item.description}</div>
                {/* RICE Bars */}
                <div style={{ display: "flex", gap: 16 }}>
                  {[
                    { label: "R", val: item.reach, color: "#2B7A9E" },
                    { label: "I", val: item.impact, color: "#E85D3A" },
                    { label: "C", val: item.confidence, color: "#E8A838" },
                    { label: "E", val: item.effort, color: "#7A8FA0" },
                  ].map((r) => (
                    <div key={r.label} style={{ flex: 1 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}>
                        <span style={{ fontSize: 10, fontWeight: 600, color: "#7A8FA0" }}>{r.label}</span>
                        <span style={{ fontSize: 10, fontWeight: 700, color: "#0F1923" }}>{r.val}</span>
                      </div>
                      <div style={{ height: 4, borderRadius: 2, background: "#F0F3F7", overflow: "hidden" }}>
                        <div style={{ width: `${r.val * 10}%`, height: "100%", borderRadius: 2, background: r.color }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              {/* Score */}
              <div style={{
                textAlign: "center", flexShrink: 0, padding: "8px 16px",
                borderRadius: 10, background: score > 80 ? "#E8F5EE" : score > 50 ? "#EAF5FA" : "#F5F7FA",
              }}>
                <div style={{
                  fontSize: 22, fontWeight: 800, fontFamily: "'DM Sans', sans-serif",
                  color: score > 80 ? "#2D8B5F" : score > 50 ? "#2B7A9E" : "#5A6B7A",
                }}>
                  {score.toFixed(0)}
                </div>
                <div style={{ fontSize: 10, color: "#7A8FA0", fontWeight: 600 }}>RICE</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ============================================================
// MAIN APP
// ============================================================

export default function App() {
  const [activePage, setActivePage] = useState("dashboard");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Load Google Fonts
    const link = document.createElement("link");
    link.href = "https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;0,9..40,800;1,9..40,400&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);
  }, []);

  const pages = {
    dashboard: DashboardPage,
    operations: OperationsPage,
    integrations: IntegrationsPage,
    roadmap: RoadmapPage,
  };

  const PageComponent = pages[activePage];

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", background: "#F7F9FB", minHeight: "100vh" }}>
      <Sidebar active={activePage} onNavigate={setActivePage} />
      <main style={{
        marginLeft: 240, padding: "32px 40px",
        opacity: mounted ? 1 : 0, transition: "opacity 0.4s ease-out",
      }}>
        <PageComponent />
      </main>
    </div>
  );
}
