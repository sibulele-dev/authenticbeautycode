"use client";
import { useState, useEffect, useCallback } from "react";
import { orderService } from "../../../lib/order.service";
import { Order } from "@/types/order";
import { Icon, Card, statusColor, Pagination, Button } from "../../../components/admin/admin-elements";
import { toast } from "sonner";

const OrdersPage = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [paginationMeta, setPaginationMeta] = useState({ total: 0, per_page: 10, current_page: 1 });
  
  const [selected, setSelected] = useState<Order | null>(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const fetchOrders = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = {
        page: paginationMeta.current_page,
        search: search || undefined,
        status: statusFilter !== "All" ? statusFilter : undefined,
      };
      const response = await orderService.getOrders(params);
      setOrders(response.data);
      setPaginationMeta({ total: response.meta.total, per_page: response.meta.per_page, current_page: response.meta.current_page });
    } catch (err) {
      setError("Failed to fetch orders.");
      toast.error("Failed to fetch orders.");
    } finally {
      setLoading(false);
    }
  }, [paginationMeta.current_page, search, statusFilter]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchOrders();
    }, 500); // Debounce search
    return () => clearTimeout(timer);
  }, [fetchOrders]);
  
  const handleStatusUpdate = async (id: string, status: string) => {
    try {
      await orderService.updateOrderStatus(id, status);
      toast.success("Order status updated!");
      fetchOrders(); // Refetch
      if (selected?.id === id) {
        setSelected(prev => prev ? { ...prev, status } : null);
      }
    } catch (error) {
      toast.error("Failed to update order status.");
    }
  };
  
  const handlePageChange = (newPage: number) => {
    setPaginationMeta(prev => ({ ...prev, current_page: newPage }));
  };

  const ORDER_STATUSES = ["Pending","Paid","Shipped","Delivered","Cancelled","Refunded"];

  return (
    <div className="space-y-5">
      <h1 className="text-xl font-bold text-slate-800">Orders</h1>

      <div className="flex gap-3 flex-wrap">
        <div className="relative flex-1 min-w-48">
          <Icon d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0" size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search orders..." className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-violet-300" />
        </div>
        <select value={statusFilter} onChange={e=>setStatusFilter(e.target.value)} className="px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white cursor-pointer">
          {["All", ...ORDER_STATUSES].map(s=><option key={s} value={s.toLowerCase()}>{s}</option>)}
        </select>
      </div>

      <div className="grid grid-cols-3 gap-5">
        <Card className="col-span-2 overflow-hidden">
          {loading ? (
            <div className="text-center p-10">Loading...</div>
          ) : error ? (
            <div className="text-center p-10 text-red-500">{error}</div>
          ) : (
            <>
            <table className="w-full">
              <thead className="bg-slate-50 border-b border-slate-100">
                <tr className="text-xs text-slate-400 uppercase tracking-wide">
                  {["Order","Customer","Date","Total","Items","Status","Action"].map(h=><th key={h} className="text-left p-4 font-medium">{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {orders.map(o => (
                  <tr key={o.id} onClick={() => setSelected(o)} className={`border-b border-slate-50 hover:bg-slate-50/50 transition-colors cursor-pointer ${selected?.id===o.id?"bg-violet-50/50":""}`}>
                    <td className="p-4 text-sm font-semibold text-violet-600">#{o.id.substring(0, 8)}</td>
                    <td className="p-4 text-sm text-slate-600">{o.customer_name || 'N/A'}</td>
                    <td className="p-4 text-sm text-slate-400">{new Date(o.created_at).toLocaleDateString()}</td>
                    <td className="p-4 text-sm font-semibold">R {Number(o.total_amount).toFixed(2)}</td>
                    <td className="p-4 text-sm text-slate-500">{o.items.length}</td>
                    <td className="p-4"><span className={`capitalize text-xs px-2.5 py-1 rounded-full font-medium ${statusColor(o.status)}`}>{o.status}</span></td>
                    <td className="p-4">
                      <select value={o.status} onChange={e=>{e.stopPropagation();handleStatusUpdate(o.id,e.target.value)}} onClick={e=>e.stopPropagation()} className="capitalize text-xs px-2 py-1 rounded-lg border border-slate-200 bg-white cursor-pointer">
                        {ORDER_STATUSES.map(s=><option key={s} value={s.toLowerCase()}>{s}</option>)}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="p-4 border-t border-slate-100">
              <Pagination page={paginationMeta.current_page} total={paginationMeta.total} perPage={paginationMeta.per_page} onChange={handlePageChange} />
            </div>
            </>
          )}
        </Card>

        <Card className="p-5">
          {selected ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-slate-800">#{selected.id.substring(0,8)}</h3>
                <span className={`capitalize text-xs px-2.5 py-1 rounded-full font-medium ${statusColor(selected.status)}`}>{selected.status}</span>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-slate-500">Customer</span><span className="font-medium text-slate-700">{selected.customer_name || 'N/A'}</span></div>
                <div className="flex justify-between"><span className="text-slate-500">Email</span><span className="text-slate-600 text-xs">{selected.customer_email || 'N/A'}</span></div>
                <div className="flex justify-between"><span className="text-slate-500">Date</span><span className="text-slate-600">{new Date(selected.created_at).toLocaleDateString()}</span></div>
                <div className="flex justify-between"><span className="text-slate-500">Items</span><span className="text-slate-600">{selected.items.length}</span></div>
                <div className="flex justify-between border-t border-slate-100 pt-2"><span className="font-semibold text-slate-700">Total</span><span className="font-bold text-slate-800">R {Number(selected.total_amount).toFixed(2)}</span></div>
              </div>
              <div className="space-y-2">
                <h4 className="text-xs text-slate-400 uppercase font-medium">Items</h4>
                {selected.items.map(item => (
                  <div key={item.id} className="flex justify-between text-xs">
                    <span>{item.product_name} x {item.quantity}</span>
                    <span>R {(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <div className="flex flex-col gap-2 pt-2 border-t border-slate-100">
                <Button variant="secondary" size="sm"><Icon d="M1 4h22v16H1zM1 10h22" size={13} />Print Invoice</Button>
                {selected.status === "paid" && <Button variant="danger" size="sm"><Icon d="M23 4v6h-6M1 20v-6h6M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15" size={13} />Refund Order</Button>}
              </div>
            </div>
          ) : <div className="text-center py-12 text-slate-400 text-sm">Click an order to view details</div>}
        </Card>
      </div>
    </div>
  );
};

export default OrdersPage;