"use client";
import { useState, useEffect } from "react";
import { COUPONS, Icon, Button, Card, Input, Select, Modal, Badge } from "../../../components/admin/admin-elements";

const MarketingPage = () => {
  const [tab, setTab] = useState("coupons");
  const [coupons, setCoupons] = useState(COUPONS);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ code:"", type:"percentage", value:"", minCart:"", limit:"", expiry:"" });

  const abandoned = [
    { customer: "Marco Rossi", email: "marco@email.com", cart: "R 227.98", date: "2026-02-25", recovered: false },
    { customer: "Yuki Tanaka", email: "yuki@email.com", cart: "R 113.99", date: "2026-02-24", recovered: true },
    { customer: "Fatima Malik", email: "fatima@email.com", cart: "R 341.97", date: "2026-02-24", recovered: false },
  ];

  return (
    <div className="space-y-5">
      <h1 className="text-xl font-bold text-slate-800">Marketing</h1>

      <div className="flex gap-1 bg-slate-100 p-1 rounded-xl w-fit">
        {[["coupons","Coupons"],["abandoned","Abandoned Carts"],["email","Email"]].map(([v,l]) => (
          <button key={v} onClick={() => setTab(v)} className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all cursor-pointer ${tab===v?"bg-white text-slate-800 shadow-sm":"text-slate-500 hover:text-slate-700"}`}>{l}</button>
        ))}
      </div>

      {tab === "coupons" && (
        <div className="space-y-4">
          <div className="flex justify-end">
            <Button onClick={() => setModal(true)}><Icon d="M12 5v14M5 12h14" size={16} />New Coupon</Button>
          </div>
          <Card className="overflow-hidden">
            <table className="w-full">
              <thead className="bg-slate-50 border-b border-slate-100">
                <tr className="text-xs text-slate-400 uppercase tracking-wide">
                  {["Code","Type","Value","Min Cart","Uses / Limit","Expiry","Status"].map(h=><th key={h} className="text-left p-4 font-medium">{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {coupons.map(c => (
                  <tr key={c.id} className="border-b border-slate-50 hover:bg-slate-50/50">
                    <td className="p-4 font-mono text-sm font-bold text-violet-600">{c.code}</td>
                    <td className="p-4"><Badge color={c.type==="percentage"?"blue":"emerald"}>{c.type}</Badge></td>
                    <td className="p-4 text-sm font-semibold">{c.type==="percentage"?`${c.value}%`:`R ${c.value}`}</td>
                    <td className="p-4 text-sm text-slate-500">R {c.minCart}</td>
                    <td className="p-4 text-sm text-slate-600">{c.uses} / {c.limit}</td>
                    <td className="p-4 text-sm text-slate-500">{c.expiry}</td>
                    <td className="p-4"><span className={`text-xs px-2.5 py-1 rounded-full font-medium ${c.active?"bg-emerald-50 text-emerald-600":"bg-slate-100 text-slate-500"}`}>{c.active?"Active":"Inactive"}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        </div>
      )}

      {tab === "abandoned" && (
        <Card className="overflow-hidden">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr className="text-xs text-slate-400 uppercase tracking-wide">
                {["Customer","Email","Cart Value","Date","Status","Action"].map(h=><th key={h} className="text-left p-4 font-medium">{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {abandoned.map((a,i) => (
                <tr key={i} className="border-b border-slate-50 hover:bg-slate-50/50">
                  <td className="p-4 text-sm font-medium text-slate-700">{a.customer}</td>
                  <td className="p-4 text-sm text-slate-500">{a.email}</td>
                  <td className="p-4 text-sm font-semibold text-slate-700">{a.cart}</td>
                  <td className="p-4 text-sm text-slate-400">{a.date}</td>
                  <td className="p-4"><Badge color={a.recovered?"emerald":"amber"}>{a.recovered?"Recovered":"Pending"}</Badge></td>
                  <td className="p-4">{!a.recovered && <Button variant="secondary" size="sm"><Icon d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2zM22 6l-10 7L2 6" size={13} />Send Recovery</Button>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}

      {tab === "email" && (
        <Card className="p-6">
          <div className="space-y-4 max-w-lg">
            <div className="p-4 bg-violet-50 border border-violet-100 rounded-xl text-sm text-violet-700">
              Connect your email service provider (e.g., Mailchimp, Resend) to manage campaigns.
            </div>
            <div className="space-y-1">
              <p className="text-sm font-medium text-slate-600">Total Subscribers</p>
              <p className="text-3xl font-bold text-slate-800">1,234</p>
            </div>
            <Button variant="secondary"><Icon d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2zM22 6l-10 7L2 6" size={15} />Export CSV</Button>
          </div>
        </Card>
      )}

      {modal && (
        <Modal title="New Coupon" onClose={() => setModal(false)}>
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2"><Input label="Coupon Code" value={form.code} onChange={e=>setForm(f=>({...f,code:e.target.value}))} placeholder="SAVE20" /></div>
            <Select label="Type" value={form.type} onChange={e=>setForm(f=>({...f,type:e.target.value}))} options={[{value:"percentage",label:"Percentage %"},{value:"fixed",label:"Fixed Amount R"}]} />
            <Input label={form.type==="percentage"?"Discount %":"Discount (R)"} type="number" value={form.value} onChange={e=>setForm(f=>({...f,value:e.target.value}))} />
            <Input label="Min Cart (R)" type="number" value={form.minCart} onChange={e=>setForm(f=>({...f,minCart:e.target.value}))} />
            <Input label="Usage Limit" type="number" value={form.limit} onChange={e=>setForm(f=>({...f,limit:e.target.value}))} />
            <div className="col-span-2"><Input label="Expiry Date" type="date" value={form.expiry} onChange={e=>setForm(f=>({...f,expiry:e.target.value}))} /></div>
          </div>
          <div className="flex justify-end gap-3 mt-5">
            <Button variant="secondary" onClick={() => setModal(false)}>Cancel</Button>
            <Button onClick={() => { setCoupons(prev=>[...prev,{id:Date.now(),...form,uses:0,active:true,value:parseFloat(form.value)||0,minCart:parseFloat(form.minCart)||0,limit:parseInt(form.limit)||100}]); setModal(false); }}>Create Coupon</Button>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default MarketingPage;