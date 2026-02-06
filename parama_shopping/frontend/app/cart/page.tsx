"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import ProtectedRoute from "@/components/ProtectedRoute";
import CartItemRow, { type CartItem } from "@/components/CartItem";
import ErrorToast from "@/components/ErrorToast";
import api from "@/lib/axios";
import { ROLES } from "@/utils/roleGuard";
import { getProfile } from "@/utils/auth";
import { getCart, updateQuantity, removeFromCart, clearCart } from "@/utils/cart";

export default function CartPage() {
  const profile = getProfile();
  const sellerStatus = profile?.seller_profile?.status;
  const [cart, setCartState] = useState<CartItem[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [transactionId, setTransactionId] = useState<string | null>(null);
  const [delivery, setDelivery] = useState({
    name: "",
    phone: "",
    address_line1: "",
    address_line2: "",
    city: "",
    state: "",
    postal_code: "",
    country: "",
  });

  useEffect(() => {
    setCartState(getCart());
  }, []);

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  function handleIncrease(id?: number) {
    const updated = updateQuantity(id, 1);
    setCartState(updated);
  }

  function handleDecrease(id?: number) {
    const updated = updateQuantity(id, -1);
    setCartState(updated);
  }

  function handleRemove(id?: number) {
    const updated = removeFromCart(id);
    setCartState(updated);
  }

  async function placeOrder() {
    if (cart.length === 0) {
      setError("Cart is empty.");
      return;
    }
    if (
      !delivery.name.trim() ||
      !delivery.phone.trim() ||
      !delivery.address_line1.trim() ||
      !delivery.city.trim() ||
      !delivery.state.trim() ||
      !delivery.postal_code.trim() ||
      !delivery.country.trim()
    ) {
      setError("Please fill in all required delivery details.");
      return;
    }

    setError(null);
    setSuccess(null);
    setIsSubmitting(true);
    setTransactionId(null);

    try {
      const items = cart.map((item) => ({
        product_id: item.product_id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
      }));
      const res = await api.post<{ status: string; data?: { transaction_id?: string } }>("/order/place", {
        items,
        total,
        timestamp: new Date().toISOString(),
        delivery: {
          name: delivery.name.trim(),
          phone: delivery.phone.trim(),
          address_line1: delivery.address_line1.trim(),
          address_line2: delivery.address_line2.trim(),
          city: delivery.city.trim(),
          state: delivery.state.trim(),
          postal_code: delivery.postal_code.trim(),
          country: delivery.country.trim(),
        },
      });
      setSuccess("Order placed successfully.");
      setTransactionId(res.data?.data?.transaction_id ?? null);
      clearCart();
      setCartState([]);
      setDelivery({
        name: "",
        phone: "",
        address_line1: "",
        address_line2: "",
        city: "",
        state: "",
        postal_code: "",
        country: "",
      });
    } catch (err) {
      const message =
        err && typeof err === "object" && "response" in err
          ? (err as { response?: { data?: { message?: string } } }).response?.data?.message
          : null;
      setError(message || "Failed to place order.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <ProtectedRoute allowedRoles={[ROLES.USER]}>
      <div className="min-h-screen bg-transparent text-slate-900">
        <Navbar />
        <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          {sellerStatus && sellerStatus !== "APPROVED" ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
              <h1 className="text-2xl font-semibold">Seller verification pending</h1>
              <p className="mt-2 text-slate-600">
                Your seller request is awaiting admin approval. You can manage your status from the Seller Status page.
              </p>
              <a
                href="/seller/pending"
                className="mt-6 inline-flex items-center justify-center rounded-md bg-slate-900 px-5 py-2 text-sm font-semibold text-white hover:bg-slate-800"
              >
                View seller status
              </a>
            </div>
          ) : (
            <>
              <div className="mb-8 animate-fade-in">
                <h1 className="text-3xl font-bold text-surface-900 dark:text-surface-50">Your Cart</h1>
                <p className="text-surface-600 dark:text-surface-400 mt-2">Review items and enter delivery details</p>
              </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart items */}
            <div className="lg:col-span-2 space-y-4">
              {cart.length === 0 ? (
                <div className="card p-12 text-center animate-fade-in">
                  <div className="h-20 w-20 rounded-full bg-surface-100 dark:bg-surface-700 flex items-center justify-center mx-auto mb-4">
                    <svg className="w-10 h-10 text-surface-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-surface-900 dark:text-surface-100">Your cart is empty</h3>
                  <p className="text-surface-500 dark:text-surface-400 mt-2">Add some products to get started</p>
                  <a href="/products" className="btn-primary mt-6 inline-flex">
                    Browse Products
                  </a>
                </div>
              ) : (
                <div className="space-y-4">
                  {cart.map((item, index) => (
                    <div 
                      key={item.product_id} 
                      className="animate-fade-in-up"
                      style={{ animationDelay: `${index * 50}ms` }}
                    >
                      <CartItemRow
                        item={item}
                        onIncrease={() => handleIncrease(item.product_id)}
                        onDecrease={() => handleDecrease(item.product_id)}
                        onRemove={() => handleRemove(item.product_id)}
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Sidebar - Delivery & Checkout */}
            <div className="space-y-6">
              {/* Delivery details */}
              <div className="card p-6 animate-fade-in animation-delay-200">
                <h2 className="text-lg font-semibold text-surface-900 dark:text-surface-50 mb-4 flex items-center gap-2">
                  <svg className="w-5 h-5 text-primary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  Delivery Details
                </h2>
                <div className="space-y-3">
                  <input
                    value={delivery.name}
                    onChange={(e) => setDelivery((d) => ({ ...d, name: e.target.value }))}
                    placeholder="Full name *"
                    className="input"
                  />
                  <input
                    value={delivery.phone}
                    onChange={(e) => setDelivery((d) => ({ ...d, phone: e.target.value }))}
                    placeholder="Phone *"
                    className="input"
                  />
                  <input
                    value={delivery.address_line1}
                    onChange={(e) => setDelivery((d) => ({ ...d, address_line1: e.target.value }))}
                    placeholder="Address line 1 *"
                    className="input"
                  />
                  <input
                    value={delivery.address_line2}
                    onChange={(e) => setDelivery((d) => ({ ...d, address_line2: e.target.value }))}
                    placeholder="Address line 2"
                    className="input"
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      value={delivery.city}
                      onChange={(e) => setDelivery((d) => ({ ...d, city: e.target.value }))}
                      placeholder="City *"
                      className="input"
                    />
                    <input
                      value={delivery.state}
                      onChange={(e) => setDelivery((d) => ({ ...d, state: e.target.value }))}
                      placeholder="State *"
                      className="input"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      value={delivery.postal_code}
                      onChange={(e) => setDelivery((d) => ({ ...d, postal_code: e.target.value }))}
                      placeholder="Postal code *"
                      className="input"
                    />
                    <input
                      value={delivery.country}
                      onChange={(e) => setDelivery((d) => ({ ...d, country: e.target.value }))}
                      placeholder="Country *"
                      className="input"
                    />
                  </div>
                </div>
              </div>

              {/* Order summary */}
              <div className="card p-6 animate-fade-in animation-delay-300">
                <h2 className="text-lg font-semibold text-surface-900 dark:text-surface-50 mb-4 flex items-center gap-2">
                  <svg className="w-5 h-5 text-accent-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                  Order Summary
                </h2>
                
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between text-surface-600 dark:text-surface-400">
                    <span>Subtotal ({cart.length} items)</span>
                    <span>₹{total.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-surface-600 dark:text-surface-400">
                    <span>Shipping</span>
                    <span className="text-accent-600 dark:text-accent-400">Free</span>
                  </div>
                  <div className="border-t border-surface-200 dark:border-surface-700 pt-3">
                    <div className="flex justify-between text-lg font-bold text-surface-900 dark:text-surface-50">
                      <span>Total</span>
                      <span className="gradient-text">₹{total.toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                {error && (
                  <div className="mt-4">
                    <ErrorToast message={error} onClose={() => setError(null)} />
                  </div>
                )}
                
                {success && (
                  <div className="mt-4 p-4 rounded-xl bg-emerald-50 dark:bg-emerald-900/30 border border-emerald-200 dark:border-emerald-800">
                    <div className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="text-sm font-medium text-emerald-700 dark:text-emerald-300">{success}</span>
                    </div>
                    {transactionId && (
                      <p className="mt-2 text-xs text-emerald-600 dark:text-emerald-400">
                        Transaction ID: <span className="font-mono font-semibold">{transactionId}</span>
                      </p>
                    )}
                  </div>
                )}

                <button
                  type="button"
                  onClick={placeOrder}
                  disabled={isSubmitting || cart.length === 0}
                  className="btn-primary w-full mt-4 !py-3"
                >
                  {isSubmitting ? (
                    <>
                      <span className="inline-flex h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      Place Order
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
            </>
          )}
        </main>
      </div>
    </ProtectedRoute>
  );
}

