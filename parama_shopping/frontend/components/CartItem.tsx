"use client";

import type { Product } from "@/components/ProductCard";

export type CartItem = Product & { quantity: number };

type CartItemProps = {
  item: CartItem;
  onIncrease: () => void;
  onDecrease: () => void;
  onRemove: () => void;
};

export default function CartItemRow({ item, onIncrease, onDecrease, onRemove }: CartItemProps) {
  const subtotal = item.price * item.quantity;
  
  return (
    <div className="card p-4 transition-all hover:shadow-md">
      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
        {/* Product image placeholder */}
        <div className="flex-shrink-0 h-20 w-20 rounded-xl bg-gradient-to-br from-primary-100 to-accent-100 dark:from-primary-900/30 dark:to-accent-900/30 flex items-center justify-center">
          {item.image ? (
            <div 
              className="h-full w-full rounded-xl bg-cover bg-center"
              style={{ backgroundImage: `url(${item.image})` }}
            />
          ) : (
            <svg className="w-8 h-8 text-primary-400 dark:text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
          )}
        </div>
        
        {/* Product info */}
        <div className="flex-1 min-w-0">
          <h3 className="text-base font-semibold text-surface-900 dark:text-surface-100 truncate">
            {item.name}
          </h3>
          <p className="text-sm text-surface-500 dark:text-surface-400 mt-0.5">
            ₹{item.price.toLocaleString()} each
          </p>
          {item.category && (
            <span className="badge badge-primary mt-2">{item.category}</span>
          )}
        </div>
        
        {/* Quantity controls */}
        <div className="flex items-center gap-4">
          <div className="flex items-center rounded-xl border border-surface-200 dark:border-surface-600 bg-surface-50 dark:bg-surface-700 overflow-hidden">
            <button
              type="button"
              onClick={onDecrease}
              disabled={item.quantity <= 1}
              className="px-3 py-2 text-surface-600 dark:text-surface-400 hover:bg-surface-100 dark:hover:bg-surface-600 transition-colors disabled:opacity-50"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
              </svg>
            </button>
            <span className="px-4 py-2 text-sm font-semibold text-surface-900 dark:text-surface-100 min-w-[3rem] text-center">
              {item.quantity}
            </span>
            <button
              type="button"
              onClick={onIncrease}
              className="px-3 py-2 text-surface-600 dark:text-surface-400 hover:bg-surface-100 dark:hover:bg-surface-600 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
            </button>
          </div>
          
          {/* Subtotal */}
          <div className="text-right min-w-[5rem]">
            <p className="text-xs text-surface-500 dark:text-surface-400">Subtotal</p>
            <p className="font-semibold gradient-text">₹{subtotal.toLocaleString()}</p>
          </div>
          
          {/* Remove button */}
          <button
            type="button"
            onClick={onRemove}
            className="p-2 rounded-lg text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/20 transition-colors"
            aria-label="Remove item"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
