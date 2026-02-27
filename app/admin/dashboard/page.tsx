"use client";
import { useState, useEffect } from "react";
import { Icon, StatCard, Card, statusColor, Badge } from "../../../components/admin/admin-elements";
import { userService } from "../../../lib/user.service";
import { orderService } from "../../../lib/order.service";
import { productService } from "../../../lib/product.service";
import { Order } from "@/types/order";
import { useAuthStore } from "../../../context/AuthContext";
import { Product } from "@/types/Product";

const DashboardPage = () => {
  const { user } = useAuthStore.getState();
  const [stats, setStats] = useState<any>(null);
  const [recentOrders, setRecentOrders] = useState<Order[]>([]);
  const [lowStock, setLowStock] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchDashboardData = async () => {
      setLoading(true);
      setError(null);
      try {
        const [statsData, ordersData, lowStockData] = await Promise.all([
          userService.getDashboardStats(),
          orderService.getOrders({ limit: 5, sort: 'created_at:desc' }),
          productService.getProducts({ low_stock: true, limit: 5 })
        ]);
        
        setStats(statsData);
        setRecentOrders(ordersData.data);
        setLowStock(lowStockData.data);

      } catch (err) {
        setError("Failed to fetch dashboard data.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const miniChart = [40, 65, 45, 80, 72, 90, 85];

  const aov = stats && stats.totalOrders > 0 ? (stats.totalRevenue / stats.totalOrders) : 0;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-800">Dashboard</h1>
          <p className="text-sm text-slate-400 mt-0.5">Welcome back, {user?.name || 'User'} 👋</p>
        </div>
      </div>
      
      {loading ? <div className="text-center p-10">Loading...</div> : error ? <div className="text-center p-10 text-red-500">{error}</div> :
      <>
        <div className="grid grid-cols-4 gap-4">
          <StatCard label="Total Revenue" value={`R ${Number(stats?.totalRevenue || 0).toLocaleString()}`} sub="All time" icon="reports" color="violet" />
          <StatCard label="Orders" value={stats?.totalOrders || 0} sub="All time" icon="orders" color="blue" />
          <StatCard label="Avg. Order Value" value={`R ${aov.toFixed(2)}`} sub="Per order" icon="creditCard" color="emerald" />
          <StatCard label="Total Users" value={stats?.totalUsers || 0} sub="All time" icon="customers" color="amber" />
        </div>

        <div className="grid grid-cols-3 gap-4">
          {/* Mini chart placeholder */}
          <Card className="col-span-2 p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-slate-700">Revenue Overview</h3>
              <span className="text-xs text-slate-400">Last 7 days</span>
            </div>
            <div className="flex items-end gap-2 h-28">
              {miniChart.map((v, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-1">
                  <div className="w-full rounded-t-lg bg-violet-100 relative overflow-hidden" style={{ height: `${v}%` }}>
                    <div className="absolute bottom-0 left-0 right-0 bg-violet-500 rounded-t-lg" style={{ height: `${v * 0.7}%` }} />
                  </div>
                  <span className="text-xs text-slate-400">{["M","T","W","T","F","S","S"][i]}</span>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-5">
            <h3 className="font-semibold text-slate-700 mb-4">Top Categories</h3>
            <div className="space-y-3">
              {[["Jackets", 68], ["Sportswear", 22], ["Ski", 10]].map(([cat, pct]) => (
                <div key={cat as string}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-slate-600">{cat as string}</span>
                    <span className="font-medium text-slate-700">{pct}%</span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-violet-500 rounded-full" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {lowStock.length > 0 && (
          <Card className="p-5 border-amber-200 bg-amber-50/50">
            <div className="flex items-center gap-2 mb-3">
              <div className="p-1.5 bg-amber-100 rounded-lg"><Icon d="M12 8v4M12 16h.01M22 12a10 10 0 11-20 0 10 10 0 0120 0" size={16} className="text-amber-600" /></div>
              <h3 className="font-semibold text-amber-800">Low Stock Alerts ({lowStock.length})</h3>
            </div>
            <div className="space-y-2">
              {lowStock.map(p => (
                <div key={p.id} className="flex items-center justify-between py-2 border-t border-amber-100">
                  <div className="flex items-center gap-3">
                    <img src={p.image_url || 'https://via.placeholder.com/40'} alt={p.name} className="w-8 h-8 rounded-lg object-cover" />
                    <div>
                      <p className="text-sm font-medium text-slate-700">{p.name}</p>
                      <p className="text-xs text-slate-400">SKU: {p.sku}</p>
                    </div>
                  </div>
                  <Badge color={p.stock <= 5 ? "red" : "amber"}>{p.stock} left</Badge>
                </div>
              ))}
            </div>
          </Card>
        )}

        <Card className="p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-slate-700">Recent Orders</h3>
            <a href="/admin/orders" className="text-xs text-violet-600 font-medium cursor-pointer hover:underline">View all →</a>
          </div>
          <table className="w-full">
            <thead>
              <tr className="text-xs text-slate-400 uppercase tracking-wide border-b border-slate-100">
                <th className="text-left pb-2 font-medium">Order</th>
                <th className="text-left pb-2 font-medium">Customer</th>
                <th className="text-left pb-2 font-medium">Date</th>
                <th className="text-left pb-2 font-medium">Total</th>
                <th className="text-left pb-2 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map(o => (
                <tr key={o.id} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                  <td className="py-3 text-sm font-medium text-violet-600">#{o.id.substring(0,8)}</td>
                  <td className="py-3 text-sm text-slate-600">{o.customer_name || 'N/A'}</td>
                  <td className="py-3 text-sm text-slate-400">{new Date(o.created_at).toLocaleDateString()}</td>
                  <td className="py-3 text-sm font-semibold text-slate-700">R {Number(o.total_amount).toFixed(2)}</td>
                  <td className="py-3"><span className={`capitalize text-xs px-2.5 py-1 rounded-full font-medium ${statusColor(o.status)}`}>{o.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </>
      }
    </div>
  );
};

export default DashboardPage;
