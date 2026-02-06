"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import ProtectedRoute from "@/components/ProtectedRoute";
import OrderTable, { type OrderRow } from "@/components/OrderTable";
import Loader from "@/components/Loader";
import ErrorToast from "@/components/ErrorToast";
import api from "@/lib/axios";
import { ROLES } from "@/utils/roleGuard";
import { getProfile } from "@/utils/auth";

export default function OrdersPage() {
  const [orders, setOrders] = useState<OrderRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const role = getProfile()?.role ?? ROLES.USER;
  const sellerStatus = getProfile()?.seller_profile?.status;

  useEffect(() => {
    async function loadOrders() {
      try {
        if (role === ROLES.SELLER) {
          const res = await api.get<{ status: string; data?: (OrderRow & { total_for_seller?: number })[] }>(
            "/order/seller-orders"
          );
          const payload = (res.data?.data ?? []).map((o) => ({
            ...o,
            total: o.total ?? o.total_for_seller ?? 0,
          }));
          setOrders(payload);
          return;
        }
        if (role === ROLES.ADMIN) {
          const res = await api.get<OrderRow[]>("/admin/orders");
          setOrders(res.data ?? []);
          return;
        }
        const res = await api.get<{ status: string; data?: OrderRow[] }>("/order/history");
        setOrders(res.data?.data ?? []);
      } catch {
        setError("Failed to load orders.");
      } finally {
        setLoading(false);
      }
    }
    loadOrders();
  }, [role]);

  return (
    <ProtectedRoute allowedRoles={[ROLES.USER, ROLES.SELLER, ROLES.ADMIN]}>
      <div className="min-h-screen">
        <Navbar />
        
        <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          {sellerStatus && sellerStatus !== "APPROVED" && role === ROLES.USER ? (
            <div className="card p-12 text-center animate-fade-in">
              <div className="h-20 w-20 rounded-full bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center mx-auto mb-4">
                <svg className="w-10 h-10 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h1 className="text-2xl font-bold text-surface-900 dark:text-surface-50">Seller Verification Pending</h1>
              <p className="mt-3 text-surface-600 dark:text-surface-400 max-w-md mx-auto">
                Your seller request is awaiting admin approval. You can manage your status from the Seller Status page.
              </p>
              <a href="/seller/pending" className="btn-primary mt-6 inline-flex">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                View Seller Status
              </a>
            </div>
          ) : (
            <>
              {/* Header */}
              <div className="mb-8 animate-fade-in">
                <h1 className="text-3xl font-bold text-surface-900 dark:text-surface-50">Order History</h1>
                <p className="text-surface-600 dark:text-surface-400 mt-2">
                  {role === ROLES.SELLER 
                    ? "View orders containing your products" 
                    : role === ROLES.ADMIN 
                      ? "Manage all orders in the system"
                      : "Track your purchases and delivery status"}
                </p>
              </div>

              {/* Stats bar */}
              {!loading && orders.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8 animate-fade-in animation-delay-100">
                  <div className="card p-4">
                    <p className="text-sm text-surface-500 dark:text-surface-400">Total Orders</p>
                    <p className="text-2xl font-bold gradient-text">{orders.length}</p>
                  </div>
                  <div className="card p-4">
                    <p className="text-sm text-surface-500 dark:text-surface-400">Pending</p>
                    <p className="text-2xl font-bold text-amber-500">{orders.filter(o => o.status === 'PENDING').length}</p>
                  </div>
                  <div className="card p-4">
                    <p className="text-sm text-surface-500 dark:text-surface-400">Completed</p>
                    <p className="text-2xl font-bold text-emerald-500">{orders.filter(o => o.status === 'COMPLETED' || o.status === 'DELIVERED').length}</p>
                  </div>
                  <div className="card p-4">
                    <p className="text-sm text-surface-500 dark:text-surface-400">Total Value</p>
                    <p className="text-2xl font-bold gradient-text">₹{orders.reduce((sum, o) => sum + (o.total || 0), 0).toLocaleString()}</p>
                  </div>
                </div>
              )}

              {/* Content */}
              {error && (
                <div className="mb-6">
                  <ErrorToast message={error} onClose={() => setError(null)} />
                </div>
              )}
              
              {loading ? (
                <div className="py-20">
                  <Loader label="Loading orders" size="lg" />
                </div>
              ) : orders.length === 0 ? (
                <div className="card p-12 text-center animate-fade-in">
                  <div className="h-20 w-20 rounded-full bg-surface-100 dark:bg-surface-700 flex items-center justify-center mx-auto mb-4">
                    <svg className="w-10 h-10 text-surface-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-surface-900 dark:text-surface-100">No orders yet</h3>
                  <p className="text-surface-500 dark:text-surface-400 mt-2">
                    {role === ROLES.USER ? "Start shopping to see your orders here" : "No orders to display"}
                  </p>
                  {role === ROLES.USER && (
                    <a href="/products" className="btn-primary mt-6 inline-flex">
                      Browse Products
                    </a>
                  )}
                </div>
              ) : (
                <div className="card overflow-hidden animate-fade-in-up">
                  <OrderTable orders={orders} />
                </div>
              )}
            </>
          )}
        </main>
      </div>
    </ProtectedRoute>
  );
}

