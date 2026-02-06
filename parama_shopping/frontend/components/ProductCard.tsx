"use client";

export type Product = {
  product_id?: number;
  name: string;
  description?: string;
  category?: string;
  price: number;
  stock?: number;
  image?: string;
  shop_name?: string | null;
};

type ProductCardProps = {
  product: Product;
  showAddToCart?: boolean;
  onAddToCart?: () => void;
};

export default function ProductCard({ product, showAddToCart, onAddToCart }: ProductCardProps) {
  return (
    <div className="group card card-hover overflow-hidden">
      {/* Image container */}
      <div className="relative overflow-hidden">
        {product.image ? (
          <div
            className="h-48 w-full bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
            style={{ backgroundImage: `url(${product.image})` }}
          />
        ) : (
          <div className="h-48 w-full bg-gradient-to-br from-primary-100 to-accent-100 dark:from-primary-900/30 dark:to-accent-900/30 flex items-center justify-center">
            <svg className="w-16 h-16 text-primary-300 dark:text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
          </div>
        )}
        
        {/* Category badge */}
        {product.category && (
          <div className="absolute top-3 left-3">
            <span className="badge badge-primary backdrop-blur-sm">
              {product.category}
            </span>
          </div>
        )}
        
        {/* Stock indicator */}
        {product.stock != null && (
          <div className="absolute top-3 right-3">
            <span className={`badge ${product.stock > 0 ? 'badge-success' : 'badge-danger'}`}>
              {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
            </span>
          </div>
        )}

        {/* Gradient overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      </div>

      {/* Content */}
      <div className="p-5 space-y-3">
        <div>
          <h3 className="font-semibold text-lg text-surface-900 dark:text-surface-100 line-clamp-1 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
            {product.name}
          </h3>
          {product.shop_name && (
            <p className="text-xs text-surface-500 dark:text-surface-400 mt-1 flex items-center gap-1">
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
              {product.shop_name}
            </p>
          )}
        </div>

        {product.description && (
          <p className="text-surface-600 dark:text-surface-400 text-sm line-clamp-2">
            {product.description}
          </p>
        )}

        <div className="flex items-center justify-between pt-2 border-t border-surface-100 dark:border-surface-700">
          <div>
            <p className="text-xs text-surface-500 dark:text-surface-400">Price</p>
            <p className="text-xl font-bold gradient-text">₹{product.price.toLocaleString()}</p>
          </div>
          
          {showAddToCart && onAddToCart && (
            <button
              type="button"
              onClick={onAddToCart}
              disabled={product.stock === 0}
              className="btn-primary !py-2"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              Add
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
