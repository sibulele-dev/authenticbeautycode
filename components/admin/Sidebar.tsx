"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon, icons } from "../../components/admin/admin-elements";
import { useAuthStore } from "../../context/AuthContext";
import { useEffect, useState } from "react";
import { User } from "@/types/user";

const NAV_ITEMS = [
  { id: "dashboard", label: "Dashboard", icon: "dashboard", href: "/admin/dashboard" },
  { id: "products", label: "Products", icon: "products", href: "/admin/products" },
  { id: "orders", label: "Orders", icon: "orders", href: "/admin/orders" },
  { id: "customers", label: "Customers", icon: "customers", href: "/admin/users" }, // Changed to /admin/users
  { id: "inventory", label: "Inventory", icon: "inventory", href: "/admin/inventory" },
  { id: "marketing", label: "Marketing", icon: "marketing", href: "/admin/marketing" },
  { id: "reports", label: "Reports", icon: "reports", href: "/admin/reports" },
];

export const Sidebar = () => {
  const pathname = usePathname();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    // Zustand's persisted state is available on the client
    const { user: authUser } = useAuthStore.getState();
    setUser(authUser);
  }, []);

  return (
    <aside className="w-56 flex-shrink-0 bg-white border-r border-slate-100 flex flex-col h-screen sticky top-0">
      <div className="px-5 py-5 flex items-center gap-3 border-b border-slate-100">
        <div className="w-8 h-8 rounded-xl bg-violet-600 flex items-center justify-center">
          <span className="text-white font-black text-sm">S</span>
        </div>
        <span className="font-bold text-slate-800 text-lg tracking-tight">Shodai</span>
      </div>

      <nav className="flex-1 p-3 space-y-0.5 overflow-y-auto">
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest px-3 py-2 mt-1">Main</p>
        {NAV_ITEMS.map(({ id, label, icon, href }) => (
          <Link key={id} href={href} className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${pathname.startsWith(href)?"bg-violet-600 text-white shadow-md":"text-slate-600 hover:bg-slate-100 hover:text-slate-800"}`}>
            <Icon d={icons[icon] || icons.dashboard} size={17} />
            {label}
          </Link>
        ))}
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest px-3 py-2 mt-3">System</p>
        <Link href="/admin/settings" className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${pathname.startsWith("/admin/settings")?"bg-violet-600 text-white shadow-md":"text-slate-600 hover:bg-slate-100"}`}>
          <Icon d={icons.settings} size={17} />Settings
        </Link>
      </nav>

      <div className="p-3 border-t border-slate-100">
        <div className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-slate-50 cursor-pointer">
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-violet-400 to-violet-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
            {user?.name ? user.name[0].toUpperCase() : 'U'}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium text-slate-700 truncate">{user?.name || 'User'}</p>
            <p className="text-xs text-slate-400 capitalize">{user?.role || 'user'}</p>
          </div>
        </div>
      </div>
    </aside>
  );
};
