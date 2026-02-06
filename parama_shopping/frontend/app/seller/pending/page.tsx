"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import ProtectedRoute from "@/components/ProtectedRoute";
import { ROLES } from "@/utils/roleGuard";
import { getProfile } from "@/utils/auth";

export default function SellerPendingPage() {
  const [status, setStatus] = useState<string | null>(null);
  const [shopName, setShopName] = useState<string | null>(null);

  useEffect(() => {
    const profile = getProfile();
    setStatus(profile?.seller_profile?.status || "PENDING");
    setShopName(profile?.seller_profile?.shop_name || null);
  }, []);

  const isApproved = status === "APPROVED";
  const isRejected = status === "REJECTED";

  return (
    <ProtectedRoute allowedRoles={[ROLES.USER, ROLES.SELLER]}>
      <div className="min-h-screen bg-transparent">
        <Navbar />
        <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="card text-center animate-fade-in-up">
            {/* Icon */}
            <div className={`inline-flex items-center justify-center w-20 h-20 rounded-2xl mb-6 ${
              isApproved 
                ? "bg-gradient-to-br from-green-500 to-emerald-600" 
                : isRejected 
                  ? "bg-gradient-to-br from-red-500 to-rose-600"
                  : "bg-gradient-to-br from-primary-500 to-accent-500"
            }`}>
              {isApproved ? (
                <svg className="w-10 h-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              ) : isRejected ? (
                <svg className="w-10 h-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              ) : (
                <svg className="w-10 h-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              )}
            </div>

            {/* Title */}
            <h1 className="text-2xl font-bold text-surface-900 dark:text-surface-100">Seller Verification</h1>
            
            {/* Shop Name */}
            {shopName && (
              <div className="mt-2 flex items-center justify-center gap-2">
                <svg className="w-4 h-4 text-surface-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
                <span className="text-surface-600 dark:text-surface-400">{shopName}</span>
              </div>
            )}

            {/* Status Badge */}
            <div className="mt-6">
              <span className={`badge ${
                isApproved ? "badge-success" : isRejected ? "badge-danger" : "badge-warning"
              } text-sm px-4 py-1.5`}>
                {status || "PENDING"}
              </span>
            </div>

            {/* Status Message */}
            <p className="mt-6 text-surface-600 dark:text-surface-400 max-w-md mx-auto">
              {isRejected
                ? "Your seller request was rejected. Please contact support for more information."
                : isApproved
                  ? "Your seller request has been approved! You can now access the Seller Panel."
                  : "Your seller request is currently pending approval from the admin. We'll notify you once it's reviewed."}
            </p>

            {/* Action Button */}
            <div className="mt-8">
              {isApproved ? (
                <a href="/seller" className="btn-primary inline-flex">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                  Go to Seller Panel
                </a>
              ) : (
                <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-surface-100 dark:bg-surface-700 text-surface-600 dark:text-surface-400">
                  <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Awaiting admin approval
                </div>
              )}
            </div>

            {/* Back Link */}
            <div className="mt-6">
              <a href="/home" className="text-sm text-primary-600 hover:text-primary-500 dark:text-primary-400 font-medium">
                ← Back to Home
              </a>
            </div>
          </div>
        </main>
      </div>
    </ProtectedRoute>
  );
}

