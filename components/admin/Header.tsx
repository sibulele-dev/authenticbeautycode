"use client";
import { Icon, icons } from "../../components/admin/admin-elements";
import { useAuthStore } from "../../context/AuthContext";
import { useEffect, useState } from "react";
import { User } from "@/types/user";

export const Header = () => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    // Zustand's persisted state is available on the client
    const { user: authUser } = useAuthStore.getState();
    setUser(authUser);
  }, []);

  return (
    <header className="sticky top-0 z-30 bg-white/80 backdrop-blur border-b border-slate-100 px-6 py-3 flex items-center justify-between">
      <div className="relative w-64">
        <Icon d={icons.search} size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input placeholder="Search..." className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 border border-transparent text-sm focus:outline-none focus:ring-2 focus:ring-violet-300 focus:bg-white transition-all" />
      </div>
      <div className="flex items-center gap-3">
        <button className="p-2 rounded-xl hover:bg-slate-100 text-slate-500 cursor-pointer relative">
          <Icon d={icons.bell} size={18} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500 border-2 border-white" />
        </button>
        <button className="p-2 rounded-xl hover:bg-slate-100 text-slate-500 cursor-pointer"><Icon d={icons.refresh} size={18} /></button>
        <div className="flex items-center gap-2.5 pl-3 border-l border-slate-100">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-400 to-violet-600 flex items-center justify-center text-white text-sm font-bold">
            {user?.name ? user.name[0].toUpperCase() : 'U'}
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-medium text-slate-700">{user?.name || 'User'}</p>
            <p className="text-xs text-slate-400 capitalize">{user?.role || 'user'}</p>
          </div>
          <Icon d={icons.chevDown} size={14} className="text-slate-400" />
        </div>
      </div>
    </header>
  );
};
