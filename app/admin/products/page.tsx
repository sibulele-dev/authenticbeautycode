"use client";
import { useState, useEffect, useCallback } from "react";
import { productService } from "../../../lib/product.service";
import { Product } from "@/types/Product";
import { Icon, Button, Card, Input, Select, Badge, Modal, Pagination, statusColor, icons } from "../../../components/admin/admin-elements";
import { toast } from "sonner";

const ProductsPage = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [paginationMeta, setPaginationMeta] = useState({ total: 0, per_page: 10 });

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [page, setPage] = useState(1);
  
  const [modal, setModal] = useState<"create" | Product | null>(null);
  const [form, setForm] = useState<Partial<Product> & { tags: string }>({ name:"", sku:"", price: 0, category:"Jackets", status:"Draft", stock: 0, tags: "" });

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params: any = {
        page,
        search: search || undefined,
        status: statusFilter !== "All" ? statusFilter : undefined,
        category: categoryFilter !== "All" ? categoryFilter : undefined,
      };
      const { data, meta } = await productService.getProducts(params);
      setProducts(data);
      setPaginationMeta({ total: meta.total, per_page: meta.per_page });
    } catch (err) {
      setError("Failed to fetch products. Please try again later.");
      toast.error("Failed to fetch products.");
    } finally {
      setLoading(false);
    }
  }, [page, search, statusFilter, categoryFilter]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchProducts();
    }, 500); // Debounce search
    return () => clearTimeout(timer);
  }, [fetchProducts]);

  const openCreate = () => {
    setForm({ name: "", sku: "", price: 0, category: "Jackets", status: "Draft", stock: 0, tags: "" });
    setModal("create");
  };

  const openEdit = (p: Product) => {
    setForm({ ...p, tags: Array.isArray(p.tags) ? p.tags.join(", ") : "" });
    setModal(p);
  };

  const handleDelete = async (id: string | number) => {
    if (!confirm("Are you sure you want to delete this product?")) return;
    try {
      await productService.deleteProduct(String(id));
      toast.success("Product deleted successfully!");
      fetchProducts(); // Refetch products
    } catch (error) {
      toast.error("Failed to delete product.");
    }
  };

  const handleSave = async () => {
    const formData = new FormData();
    Object.entries(form).forEach(([key, value]) => {
      if (value !== null && value !== undefined) {
        formData.append(key, String(value));
      }
    });
    
    // This is needed for Laravel to correctly handle PUT/PATCH via POST
    if (modal !== "create") {
      formData.append("_method", "PUT");
    }

    try {
      if (modal === "create") {
        await productService.createProduct(formData);
        toast.success("Product created successfully!");
      } else if (modal && typeof modal === 'object' && 'id' in modal) {
        await productService.updateProduct(String(modal.id), formData);
        toast.success("Product updated successfully!");
      }
      setModal(null);
      fetchProducts(); // Refetch products
    } catch (error) {
      toast.error("Failed to save product.");
    }
  };
  
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-slate-800">Products</h1>
        <Button onClick={openCreate}><Icon d={icons.plus} size={16} />Add Product</Button>
      </div>

      <Card className="p-4">
        <div className="flex items-center gap-3 flex-wrap">
          <div className="relative flex-1 min-w-48">
            <Icon d={icons.search} size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search products..." className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-violet-300" />
          </div>
          <select value={statusFilter} onChange={e=>setStatusFilter(e.target.value)} className="px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white cursor-pointer focus:outline-none">
            {["All","Active","Draft"].map(s=><option key={s}>{s}</option>)}
          </select>
          <select value={categoryFilter} onChange={e=>setCategoryFilter(e.target.value)} className="px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white cursor-pointer focus:outline-none">
            {["All","Jackets","Sportswear","Ski"].map(c=><option key={c}>{c}</option>)}
          </select>
          <div className="flex items-center gap-1.5 text-sm text-slate-500 bg-slate-50 px-3 py-2 rounded-xl">
            <Icon d={icons.filter} size={14} />{paginationMeta.total} results
          </div>
        </div>
      </Card>

      <Card className="overflow-hidden">
        {loading ? (
          <div className="p-10 text-center">Loading...</div>
        ) : error ? (
          <div className="p-10 text-center text-red-500">{error}</div>
        ) : (
        <>
        <table className="w-full">
          <thead className="bg-slate-50 border-b border-slate-100">
            <tr className="text-xs text-slate-400 uppercase tracking-wide">
              <th className="text-left p-4 font-medium">Product</th>
              <th className="text-left p-4 font-medium">SKU</th>
              <th className="text-left p-4 font-medium">Price</th>
              <th className="text-left p-4 font-medium">Stock</th>
              <th className="text-left p-4 font-medium">Status</th>
              <th className="text-left p-4 font-medium">Views</th>
              <th className="text-right p-4 font-medium">Action</th>
            </tr>
          </thead>
          <tbody>
            {products.map(p => (
              <tr key={p.id} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <img src={p.image_url || 'https://images.unsplash.com/photo-1594938298603-c8148c4b4057?w=60&h=60&fit=crop'} alt={p.name} className="w-10 h-10 rounded-xl object-cover border border-slate-100" />
                    <div>
                      <p className="text-sm font-medium text-slate-700">{p.name}</p>
                      <p className="text-xs text-slate-400">{p.category_name}</p>
                    </div>
                  </div>
                </td>
                <td className="p-4 text-sm text-slate-500 font-mono">{p.sku}</td>
                <td className="p-4">
                  <p className="text-sm font-semibold text-slate-700">R {p.price}</p>
                  {p.compare_at_price && <p className="text-xs text-slate-400 line-through">R {p.compare_at_price}</p>}
                </td>
                <td className="p-4"><Badge color={p.stock <= 10 ? "red" : p.stock <= 50 ? "amber" : "emerald"}>{p.stock}</Badge></td>
                <td className="p-4"><span className={`text-xs px-2.5 py-1 rounded-full font-medium ${statusColor(p.status)}`}>{p.status}</span></td>
                <td className="p-4 text-sm text-slate-500">{p.views?.toLocaleString() || 0}</td>
                <td className="p-4">
                  <div className="flex items-center justify-end gap-2">
                    <Button variant="secondary" size="sm" onClick={() => openEdit(p)}><Icon d={icons.edit} size={13} />Edit</Button>
                    <button onClick={() => handleDelete(p.id)} className="p-1.5 rounded-lg hover:bg-red-50 text-slate-400 hover:text-red-500 transition-colors cursor-pointer"><Icon d={icons.trash} size={15} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="p-4 border-t border-slate-100">
          <Pagination page={page} total={paginationMeta.total} perPage={paginationMeta.per_page} onChange={setPage} />
        </div>
        </>
        )}
      </Card>

      {modal && (
        <Modal title={modal === "create" ? "Add New Product" : "Edit Product"} onClose={() => setModal(null)}>
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2"><Input label="Product Name" value={form.name} onChange={e=>setForm(f=>({...f,name:e.target.value}))} placeholder="e.g. Cashmere Blazer" /></div>
            <Input label="SKU" value={form.sku} onChange={e=>setForm(f=>({...f,sku:e.target.value}))} placeholder="T14116" />
            <Input label="Slug" value={form.slug} onChange={e=>setForm(f=>({...f,slug:e.target.value}))} placeholder="cashmere-blazer" />
            <Input label="Price (R)" type="number" value={form.price} onChange={e=>setForm(f=>({...f,price: Number(e.target.value)}))} placeholder="113.99" />
            <Input label="Compare-at Price (R)" type="number" value={form.compare_at_price} onChange={e=>setForm(f=>({...f,compare_at_price: Number(e.target.value)}))} placeholder="149.99" />
            <Select label="Category" value={form.category_id} onChange={e=>setForm(f=>({...f,category_id:e.target.value}))} options={["Jackets","Sportswear","Ski","Accessories"]} />
            <Select label="Status" value={form.status} onChange={e=>setForm(f=>({...f,status:e.target.value}))} options={["Active","Draft"]} />
            <Input label="Stock Count" type="number" value={form.stock} onChange={e=>setForm(f=>({...f,stock:Number(e.target.value)}))} placeholder="100" />
            <Input label="Weight (kg)" type="number" value={form.weight} onChange={e=>setForm(f=>({...f,weight:Number(e.target.value)}))} placeholder="0.8" />
            <div className="col-span-2"><Input label="Tags (comma separated)" value={form.tags} onChange={e=>setForm(f=>({...f,tags:e.target.value}))} placeholder="luxury, cashmere, jacket" /></div>
          </div>
          <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-slate-100">
            <Button variant="secondary" onClick={() => setModal(null)}>Cancel</Button>
            <Button onClick={handleSave}>{modal === "create" ? "Create Product" : "Save Changes"}</Button>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default ProductsPage;