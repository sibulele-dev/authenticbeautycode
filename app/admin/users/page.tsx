"use client";
import { useState, useEffect, useCallback } from "react";
import { userService } from "../../../lib/user.service";
import { User } from "@/types/user";
import { Icon, Card, Badge, Pagination, Select, Button } from "../../../components/admin/admin-elements";
import { toast } from "sonner";

const UsersPage = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [paginationMeta, setPaginationMeta] = useState({ total: 0, per_page: 10, current_page: 1 });
  
  const [selected, setSelected] = useState<User | null>(null);
  const [search, setSearch] = useState("");

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = {
        page: paginationMeta.current_page,
        search: search || undefined,
      };
      const response = await userService.getUsers(params);
      setUsers(response.data);
      setPaginationMeta({ total: response.meta.total, per_page: response.meta.per_page, current_page: response.meta.current_page });
    } catch (err) {
      setError("Failed to fetch users.");
      toast.error("Failed to fetch users.");
    } finally {
      setLoading(false);
    }
  }, [paginationMeta.current_page, search]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchUsers();
    }, 500); // Debounce search
    return () => clearTimeout(timer);
  }, [fetchUsers]);

  const handleRoleChange = async (id: string, role: 'admin' | 'user') => {
    try {
      await userService.updateUser(id, { role });
      toast.success("User role updated successfully!");
      fetchUsers(); // Refetch users
      if (selected?.id === id) {
        setSelected(prev => prev ? { ...prev, role } : null);
      }
    } catch (error) {
      toast.error("Failed to update user role.");
    }
  };
  
  const handlePageChange = (newPage: number) => {
    setPaginationMeta(prev => ({ ...prev, current_page: newPage }));
  };

  const tagColor = (role: 'admin' | 'user') => ({ admin: "violet", user: "blue" }[role] || "slate");

  return (
    <div className="space-y-5">
      <h1 className="text-xl font-bold text-slate-800">Users</h1>
      <div className="relative w-64">
        <Icon d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0" size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search users..." className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-violet-300" />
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
                  {["User", "Email", "Role", "Joined"].map(h=><th key={h} className="text-left p-4 font-medium">{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {users.map(user => (
                  <tr key={user.id} onClick={() => setSelected(user)} className={`border-b border-slate-50 hover:bg-slate-50/50 transition-colors cursor-pointer ${selected?.id===user.id?"bg-violet-50/50":""}`}>
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-400 to-violet-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">{user.name[0]}</div>
                        <span className="text-sm font-medium text-slate-700">{user.name}</span>
                      </div>
                    </td>
                    <td className="p-4 text-sm text-slate-500">{user.email}</td>
                    <td className="p-4"><Badge color={tagColor(user.role)}>{user.role}</Badge></td>
                    <td className="p-4 text-sm text-slate-500">{new Date(user.created_at!).toLocaleDateString()}</td>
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
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-violet-400 to-violet-600 flex items-center justify-center text-white font-bold text-lg">{selected.name[0]}</div>
                <div>
                  <h3 className="font-semibold text-slate-800">{selected.name}</h3>
                  <Badge color={tagColor(selected.role)}>{selected.role}</Badge>
                </div>
              </div>
              <div className="space-y-2 text-sm">
                {[["Email", selected.email], ["Joined", new Date(selected.created_at!).toLocaleDateString()]].map(([k,v]) => (
                  <div key={k} className="flex justify-between border-b border-slate-50 pb-1.5">
                    <span className="text-slate-500">{k}</span>
                    <span className="font-medium text-slate-700 text-right text-xs">{v}</span>
                  </div>
                ))}
              </div>
              <Select 
                label="Change Role" 
                value={selected.role} 
                onChange={e => handleRoleChange(selected.id, e.target.value as 'admin' | 'user')}
                options={[{value: 'admin', label: 'Admin'}, {value: 'user', label: 'User'}]}
              />
            </div>
          ) : <div className="text-center py-12 text-slate-400 text-sm">Select a user</div>}
        </Card>
      </div>
    </div>
  );
};

export default UsersPage;