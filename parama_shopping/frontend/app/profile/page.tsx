"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import ProtectedRoute from "@/components/ProtectedRoute";
import Loader from "@/components/Loader";
import ErrorToast from "@/components/ErrorToast";
import api from "@/lib/axios";
import { ROLES } from "@/utils/roleGuard";
import { setProfile, type UserProfile } from "@/utils/auth";

const ROLE_LABELS: Record<number, string> = {
  [ROLES.USER]: "Customer",
  [ROLES.ADMIN]: "Administrator",
  [ROLES.SELLER]: "Seller",
};

const ROLE_BADGES: Record<number, string> = {
  [ROLES.USER]: "badge-primary",
  [ROLES.ADMIN]: "badge-danger",
  [ROLES.SELLER]: "badge-accent",
};

export default function ProfilePage() {
  const [profile, setProfileState] = useState<(UserProfile & { status?: string }) | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadProfile() {
      try {
        const res = await api.get<{ status: string; data?: UserProfile & { status?: string } }>("/user/profile");
        if (res.data?.data) {
          setProfileState(res.data.data);
          setProfile(res.data.data);
        }
      } catch {
        setError("Failed to load profile.");
      } finally {
        setLoading(false);
      }
    }
    loadProfile();
  }, []);

  return (
    <ProtectedRoute allowedRoles={[ROLES.USER, ROLES.SELLER, ROLES.ADMIN]}>
      <div className="min-h-screen">
        <Navbar />
        
        <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          {/* Header */}
          <div className="flex items-center justify-between gap-4 mb-8 animate-fade-in">
            <div>
              <h1 className="text-3xl font-bold text-surface-900 dark:text-surface-50">Profile</h1>
              <p className="text-surface-600 dark:text-surface-400 mt-2">Manage your account settings</p>
            </div>
            <Link href="/profile/edit" className="btn-primary">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
              Edit Profile
            </Link>
          </div>

          {/* Content */}
          {error && (
            <div className="mb-6">
              <ErrorToast message={error} onClose={() => setError(null)} />
            </div>
          )}
          
          {loading ? (
            <div className="py-20">
              <Loader label="Loading profile" size="lg" />
            </div>
          ) : profile ? (
            <div className="space-y-6 animate-fade-in-up">
              {/* Profile card */}
              <div className="card overflow-hidden">
                {/* Header with gradient */}
                <div className="relative h-32 bg-gradient-to-r from-primary-600 to-accent-500">
                  <div className="absolute inset-0 bg-gradient-mesh-light opacity-30" />
                </div>
                
                {/* Avatar and basic info */}
                <div className="relative px-6 pb-6">
                  <div className="-mt-16 flex flex-col sm:flex-row sm:items-end gap-4">
                    <div className="h-24 w-24 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center text-4xl font-bold text-white shadow-xl border-4 border-white dark:border-surface-800">
                      {profile.name?.charAt(0).toUpperCase() || "U"}
                    </div>
                    <div className="flex-1 pt-4 sm:pt-0">
                      <div className="flex items-center gap-3 flex-wrap">
                        <h2 className="text-2xl font-bold text-surface-900 dark:text-surface-50">
                          {profile.name}
                        </h2>
                        <span className={`badge ${ROLE_BADGES[profile.role] || 'badge-primary'}`}>
                          {ROLE_LABELS[profile.role] ?? profile.role}
                        </span>
                      </div>
                      <p className="text-surface-500 dark:text-surface-400 mt-1">{profile.email}</p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Details grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Account info */}
                <div className="card p-6">
                  <h3 className="text-lg font-semibold text-surface-900 dark:text-surface-50 mb-4 flex items-center gap-2">
                    <svg className="w-5 h-5 text-primary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                    Account Information
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm text-surface-500 dark:text-surface-400">Full Name</p>
                      <p className="font-medium text-surface-900 dark:text-surface-100">{profile.name}</p>
                    </div>
                    <div>
                      <p className="text-sm text-surface-500 dark:text-surface-400">Email Address</p>
                      <p className="font-medium text-surface-900 dark:text-surface-100">{profile.email}</p>
                    </div>
                    <div>
                      <p className="text-sm text-surface-500 dark:text-surface-400">Account Role</p>
                      <p className="font-medium text-surface-900 dark:text-surface-100">
                        {ROLE_LABELS[profile.role] ?? profile.role}
                      </p>
                    </div>
                  </div>
                </div>
                
                {/* Status & Actions */}
                <div className="card p-6">
                  <h3 className="text-lg font-semibold text-surface-900 dark:text-surface-50 mb-4 flex items-center gap-2">
                    <svg className="w-5 h-5 text-accent-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                    Account Status
                  </h3>
                  <div className="space-y-4">
                    {profile.status && (
                      <div>
                        <p className="text-sm text-surface-500 dark:text-surface-400">Status</p>
                        <span className={`badge ${profile.status === 'ACTIVE' ? 'badge-success' : 'badge-warning'}`}>
                          {profile.status}
                        </span>
                      </div>
                    )}
                    <div className="pt-4 space-y-3">
                      <Link href="/profile/edit" className="btn-secondary w-full justify-center">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                        Edit Profile
                      </Link>
                      {profile.role === ROLES.USER && (
                        <Link href="/auth/register/seller" className="btn-accent w-full justify-center">
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                          </svg>
                          Become a Seller
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="card p-12 text-center">
              <p className="text-surface-500 dark:text-surface-400">Profile not available.</p>
            </div>
          )}
        </main>
      </div>
    </ProtectedRoute>
  );
}

