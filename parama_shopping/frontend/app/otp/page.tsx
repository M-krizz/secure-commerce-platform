"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import ErrorToast from "@/components/ErrorToast";
import { publicApi } from "@/lib/axios";
import api from "@/lib/axios";
import { setToken, setProfile, type UserProfile } from "@/utils/auth";
import { ROLES } from "@/utils/roleGuard";

export default function OtpPage() {
  const router = useRouter();
  const params = useSearchParams();
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const userId = params.get("user_id");

  async function handleVerify(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      if (!userId) {
        setError("Missing user ID. Please login again.");
        return;
      }
      const res = await publicApi.post<{ status: string; data?: { token?: string }; message?: string }>(
        "/auth/verify-otp",
        { user_id: userId, otp }
      );
      const token = res.data?.data?.token;
      if (res.data?.status === "success" && token) {
        setToken(token);
        const profileRes = await api.get<{ status: string; data?: UserProfile }>("/user/profile", {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (profileRes.data?.data) {
          setProfile(profileRes.data.data);
          const role = profileRes.data.data.role;
          const sellerStatus = profileRes.data.data.seller_profile?.status;
          if (role === ROLES.ADMIN) {
            router.replace("/admin");
            return;
          }
          if (role === ROLES.SELLER && sellerStatus && sellerStatus !== "APPROVED") {
            router.replace("/seller/pending");
            return;
          }
          if (role === ROLES.SELLER) {
            router.replace("/seller");
            return;
          }
          if (sellerStatus && sellerStatus !== "APPROVED") {
            router.replace("/seller/pending");
            return;
          }
          router.replace("/home");
          return;
        }
      }
      setError(res.data?.message || "OTP verification failed.");
    } catch (err) {
      const message =
        err && typeof err === "object" && "response" in err
          ? (err as { response?: { data?: { message?: string } } }).response?.data?.message
          : null;
      setError(message || "Unable to verify OTP.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-transparent">
      <Navbar />
      <main className="max-w-md mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="card animate-fade-in-up">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 mb-4">
              <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h1 className="text-2xl font-bold text-surface-900 dark:text-surface-100">Verify OTP</h1>
            <p className="text-surface-600 dark:text-surface-400 mt-1">Enter the 6-digit code sent to your email</p>
          </div>

          <form onSubmit={handleVerify} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1.5">OTP Code</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-400">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 20l4-16m2 16l4-16M6 9h14M4 15h14" />
                  </svg>
                </span>
                <input
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  className="input pl-10 text-center text-2xl tracking-[0.5em] font-mono"
                  maxLength={6}
                  placeholder="••••••"
                  required
                />
              </div>
            </div>

            {error && <ErrorToast message={error} />}

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full"
            >
              {loading ? (
                <>
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" /></svg>
                  Verifying...
                </>
              ) : (
                <>
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  Verify OTP
                </>
              )}
            </button>

            <p className="text-center text-sm text-surface-500 dark:text-surface-400">
              Didn't receive the code?{" "}
              <button type="button" className="font-medium text-primary-600 hover:text-primary-500 dark:text-primary-400">
                Resend OTP
              </button>
            </p>
          </form>
        </div>
      </main>
    </div>
  );
}

