"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import ProtectedRoute from "@/components/ProtectedRoute";
import ErrorToast from "@/components/ErrorToast";
import Loader from "@/components/Loader";
import api from "@/lib/axios";
import { ROLES } from "@/utils/roleGuard";
import type { Product } from "@/components/ProductCard";

type SellerOrder = {
  order_id: number;
  user_id: number;
  transaction_id?: string | null;
  created_at?: string;
  items?: { product_id?: number; name?: string; price?: number; quantity?: number }[];
  delivery?: {
    name?: string | null;
    phone?: string | null;
    address_line1?: string | null;
    address_line2?: string | null;
    city?: string | null;
    state?: string | null;
    postal_code?: string | null;
    country?: string | null;
  };
};

export default function SellerPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<SellerOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"products" | "orders">("products");
  const [form, setForm] = useState({
    product_id: undefined as number | undefined,
    name: "",
    description: "",
    category: "",
    price: "",
    stock: "",
  });
  const [saving, setSaving] = useState(false);

  async function loadProducts() {
    try {
      const res = await api.get<{ status: string; data?: Product[] }>("/product/my-products");
      setProducts(res.data?.data ?? []);
    } catch {
      setError("Failed to load products.");
    }
  }

  async function loadOrders() {
    try {
      const res = await api.get<{ status: string; data?: SellerOrder[] }>("/order/seller-orders");
      setOrders(res.data?.data ?? []);
    } catch {
      setError("Failed to load orders.");
    }
  }

  useEffect(() => {
    let mounted = true;
    async function init() {
      setLoading(true);
      setError(null);
      await Promise.all([loadProducts(), loadOrders()]);
      if (mounted) setLoading(false);
    }
    init();
    const interval = setInterval(() => {
      if (mounted && activeTab === "orders") {
        loadOrders();
      }
    }, 30000);
    return () => {
      mounted = false;
      clearInterval(interval);
    };
  }, [activeTab]);

  function startEdit(product: Product) {
    setForm({
      product_id: product.product_id,
      name: product.name,
      description: product.description || "",
      category: product.category || "",
      price: String(product.price),
      stock: String(product.stock ?? ""),
    });
  }

  function resetForm() {
    setForm({ product_id: undefined, name: "", description: "", category: "", price: "", stock: "" });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      const payload = {
        name: form.name,
        description: form.description,
        category: form.category,
        price: Number(form.price),
        stock: Number(form.stock),
      };
      if (form.product_id) {
        await api.put(`/product/update/${form.product_id}`, payload);
      } else {
        await api.post("/product/add", payload);
      }
      await loadProducts();
      resetForm();
      setActiveTab("products");
    } catch {
      setError("Failed to save product.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id?: number) {
    if (!id) return;
    try {
      await api.delete(`/product/delete/${id}`);
      await loadProducts();
    } catch {
      setError("Failed to delete product.");
    }
  }

  return (
    <ProtectedRoute allowedRoles={[ROLES.SELLER]}>
      <div className="min-h-screen bg-transparent">
        <Navbar />
        <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-2">
              <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-accent-500 to-primary-500 flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-surface-900 dark:text-surface-100">Seller Panel</h1>
                <p className="text-surface-600 dark:text-surface-400">Manage products and track orders</p>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex flex-wrap gap-2 mb-6 items-center">
            {(["products", "orders"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`rounded-xl px-4 py-2.5 text-sm font-medium transition-all ${
                  activeTab === tab
                    ? "bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-lg shadow-primary-500/25"
                    : "card hover:bg-surface-100 dark:hover:bg-surface-700"
                }`}
              >
                {tab === "products" ? (
                  <span className="flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>
                    Products
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
                    Orders
                  </span>
                )}
              </button>
            ))}
            {activeTab === "orders" && (
              <button
                type="button"
                onClick={loadOrders}
                className="btn-secondary !py-2 !px-3 text-xs"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
                Refresh
              </button>
            )}
          </div>

          {/* Content */}
          <div className="animate-fade-in">
            {error && <ErrorToast message={error} />}
            {loading ? (
              <Loader label="Loading seller data" />
            ) : activeTab === "products" ? (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Product Form */}
                <form onSubmit={handleSubmit} className="card space-y-4">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center">
                      <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        {form.product_id ? (
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        ) : (
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                        )}
                      </svg>
                    </div>
                    <h2 className="text-lg font-semibold text-surface-900 dark:text-surface-100">
                      {form.product_id ? "Edit product" : "Add product"}
                    </h2>
                  </div>
                  <input
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    placeholder="Product name"
                    className="input"
                    required
                  />
                  <input
                    value={form.category}
                    onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
                    placeholder="Category"
                    className="input"
                    required
                  />
                  <textarea
                    value={form.description}
                    onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                    placeholder="Description"
                    className="input min-h-[80px]"
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-400">₹</span>
                      <input
                        value={form.price}
                        onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))}
                        placeholder="Price"
                        type="number"
                        step="0.01"
                        className="input pl-7"
                        required
                      />
                    </div>
                    <input
                      value={form.stock}
                      onChange={(e) => setForm((f) => ({ ...f, stock: e.target.value }))}
                      placeholder="Stock"
                      type="number"
                      className="input"
                      required
                    />
                  </div>
                  <div className="flex gap-3 pt-2">
                    <button
                      type="submit"
                      disabled={saving}
                      className="btn-primary flex-1"
                    >
                      {saving ? (
                        <>
                          <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" /></svg>
                          Saving...
                        </>
                      ) : form.product_id ? "Update" : "Add Product"}
                    </button>
                    {form.product_id && (
                      <button
                        type="button"
                        onClick={resetForm}
                        className="btn-secondary"
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                </form>

                {/* Products List */}
                <div className="lg:col-span-2 space-y-4">
                  {products.length === 0 ? (
                    <div className="card text-center py-12">
                      <svg className="w-12 h-12 mx-auto text-surface-300 dark:text-surface-600 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                      </svg>
                      <p className="text-surface-500 dark:text-surface-400">No products yet</p>
                      <p className="text-sm text-surface-400 dark:text-surface-500 mt-1">Add your first product using the form</p>
                    </div>
                  ) : (
                    products.map((product) => (
                      <div key={product.product_id} className="card-hover p-4">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex gap-4 flex-1">
                            <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary-500/20 to-accent-500/20 flex items-center justify-center flex-shrink-0">
                              <svg className="w-8 h-8 text-primary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                              </svg>
                            </div>
                            <div className="flex-1">
                              <h3 className="font-semibold text-surface-900 dark:text-surface-100">{product.name}</h3>
                              <span className="badge badge-primary mt-1">{product.category}</span>
                              <div className="flex items-center gap-4 mt-2">
                                <span className="text-lg font-bold gradient-text">₹{product.price.toLocaleString()}</span>
                                <span className="text-sm text-surface-500 dark:text-surface-400">Stock: {product.stock ?? "-"}</span>
                              </div>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <button
                              type="button"
                              onClick={() => startEdit(product)}
                              className="btn-ghost !p-2"
                            >
                              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDelete(product.product_id)}
                              className="btn-danger !p-2"
                            >
                              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                            </button>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            ) : (
              <div className="card p-0 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="table-modern">
                    <thead>
                      <tr>
                        <th>Order</th>
                        <th>User</th>
                        <th>Transaction</th>
                        <th>Items</th>
                        <th>Customer</th>
                        <th>Address</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.length === 0 ? (
                        <tr>
                          <td colSpan={6} className="px-4 py-12 text-center">
                            <div className="flex flex-col items-center">
                              <svg className="w-10 h-10 text-surface-300 dark:text-surface-600 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                              </svg>
                              <p className="text-sm text-surface-500 dark:text-surface-400">No orders yet</p>
                            </div>
                          </td>
                        </tr>
                      ) : (
                        orders.map((order) => (
                          <tr key={order.order_id}>
                            <td>
                              <span className="font-mono text-sm font-semibold text-surface-900 dark:text-surface-100">#{order.order_id}</span>
                            </td>
                            <td>
                              <span className="badge badge-primary">#{order.user_id}</span>
                            </td>
                            <td>
                              {order.transaction_id ? (
                                <span className="font-mono text-xs bg-surface-100 dark:bg-surface-700 px-2 py-1 rounded-lg">{order.transaction_id.slice(0, 12)}...</span>
                              ) : (
                                <span className="text-surface-400">-</span>
                              )}
                            </td>
                            <td>
                              <div className="space-y-1">
                                {(order.items ?? []).map((item, index) => (
                                  <div key={`${order.order_id}-${item.product_id ?? index}`} className="text-xs">
                                    <span className="font-medium text-surface-900 dark:text-surface-100">{item.name || "Item"}</span>
                                    <span className="text-surface-500 dark:text-surface-400"> × {item.quantity ?? 0}</span>
                                  </div>
                                ))}
                              </div>
                            </td>
                            <td>
                              <div>
                                <p className="font-medium text-surface-900 dark:text-surface-100">{order.delivery?.name || "-"}</p>
                                <p className="text-xs text-surface-500 dark:text-surface-400">{order.delivery?.phone || "-"}</p>
                              </div>
                            </td>
                            <td>
                              <p className="text-xs text-surface-600 dark:text-surface-400 max-w-[200px]">
                                {[
                                  order.delivery?.address_line1,
                                  order.delivery?.address_line2,
                                  order.delivery?.city,
                                  order.delivery?.state,
                                  order.delivery?.postal_code,
                                  order.delivery?.country,
                                ]
                                  .filter(Boolean)
                                  .join(", ") || "-"}
                              </p>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </ProtectedRoute>
  );
}

