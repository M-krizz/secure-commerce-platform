"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { getProfile, getToken, clearToken } from "@/utils/auth";
import { ROLES } from "@/utils/roleGuard";
import { ThemeToggle } from "@/components/ThemeProvider";

type NavItem = {
  href: string;
  label: string;
  icon?: string;
};

function getMenuForRole(
  role: number | null,
  authenticated: boolean,
  sellerStatus?: string
): NavItem[] {
  if (!authenticated || role == null) {
    return [
      { href: "/home", label: "Home", icon: "home" },
      { href: "/products", label: "Products", icon: "grid" },
      { href: "/login", label: "Login", icon: "login" },
    ];
  }
  if (role === ROLES.SELLER && sellerStatus && sellerStatus !== "APPROVED") {
    return [
      { href: "/home", label: "Home", icon: "home" },
      { href: "/products", label: "Products", icon: "grid" },
      { href: "/profile", label: "Profile", icon: "user" },
      { href: "/seller/pending", label: "Status", icon: "clock" },
    ];
  }
  if (role === ROLES.USER && sellerStatus && sellerStatus !== "APPROVED") {
    return [
      { href: "/home", label: "Home", icon: "home" },
      { href: "/products", label: "Products", icon: "grid" },
      { href: "/profile", label: "Profile", icon: "user" },
      { href: "/seller/pending", label: "Status", icon: "clock" },
    ];
  }
  if (role === ROLES.ADMIN) {
    return [
      { href: "/home", label: "Home", icon: "home" },
      { href: "/products", label: "Products", icon: "grid" },
      { href: "/orders", label: "Orders", icon: "package" },
      { href: "/profile", label: "Profile", icon: "user" },
      { href: "/admin", label: "Admin", icon: "shield" },
    ];
  }
  if (role === ROLES.SELLER) {
    return [
      { href: "/home", label: "Home", icon: "home" },
      { href: "/products", label: "Products", icon: "grid" },
      { href: "/orders", label: "Orders", icon: "package" },
      { href: "/profile", label: "Profile", icon: "user" },
      { href: "/seller", label: "Seller", icon: "store" },
    ];
  }
  return [
    { href: "/home", label: "Home", icon: "home" },
    { href: "/products", label: "Products", icon: "grid" },
    { href: "/cart", label: "Cart", icon: "cart" },
    { href: "/orders", label: "Orders", icon: "package" },
    { href: "/profile", label: "Profile", icon: "user" },
  ];
}

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);

  const token = mounted ? getToken() : null;
  const profile = mounted ? getProfile() : null;
  const authenticated = !!token;
  const role = profile?.role ?? null;
  const sellerStatus = profile?.seller_profile?.status;
  const menuItems = getMenuForRole(role, authenticated, sellerStatus);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  function handleLogout() {
    clearToken();
    setOpen(false);
    router.push("/login");
  }

  return (
    <nav className="sticky top-0 z-50 border-b border-surface-200/60 dark:border-surface-700/60 glass">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3">
        {/* Logo */}
        <Link
          href="/home"
          className="group flex items-center gap-3"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary-600 to-primary-500 shadow-lg shadow-primary-500/25 transition-transform group-hover:scale-105">
            <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-primary-600 to-accent-500 bg-clip-text text-transparent hidden sm:block">
            Parama Shop
          </span>
        </Link>

        {/* Desktop menu */}
        <div className="hidden md:flex items-center gap-1">
          {menuItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                pathname === item.href
                  ? "bg-gradient-to-r from-primary-600 to-primary-500 text-white shadow-lg shadow-primary-500/25"
                  : "text-surface-600 dark:text-surface-400 hover:text-surface-900 dark:hover:text-surface-100 hover:bg-surface-100 dark:hover:bg-surface-700/50"
              }`}
            >
              {item.label}
            </Link>
          ))}
          
          {/* Theme toggle */}
          <div className="ml-2 border-l border-surface-200 dark:border-surface-700 pl-3">
            <ThemeToggle />
          </div>
          
          {authenticated && (
            <button
              type="button"
              onClick={handleLogout}
              className="ml-2 px-4 py-2 rounded-xl text-sm font-medium text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-900/20 transition-colors"
            >
              Logout
            </button>
          )}
        </div>

        {/* Mobile menu button */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="p-2 rounded-xl text-surface-600 dark:text-surface-400 hover:bg-surface-100 dark:hover:bg-surface-700 transition-colors"
            aria-expanded={open}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
              {open ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {open && (
        <div className="md:hidden border-t border-surface-200 dark:border-surface-700 bg-white/95 dark:bg-surface-800/95 backdrop-blur-xl animate-fade-in-down">
          <div className="flex flex-col gap-1 p-3">
            {menuItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                  pathname === item.href
                    ? "bg-gradient-to-r from-primary-600 to-primary-500 text-white"
                    : "text-surface-700 dark:text-surface-300 hover:bg-surface-100 dark:hover:bg-surface-700"
                }`}
              >
                {item.label}
              </Link>
            ))}
            {authenticated && (
              <button
                type="button"
                onClick={handleLogout}
                className="text-left px-4 py-3 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-900/20 rounded-xl font-medium transition-colors"
              >
                Logout
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
