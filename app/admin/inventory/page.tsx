"use client";
import { useState, useEffect } from "react";
import { PRODUCTS, Icon, Card, StatCard, Badge } from "../../../components/admin/admin-elements";

const InventoryPage = () => {
  const [stocks, setStocks] = useState(PRODUCTS.map(p => ({ ...p, restock: "", movement: [{ type: "Initial", qty: p.stock, date: "2026-01-01" }] })));

  const updateStock = (id, delta) => setStocks(prev => prev.map(p => p.id === id ? { ...p, stock: Math.max(0, p.stock + delta), movement: [...p.movement, { type: delta > 0 ? "Restock" : "Adjustment", qty: delta, date: new Date().toISOString().split("T")[0] }] } : p));

  const totalValue = stocks.reduce((s, p) => s + p.stock * p.price, 0);

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-slate-800">Inventory</h1>
        <div className="flex gap-3 text-sm">
          <div className="px-4 py-2 bg-emerald-50 text-emerald-700 rounded-xl font-medium">Stock Value: R {totalValue.toFixed(2)}</div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <StatCard label="Total SKUs" value={stocks.length} icon="package" color="violet" />
        <StatCard label="Low Stock Items" value={stocks.filter(p=>p.stock<=10).length} icon="info" color="amber" />
        <StatCard label="Out of Stock" value={stocks.filter(p=>p.stock===0).length} icon="close" color="violet" />
      </div>

      <Card className="overflow-hidden">
        <table className="w-full">
          <thead className="bg-slate-50 border-b border-slate-100">
            <tr className="text-xs text-slate-400 uppercase tracking-wide">
              {["Product","SKU","Stock","Status","Restock Date","Adjust"].map(h=><th key={h} className="text-left p-4 font-medium">{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {stocks.map(p => (
              <tr key={p.id} className="border-b border-slate-50 hover:bg-slate-50/50">
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <img src={p.image} alt={p.name} className="w-8 h-8 rounded-lg object-cover" />
                    <span className="text-sm font-medium text-slate-700">{p.name}</span>
                  </div>
                </td>
                <td className="p-4 font-mono text-sm text-slate-500">{p.sku}</td>
                <td className="p-4 text-sm font-bold text-slate-700">{p.stock}</td>
                <td className="p-4"><Badge color={p.stock===0?"red":p.stock<=10?"amber":p.stock<=50?"blue":"emerald"}>{p.stock===0?"Out of stock":p.stock<=10?"Low stock":p.stock<=50?"Medium":"In stock"}</Badge></td>
                <td className="p-4"><input type="date" className="text-sm px-2 py-1 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-300" /></td>
                <td className="p-4">
                  <div className="flex items-center gap-1">
                    <button onClick={() => updateStock(p.id, -1)} className="w-7 h-7 rounded-lg border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-100 cursor-pointer font-bold text-lg leading-none">-</button>
                    <span className="w-10 text-center text-sm font-medium">{p.stock}</span>
                    <button onClick={() => updateStock(p.id, 1)} className="w-7 h-7 rounded-lg bg-violet-100 border border-violet-200 flex items-center justify-center text-violet-600 hover:bg-violet-200 cursor-pointer font-bold text-lg leading-none">+</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
};

export default InventoryPage;