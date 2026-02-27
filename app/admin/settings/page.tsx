"use client";
import { useState, useEffect } from "react";
import { Icon, Card, Button, Input, Select, Badge } from "../../../components/admin/admin-elements";

const SettingsPage = () => {
  const [tab, setTab] = useState("store");
  const [store, setStore] = useState({ name: "Shodai Store", email: "admin@shodai.co.za", currency: "ZAR", vatEnabled: true, vatRate: "15", country: "South Africa", timezone: "Africa/Johannesburg" });

  return (
    <div className="space-y-5">
      <h1 className="text-xl font-bold text-slate-800">Settings</h1>
      <div className="flex gap-1 bg-slate-100 p-1 rounded-xl w-fit">
        {[["store","Store"],["tax","Tax & VAT"],["roles","Roles"],["api","API Keys"]].map(([v,l]) => (
          <button key={v} onClick={() => setTab(v)} className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all cursor-pointer ${tab===v?"bg-white text-slate-800 shadow-sm":"text-slate-500 hover:text-slate-700"}`}>{l}</button>
        ))}
      </div>

      {tab === "store" && (
        <Card className="p-6 max-w-lg">
          <div className="space-y-4">
            <div className="flex items-center gap-4 pb-4 border-b border-slate-100">
              <div className="w-14 h-14 rounded-2xl bg-violet-600 flex items-center justify-center text-white font-black text-xl">S</div>
              <Button variant="secondary" size="sm">Change Logo</Button>
            </div>
            <Input label="Store Name" value={store.name} onChange={e=>setStore(f=>({...f,name:e.target.value}))} />
            <Input label="Contact Email" value={store.email} onChange={e=>setStore(f=>({...f,email:e.target.value}))} />
            <Select label="Currency" value={store.currency} onChange={e=>setStore(f=>({...f,currency:e.target.value}))} options={[{value:"ZAR",label:"ZAR — South African Rand"},{value:"USD",label:"USD — US Dollar"},{value:"EUR",label:"EUR — Euro"}]} />
            <Input label="Country" value={store.country} onChange={e=>setStore(f=>({...f,country:e.target.value}))} />
            <Button>Save Changes</Button>
          </div>
        </Card>
      )}

      {tab === "tax" && (
        <Card className="p-6 max-w-lg">
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
              <div>
                <p className="font-medium text-slate-700">Enable VAT</p>
                <p className="text-sm text-slate-400 mt-0.5">South Africa — 15% VAT required if turnover {">"} R1M/yr</p>
              </div>
              <button onClick={() => setStore(f=>({...f,vatEnabled:!f.vatEnabled}))} className={`w-12 h-6 rounded-full transition-colors cursor-pointer ${store.vatEnabled?"bg-violet-500":"bg-slate-300"} relative`}>
                <span className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-transform ${store.vatEnabled?"left-7":"left-1"}`} />
              </button>
            </div>
            {store.vatEnabled && <Input label="VAT Rate (%)" type="number" value={store.vatRate} onChange={e=>setStore(f=>({...f,vatRate:e.target.value}))} />}
            <div className="p-3 bg-amber-50 border border-amber-100 rounded-xl text-sm text-amber-700">
              ⚠️ Consult a tax advisor for VAT registration requirements in South Africa.
            </div>
            <Button>Save Tax Settings</Button>
          </div>
        </Card>
      )}

      {tab === "roles" && (
        <Card className="p-6">
          <div className="space-y-3 max-w-lg">
            {[["Admin","Full access to all features","violet"],["Manager","Products, Orders, Customers","blue"],["Support","Orders, Customers (read)","emerald"],["Viewer","Read-only access","slate"]].map(([role, desc, color]) => (
              <div key={role} className="flex items-center justify-between p-3 border border-slate-100 rounded-xl">
                <div>
                  <p className="text-sm font-medium text-slate-700">{role}</p>
                  <p className="text-xs text-slate-400">{desc}</p>
                </div>
                <Badge color={color}>{color === "violet" ? "You" : "Configurable"}</Badge>
              </div>
            ))}
          </div>
        </Card>
      )}

      {tab === "api" && (
        <Card className="p-6 max-w-lg">
          <div className="space-y-4">
            <div className="p-3 bg-slate-50 rounded-xl font-mono text-sm text-slate-600 flex items-center justify-between">
              <span>sk_live_••••••••••••••••••••••••</span>
              <Button variant="ghost" size="sm"><Icon d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8zM12 9a3 3 0 100 6 3 3 0 000-6z" size={14} />Reveal</Button>
            </div>
            <Button variant="secondary"><Icon d="M23 4v6h-6M1 20v-6h6M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15" size={14} />Regenerate API Key</Button>
            <p className="text-xs text-slate-400">Keep your API key secret. Never expose it in client-side code.</p>
          </div>
        </Card>
      )}
    </div>
  );
};

export default SettingsPage;