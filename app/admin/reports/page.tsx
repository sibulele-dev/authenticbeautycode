"use client";
import { useState, useEffect } from "react";
import { PRODUCTS, Icon, StatCard, Card } from "../../../components/admin/admin-elements";

const ReportsPage = () => {
  const salesData = [
    { date: "Feb 20", revenue: 2100, orders: 11 },
    { date: "Feb 21", revenue: 3400, orders: 17 },
    { date: "Feb 22", revenue: 1900, orders: 10 },
    { date: "Feb 23", revenue: 4200, orders: 21 },
    { date: "Feb 24", revenue: 3800, orders: 19 },
    { date: "Feb 25", revenue: 2700, orders: 13 },
    { date: "Feb 26", revenue: 3100, orders: 14 },
  ];
  const maxRev = Math.max(...salesData.map(d => d.revenue));

  const topProducts = PRODUCTS.sort((a,b) => b.views - a.views).slice(0, 5);

  return (
    <div className="space-y-5">
      <h1 className="text-xl font-bold text-slate-800">Reports</h1>

      <div className="grid grid-cols-4 gap-4">
        <StatCard label="Sales (30d)" value="R 74,210" icon="reports" color="violet" trend={12.4} />
        <StatCard label="Top Product" value="Cashmere Blazer" sub="14,012 views" icon="star" color="amber" />
        <StatCard label="Return Rate" value="2.1%" icon="refresh" color="blue" trend={-0.3} />
        <StatCard label="Profit Est." value="R 31,240" sub="~42% margin" icon="trendUp" color="emerald" trend={8.7} />
      </div>

      <Card className="p-5">
        <h3 className="font-semibold text-slate-700 mb-4">Revenue — Last 7 Days</h3>
        <div className="flex items-end gap-3 h-36">
          {salesData.map((d, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-2">
              <span className="text-xs text-slate-400">R{(d.revenue/1000).toFixed(1)}k</span>
              <div className="w-full rounded-t-xl bg-violet-100 relative overflow-hidden" style={{ height: `${(d.revenue / maxRev) * 100}%` }}>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-violet-600 to-violet-400 rounded-t-xl" style={{ height: "70%" }} />
              </div>
              <span className="text-xs text-slate-400">{d.date.split(" ")[1]}</span>
            </div>
          ))}
        </div>
      </Card>

      <div className="grid grid-cols-2 gap-5">
        <Card className="p-5">
          <h3 className="font-semibold text-slate-700 mb-4">Top Products by Views</h3>
          <div className="space-y-3">
            {topProducts.map((p, i) => (
              <div key={p.id} className="flex items-center gap-3">
                <span className="w-5 text-sm font-bold text-slate-400">{i+1}</span>
                <img src={p.image} alt="" className="w-8 h-8 rounded-lg object-cover" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-700 truncate">{p.name}</p>
                  <div className="h-1.5 bg-slate-100 rounded-full mt-1 overflow-hidden">
                    <div className="h-full bg-violet-400 rounded-full" style={{ width: `${(p.views / topProducts[0].views) * 100}%` }} />
                  </div>
                </div>
                <span className="text-sm font-medium text-slate-600">{p.views.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-5">
          <h3 className="font-semibold text-slate-700 mb-4">Sales by Category</h3>
          <div className="space-y-3">
            {[["Jackets", 68, "violet"],["Sportswear", 22, "blue"],["Ski", 10, "emerald"]].map(([cat, pct, color]) => (
              <div key={cat}>
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="text-slate-600">{cat}</span>
                  <span className="font-semibold text-slate-700">{pct}%</span>
                </div>
                <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                  <div className={`h-full rounded-full bg-${color}-500`} style={{ width: `${pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default ReportsPage;