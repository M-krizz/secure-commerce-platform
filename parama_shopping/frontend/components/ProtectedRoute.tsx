"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useRoleGuard } from "@/utils/roleGuard";

type ProtectedRouteProps = {
  children: React.ReactNode;
  allowedRoles?: number[];
};

export default function ProtectedRoute({ children, allowedRoles }: ProtectedRouteProps) {
  const router = useRouter();
  const { hasToken, role, loading } = useRoleGuard();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted || loading) return;
    if (!hasToken) {
      router.replace("/login");
      return;
    }
    if (allowedRoles != null && allowedRoles.length > 0 && (role == null || !allowedRoles.includes(role))) {
      router.replace("/home");
      return;
    }
  }, [mounted, loading, hasToken, role, allowedRoles, router]);

  if (!mounted || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-transparent">
        <div className="text-center">
          <div className="relative">
            <div className="w-12 h-12 rounded-full border-4 border-surface-200 dark:border-surface-700 border-t-primary-500 animate-spin mx-auto"></div>
            <div className="absolute inset-0 w-12 h-12 mx-auto rounded-full bg-primary-500/20 blur-xl animate-pulse"></div>
          </div>
          <p className="mt-4 text-surface-500 dark:text-surface-400">Loading...</p>
        </div>
      </div>
    );
  }
  if (!hasToken) return null;
  if (allowedRoles != null && allowedRoles.length > 0 && (role == null || !allowedRoles.includes(role))) return null;

  return <>{children}</>;
}
