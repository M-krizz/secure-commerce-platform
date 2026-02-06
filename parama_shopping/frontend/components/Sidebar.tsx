"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { getProfile, getToken } from "@/utils/auth";
import { ROLES } from "@/utils/roleGuard";

const iconMap: Record<string, React.ReactNode> = {
  dashboard: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
    </svg>
  ),
  products: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
    </svg>
  ),
  orders: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
    </svg>
  ),
  logs: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    </svg>
  ),
  add: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
    </svg>
  ),
};

export default function Sidebar() {
  const pathname = usePathname();
  const token = typeof window !== "undefined" ? getToken() : null;
  const profile = typeof window !== "undefined" ? getProfile() : null;
  const role = profile?.role ?? null;

  const isAuthed = !!token;

  const links = [
    { href: "/dashboard/user", label: "User Dashboard", icon: "dashboard", show: !isAuthed || role === ROLES.USER },
    { href: "/dashboard/seller", label: "Seller Dashboard", icon: "dashboard", show: role === ROLES.SELLER },
    { href: "/dashboard/admin", label: "Admin Dashboard", icon: "dashboard", show: role === ROLES.ADMIN },
    { href: "/products/list", label: "Product List", icon: "products", show: true },
    { href: "/products/add", label: "Add Product", icon: "add", show: role === ROLES.SELLER },
    { href: "/orders/place", label: "Place Order", icon: "orders", show: role === ROLES.USER },
    { href: "/orders/history", label: "Order History", icon: "orders", show: role === ROLES.USER },
    { href: "/logs", label: "Logs", icon: "logs", show: role === ROLES.ADMIN },
  ];

  return (
    <aside className="w-64 border-r border-surface-200 dark:border-surface-700 bg-white dark:bg-surface-800 min-h-screen">
      <div className="p-6">
        <h2 className="font-bold text-lg text-surface-900 dark:text-surface-100 mb-6">Navigation</h2>
        <nav className="space-y-1">
          {links.filter((l) => l.show).map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-gradient-to-r from-primary-600 to-primary-500 text-white shadow-lg shadow-primary-500/25"
                    : "text-surface-600 dark:text-surface-400 hover:bg-surface-100 dark:hover:bg-surface-700 hover:text-surface-900 dark:hover:text-surface-100"
                }`}
              >
                <span className={isActive ? "text-white" : "text-surface-400 dark:text-surface-500"}>
                  {iconMap[link.icon] || iconMap.dashboard}
                </span>
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
