"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import ProtectedRoute from "@/components/ProtectedRoute";
import AdminTable from "@/components/AdminTable";
import Loader from "@/components/Loader";
import ErrorToast from "@/components/ErrorToast";
import api from "@/lib/axios";
import { ROLES } from "@/utils/roleGuard";

type AdminUser = {
  id: number;
  name: string;
  email: string;
  role: number;
  status?: string;
};

type AdminOrder = {
  order_id: number;
  user_id: number;
  status?: string;
  created_at?: string;
  transaction_id?: string | null;
};

type LogEntry = {
  user_id: number;
  action: string;
  ip?: string;
  time?: string;
};

type SellerRequest = {
  user_id: number;
  user_name?: string;
  user_email?: string;
  shop_name?: string;
  phone?: string;
  address?: string;
  category?: string;
  status?: string;
  created_at?: string;
};

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<"users" | "sellerRequests" | "orders" | "logs">("users");
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [sellerRequests, setSellerRequests] = useState<SellerRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      setError(null);
      try {
        if (activeTab === "users") {
          const res = await api.get<AdminUser[]>("/admin/users");
          setUsers(res.data ?? []);
        }
        if (activeTab === "sellerRequests") {
          const res = await api.get<SellerRequest[]>("/admin/seller-requests");
          setSellerRequests(res.data ?? []);
        }
        if (activeTab === "orders") {
          const res = await api.get<AdminOrder[]>("/admin/orders");
          setOrders(res.data ?? []);
        }
        if (activeTab === "logs") {
          const res = await api.get<LogEntry[]>("/logs/all");
          setLogs(res.data ?? []);
        }
      } catch {
        setError("Failed to load admin data.");
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [activeTab]);

  async function handleToggle(id: number) {
    setError(null);
    try {
      await api.put(`/admin/user/${id}/toggle`);
      const res = await api.get<AdminUser[]>("/admin/users");
      setUsers(res.data ?? []);
    } catch {
      setError("Unable to update status.");
    }
  }

  async function handleApproveSeller(id: number) {
    setError(null);
    try {
      await api.post(`/admin/sellers/${id}/approve`);
      const res = await api.get<SellerRequest[]>("/admin/seller-requests");
      setSellerRequests(res.data ?? []);
    } catch {
      setError("Unable to approve seller.");
    }
  }

  async function handleRejectSeller(id: number) {
    setError(null);
    try {
      await api.post(`/admin/sellers/${id}/reject`);
      const res = await api.get<SellerRequest[]>("/admin/seller-requests");
      setSellerRequests(res.data ?? []);
    } catch {
      setError("Unable to reject seller.");
    }
  }

  const statusStyles: Record<string, string> = {
    PENDING: "badge-warning",
    PROCESSING: "badge-primary",
    SHIPPED: "badge-accent",
    DELIVERED: "badge-success",
    COMPLETED: "badge-success",
    CANCELLED: "badge-danger",
  };

  return (
    <ProtectedRoute allowedRoles={[ROLES.ADMIN]}>
      <div className="min-h-screen bg-transparent">
        <Navbar />
        <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-2">
              <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-surface-900 dark:text-surface-100">Admin Panel</h1>
                <p className="text-surface-600 dark:text-surface-400">Manage users, orders, and system logs</p>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex flex-wrap gap-2 mb-6">
            {(["users", "sellerRequests", "orders", "logs"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`rounded-xl px-4 py-2.5 text-sm font-medium transition-all ${
                  activeTab === tab
                    ? "bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-lg shadow-primary-500/25"
                    : "card hover:bg-surface-100 dark:hover:bg-surface-700"
                }`}
              >
                {tab === "users" && (
                  <span className="flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" /></svg>
                    Users
                  </span>
                )}
                {tab === "sellerRequests" && (
                  <span className="flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    Seller Requests
                  </span>
                )}
                {tab === "orders" && (
                  <span className="flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
                    Orders
                  </span>
                )}
                {tab === "logs" && (
                  <span className="flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                    Logs
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Content */}
          <div className="animate-fade-in">
            {error && <ErrorToast message={error} />}
            {loading ? (
              <Loader label="Loading admin data" />
            ) : activeTab === "users" ? (
              <div className="card p-0 overflow-hidden">
                <AdminTable users={users} onToggle={handleToggle} />
              </div>
            ) : activeTab === "sellerRequests" ? (
              <div className="card p-0 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="table-modern">
                    <thead>
                      <tr>
                        <th>User</th>
                        <th>Email</th>
                        <th>Shop</th>
                        <th>Category</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {sellerRequests.length === 0 ? (
                        <tr>
                          <td colSpan={5} className="px-4 py-12 text-center">
                            <div className="flex flex-col items-center">
                              <svg className="w-10 h-10 text-surface-300 dark:text-surface-600 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                              <p className="text-sm text-surface-500 dark:text-surface-400">No pending seller requests</p>
                            </div>
                          </td>
                        </tr>
                      ) : (
                        sellerRequests.map((req) => (
                          <tr key={req.user_id}>
                            <td>
                              <div className="flex items-center gap-3">
                                <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-accent-500 to-accent-600 flex items-center justify-center text-sm font-bold text-white">
                                  {(req.user_name || "U").charAt(0).toUpperCase()}
                                </div>
                                <span className="font-medium text-surface-900 dark:text-surface-100">{req.user_name || req.user_id}</span>
                              </div>
                            </td>
                            <td className="text-surface-600 dark:text-surface-400">{req.user_email || "-"}</td>
                            <td>
                              <span className="font-medium text-surface-900 dark:text-surface-100">{req.shop_name || "-"}</span>
                            </td>
                            <td>
                              <span className="badge badge-primary">{req.category || "-"}</span>
                            </td>
                            <td>
                              <div className="flex gap-2">
                                <button
                                  type="button"
                                  onClick={() => handleApproveSeller(req.user_id)}
                                  className="btn-accent !py-1.5 !px-3 text-xs"
                                >
                                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                                  Approve
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleRejectSeller(req.user_id)}
                                  className="btn-danger !py-1.5 !px-3 text-xs"
                                >
                                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                                  Reject
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : activeTab === "orders" ? (
              <div className="card p-0 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="table-modern">
                    <thead>
                      <tr>
                        <th>Order</th>
                        <th>User</th>
                        <th>Transaction</th>
                        <th>Status</th>
                        <th>Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.length === 0 ? (
                        <tr>
                          <td colSpan={5} className="px-4 py-12 text-center">
                            <div className="flex flex-col items-center">
                              <svg className="w-10 h-10 text-surface-300 dark:text-surface-600 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                              </svg>
                              <p className="text-sm text-surface-500 dark:text-surface-400">No orders found</p>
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
                              <span className={`badge ${statusStyles[order.status || ''] || 'badge-primary'}`}>{order.status || 'PENDING'}</span>
                            </td>
                            <td className="text-surface-600 dark:text-surface-400">{order.created_at || "-"}</td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : (
              <div className="card p-0 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="table-modern">
                    <thead>
                      <tr>
                        <th>User</th>
                        <th>Action</th>
                        <th>IP</th>
                        <th>Time</th>
                      </tr>
                    </thead>
                    <tbody>
                      {logs.length === 0 ? (
                        <tr>
                          <td colSpan={4} className="px-4 py-12 text-center">
                            <div className="flex flex-col items-center">
                              <svg className="w-10 h-10 text-surface-300 dark:text-surface-600 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                              </svg>
                              <p className="text-sm text-surface-500 dark:text-surface-400">No logs available</p>
                            </div>
                          </td>
                        </tr>
                      ) : (
                        logs.map((log, idx) => (
                          <tr key={idx}>
                            <td>
                              <span className="badge badge-primary">#{log.user_id}</span>
                            </td>
                            <td>
                              <span className="font-medium text-surface-900 dark:text-surface-100">{log.action}</span>
                            </td>
                            <td>
                              <span className="font-mono text-xs bg-surface-100 dark:bg-surface-700 px-2 py-1 rounded-lg">{log.ip || "-"}</span>
                            </td>
                            <td className="text-surface-600 dark:text-surface-400">{log.time || "-"}</td>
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

