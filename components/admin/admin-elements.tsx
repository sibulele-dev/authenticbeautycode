"use client";

import { useState, useEffect } from "react";

// ─── Icons (inline SVG components) ───────────────────────────────────────────
export const Icon = ({ d, size = 18, stroke = "currentColor", fill = "none", ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke={stroke} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" {...p}>
    {typeof d === "string" ? <path d={d} /> : d}
  </svg>
);

export const icons = {
  dashboard: "M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z",
  orders: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2",
  customers: "M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8zM23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75",
  products: "M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4",
  marketing: "M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5",
  reports: "M18 20V10M12 20V4M6 20v-6",
  settings: "M12 15a3 3 0 100-6 3 3 0 000 6z M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-2 2 2 2 0 01-2-2v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 01-2-2 2 2 0 012-2h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 012-2 2 2 0 012 2v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 012 2 2 2 0 01-2 2h-.09a1.65 1.65 0 00-1.51 1z",
  plus: "M12 5v14M5 12h14",
  edit: "M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z",
  trash: "M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a1 1 0 011-1h4a1 1 0 011 1v2",
  search: "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0",
  filter: "M22 3H2l8 9.46V19l4 2v-8.54L22 3z",
  chevDown: "M6 9l6 6 6-6",
  chevLeft: "M15 18l-6-6 6-6",
  chevRight: "M9 18l6-6-6-6",
  bell: "M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0",
  refresh: "M23 4v6h-6M1 20v-6h6M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15",
  user: "M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 11a4 4 0 100-8 4 4 0 000 8z",
  package: "M16.5 9.4l-9-5.19M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 002 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16zM3.27 6.96L12 12.01l8.73-5.05M12 22.08V12",
  trendUp: "M23 6l-9.5 9.5-5-5L1 18M17 6h6v6",
  trendDown: "M23 18l-9.5-9.5-5 5L1 6M17 18h6v-6",
  tag: "M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82zM7 7h.01",
  truck: "M1 3h15v13H1zM16 8h4l3 3v5h-7V8zM5.5 21a2.5 2.5 0 100-5 2.5 2.5 0 000 5zM18.5 21a2.5 2.5 0 100-5 2.5 2.5 0 000 5z",
  creditCard: "M1 4h22v16H1zM1 10h22",
  inventory: "M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18",
  mail: "M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2zM22 6l-10 7L2 6",
  discount: "M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5",
  cart: "M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4zM3 6h18M16 10a4 4 0 01-8 0",
  eye: "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8zM12 9a3 3 0 100 6 3 3 0 000-6z",
  close: "M18 6L6 18M6 6l12 12",
  check: "M20 6L9 17l-5-5",
  info: "M12 8v4M12 16h.01M22 12a10 10 0 11-20 0 10 10 0 0120 0",
  menu: "M3 12h18M3 6h18M3 18h18",
  star: "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z",
  zap: "M13 2L3 14h9l-1 8 10-12h-9l1-8z",
};

// ─── Color helpers ────────────────────────────────────────────────────────────
export const statusColor = (s) => ({
  Active: "bg-emerald-50 text-emerald-600",
  Draft: "bg-slate-100 text-slate-500",
  Pending: "bg-amber-50 text-amber-600",
  Paid: "bg-emerald-50 text-emerald-600",
  Shipped: "bg-blue-50 text-blue-600",
  Delivered: "bg-purple-50 text-purple-600",
  Cancelled: "bg-red-50 text-red-500",
  Refunded: "bg-pink-50 text-pink-600",
}[s] || "bg-slate-100 text-slate-500");

// ─── Mock Data ────────────────────────────────────────────────────────────────
export const PRODUCTS = [
  { id: 1, name: "Gabriela Cashmere Blazer", sku: "T14116", price: 113.99, comparePrice: 149.99, category: "Jackets", status: "Active", stock: 132, views: 14012, products: 1113, image: "https://images.unsplash.com/photo-1594938298603-c8148c4b4057?w=60&h=60&fit=crop", tags: ["luxury", "cashmere"], weight: 0.8 },
  { id: 2, name: "Loewe Blend Jacket - Blue", sku: "T14117", price: 113.99, comparePrice: 159.99, category: "Jackets", status: "Active", stock: 721, views: 13212, products: 721, image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=60&h=60&fit=crop", tags: ["blend", "blue"], weight: 0.9 },
  { id: 3, name: "Sandro - Jacket - Black", sku: "T14118", price: 113.99, comparePrice: 139.99, category: "Jackets", status: "Active", stock: 407, views: 8201, products: 407, image: "https://images.unsplash.com/photo-1543076447-215ad9ba6923?w=60&h=60&fit=crop", tags: ["black", "classic"], weight: 1.0 },
  { id: 4, name: "Adidas By Stella McCartney", sku: "T14119", price: 113.99, comparePrice: 129.99, category: "Sportswear", status: "Active", stock: 1203, views: 1002, products: 1203, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=60&h=60&fit=crop", tags: ["sport", "collab"], weight: 0.5 },
  { id: 5, name: "Meteo Hooded Wool Jacket", sku: "T14120", price: 113.99, comparePrice: 149.99, category: "Jackets", status: "Draft", stock: 8, views: 807, products: 306, image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=60&h=60&fit=crop", tags: ["wool", "hood"], weight: 1.1 },
  { id: 6, name: "Hida Down Ski Jacket - Red", sku: "T14121", price: 113.99, comparePrice: 189.99, category: "Ski", status: "Active", stock: 201, views: 406, products: 201, image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=60&h=60&fit=crop", tags: ["ski", "down", "red"], weight: 1.3 },
  { id: 7, name: "Dolce & Gabbana Trench", sku: "T14122", price: 113.99, comparePrice: 249.99, category: "Jackets", status: "Active", stock: 4, views: 204, products: 108, image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=60&h=60&fit=crop", tags: ["luxury", "trench"], weight: 1.2 },
];

export const ORDERS = [
  { id: "#ORD-4521", customer: "Estiaq Noor", email: "estiaq@email.com", date: "2026-02-26", total: 348.97, status: "Paid", items: 3, tracking: "SA123456789" },
  { id: "#ORD-4520", customer: "Sarah Mitchell", email: "sarah@email.com", date: "2026-02-25", total: 113.99, status: "Shipped", items: 1, tracking: "SA987654321" },
  { id: "#ORD-4519", customer: "James Okafor", email: "james@email.com", date: "2026-02-25", total: 227.98, status: "Pending", items: 2, tracking: "" },
  { id: "#ORD-4518", customer: "Amara Dlamini", email: "amara@email.com", date: "2026-02-24", total: 113.99, status: "Delivered", items: 1, tracking: "SA111222333" },
  { id: "#ORD-4517", customer: "Luca Ferrari", email: "luca@email.com", date: "2026-02-24", total: 493.96, status: "Cancelled", items: 4, tracking: "" },
  { id: "#ORD-4516", customer: "Priya Sharma", email: "priya@email.com", date: "2026-02-23", total: 113.99, status: "Refunded", items: 1, tracking: "SA444555666" },
];

export const CUSTOMERS = [
  { id: 1, name: "Estiaq Noor", email: "estiaq@email.com", phone: "+27 81 234 5678", joined: "2024-01-15", orders: 12, ltv: 1428.88, status: "VIP", flagged: false },
  { id: 2, name: "Sarah Mitchell", email: "sarah@email.com", phone: "+27 82 345 6789", joined: "2024-03-20", orders: 5, ltv: 569.95, status: "Regular", flagged: false },
  { id: 3, name: "James Okafor", email: "james@email.com", phone: "+27 83 456 7890", joined: "2025-07-10", orders: 2, ltv: 227.98, status: "New", flagged: false },
  { id: 4, name: "Amara Dlamini", email: "amara@email.com", phone: "+27 71 567 8901", joined: "2023-11-05", orders: 28, ltv: 3191.72, status: "VIP", flagged: false },
  { id: 5, name: "Luca Ferrari", email: "luca@email.com", phone: "+27 72 678 9012", joined: "2025-01-22", orders: 1, ltv: 0, status: "Flagged", flagged: true },
];

export const COUPONS = [
  { id: 1, code: "WELCOME20", type: "percentage", value: 20, minCart: 100, uses: 143, limit: 500, expiry: "2026-06-30", active: true },
  { id: 2, code: "FLAT50OFF", type: "fixed", value: 50, minCart: 200, uses: 89, limit: 100, expiry: "2026-03-31", active: true },
  { id: 3, code: "VIP2026", type: "percentage", value: 30, minCart: 0, uses: 12, limit: 50, expiry: "2026-12-31", active: true },
];

// ─── Reusable Components ──────────────────────────────────────────────────────
export const Badge = ({ children, color = "slate" }) => {
  const map = { emerald: "bg-emerald-50 text-emerald-600", amber: "bg-amber-50 text-amber-600", blue: "bg-blue-50 text-blue-600", red: "bg-red-50 text-red-500", purple: "bg-purple-50 text-purple-600", violet: "bg-violet-100 text-violet-700", slate: "bg-slate-100 text-slate-500", pink: "bg-pink-50 text-pink-600" };
  return <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${map[color] || map.slate}`}>{children}</span>;
};

export const Card = ({ children, className = "" }) => <div className={`bg-white rounded-2xl border border-slate-100 shadow-sm ${className}`}>{children}</div>;

export const Button = ({ children, variant = "primary", size = "md", onClick, className = "", disabled = false }) => {
  const v = {
    primary: "bg-violet-600 hover:bg-violet-700 text-white shadow-sm",
    secondary: "bg-white hover:bg-slate-50 text-slate-700 border border-slate-200",
    danger: "bg-red-500 hover:bg-red-600 text-white",
    ghost: "hover:bg-slate-100 text-slate-600",
    success: "bg-emerald-500 hover:bg-emerald-600 text-white",
  };
  const s = { sm: "px-3 py-1.5 text-xs", md: "px-4 py-2 text-sm", lg: "px-6 py-2.5 text-sm" };
  return <button disabled={disabled} onClick={onClick} className={`inline-flex items-center gap-1.5 font-medium rounded-xl transition-all ${v[variant]} ${s[size]} ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"} ${className}`}>{children}</button>;
};

export const Input = ({ label, ...props }) => (
  <div className="flex flex-col gap-1">
    {label && <label className="text-xs font-medium text-slate-500 uppercase tracking-wide">{label}</label>}
    <input {...props} className={`px-3 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-violet-300 focus:border-transparent transition-all ${props.className || ""}`} />
  </div>
);

export const Select = ({ label, options, value, onChange }) => (
  <div className="flex flex-col gap-1">
    {label && <label className="text-xs font-medium text-slate-500 uppercase tracking-wide">{label}</label>}
    <select value={value} onChange={onChange} className="px-3 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-violet-300 bg-white appearance-none cursor-pointer">
      {options.map(o => <option key={o.value || o} value={o.value || o}>{o.label || o}</option>)}
    </select>
  </div>
);

export const StatCard = ({ label, value, sub, icon, trend, color = "violet" }) => {
  const colors = { violet: "bg-violet-100 text-violet-600", emerald: "bg-emerald-100 text-emerald-600", blue: "bg-blue-100 text-blue-600", amber: "bg-amber-100 text-amber-600" };
  return (
    <Card className="p-5">
      <div className="flex items-start justify-between mb-3">
        <div className={`p-2.5 rounded-xl ${colors[color]}`}><Icon d={icons[icon] || icons.dashboard} size={20} /></div>
        {trend !== undefined && <span className={`text-xs font-medium flex items-center gap-1 ${trend >= 0 ? "text-emerald-600" : "text-red-500"}`}><Icon d={trend >= 0 ? icons.trendUp : icons.trendDown} size={13} />{Math.abs(trend)}%</span>}
      </div>
      <p className="text-2xl font-bold text-slate-800 tracking-tight">{value}</p>
      <p className="text-sm text-slate-500 mt-0.5">{label}</p>
      {sub && <p className="text-xs text-slate-400 mt-1">{sub}</p>}
    </Card>
  );
};

export const Modal = ({ title, children, onClose }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
    <Card className="w-full max-w-2xl max-h-[85vh] overflow-y-auto">
      <div className="flex items-center justify-between p-5 border-b border-slate-100">
        <h2 className="font-semibold text-slate-800">{title}</h2>
        <button onClick={onClose} className="p-1 rounded-lg hover:bg-slate-100 cursor-pointer"><Icon d={icons.close} size={18} /></button>
      </div>
      <div className="p-5">{children}</div>
    </Card>
  </div>
);

export const Pagination = ({ page, total, perPage, onChange }) => {
  const pages = Math.ceil(total / perPage);
  if (pages <= 1) return null;
  return (
    <div className="flex items-center justify-center gap-1 pt-4">
      <button onClick={() => onChange(Math.max(1, page - 1))} className="p-1.5 rounded-lg hover:bg-slate-100 disabled:opacity-30 cursor-pointer" disabled={page === 1}><Icon d={icons.chevLeft} size={16} /></button>
      {Array.from({ length: Math.min(pages, 7) }, (_, i) => i + 1).map(p => (
        <button key={p} onClick={() => onChange(p)} className={`w-8 h-8 rounded-xl text-sm font-medium cursor-pointer ${page === p ? "bg-violet-600 text-white" : "hover:bg-slate-100 text-slate-600"}`}>{p}</button>
      ))}
      <button onClick={() => onChange(Math.min(pages, page + 1))} className="p-1.5 rounded-lg hover:bg-slate-100 disabled:opacity-30 cursor-pointer" disabled={page === pages}><Icon d={icons.chevRight} size={16} /></button>
    </div>
  );
};
