"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import ProductCard, { type Product } from "@/components/ProductCard";
import Loader from "@/components/Loader";
import ErrorToast, { SuccessToast } from "@/components/ErrorToast";
import api from "@/lib/axios";
import { addToCart } from "@/utils/cart";

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  useEffect(() => {
    async function loadProducts() {
      try {
        const res = await api.get<{ status: string; data?: Product[] }>("/product/all");
        setProducts(res.data?.data ?? []);
      } catch {
        setError("Failed to load products.");
      } finally {
        setLoading(false);
      }
    }
    loadProducts();
  }, []);

  function handleAdd(product: Product) {
    addToCart(product);
    setSuccess(`${product.name} added to cart!`);
    setTimeout(() => setSuccess(null), 2000);
  }

  // Get unique categories
  const categories = ["all", ...Array.from(new Set(products.map(p => p.category).filter(Boolean)))];

  // Filter products
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.description?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-8">
          <div className="animate-fade-in">
            <h1 className="text-3xl font-bold text-surface-900 dark:text-surface-50">Products</h1>
            <p className="text-surface-600 dark:text-surface-400 mt-2">
              Browse all available items from our sellers
            </p>
          </div>
          
          {/* Search and filters */}
          <div className="flex flex-col sm:flex-row gap-3 animate-fade-in animation-delay-100">
            {/* Search */}
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg className="h-5 w-5 text-surface-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="input !pl-10 w-full sm:w-64"
              />
            </div>
            
            {/* Category filter */}
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="input w-full sm:w-auto"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat === "all" ? "All Categories" : cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Notifications */}
        {error && (
          <div className="mb-6 animate-fade-in-down">
            <ErrorToast message={error} onClose={() => setError(null)} />
          </div>
        )}
        {success && (
          <div className="fixed bottom-6 right-6 z-50 animate-fade-in-up">
            <SuccessToast message={success} onClose={() => setSuccess(null)} />
          </div>
        )}

        {/* Content */}
        {loading ? (
          <div className="py-20">
            <Loader label="Loading products" size="lg" />
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="card p-12 text-center animate-fade-in">
            <div className="h-20 w-20 rounded-full bg-surface-100 dark:bg-surface-700 flex items-center justify-center mx-auto mb-4">
              <svg className="w-10 h-10 text-surface-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-surface-900 dark:text-surface-100">No products found</h3>
            <p className="text-surface-500 dark:text-surface-400 mt-2">
              {searchQuery || selectedCategory !== "all" 
                ? "Try adjusting your search or filter" 
                : "Check back later for new products"}
            </p>
          </div>
        ) : (
          <>
            {/* Results count */}
            <div className="flex items-center justify-between mb-6">
              <p className="text-sm text-surface-500 dark:text-surface-400">
                Showing <span className="font-medium text-surface-900 dark:text-surface-100">{filteredProducts.length}</span> product{filteredProducts.length !== 1 ? 's' : ''}
              </p>
            </div>
            
            {/* Products grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map((product, index) => (
                <div
                  key={product.product_id}
                  className="animate-fade-in-up"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <ProductCard 
                    product={product} 
                    showAddToCart 
                    onAddToCart={() => handleAdd(product)} 
                  />
                </div>
              ))}
            </div>
          </>
        )}
      </main>
    </div>
  );
}

