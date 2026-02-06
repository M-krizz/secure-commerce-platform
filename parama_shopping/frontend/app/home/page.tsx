"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import { type Product } from "@/components/ProductCard";

const MOCK_PRODUCTS: (Product & { image?: string })[] = [
  {
    product_id: 1,
    name: "Nova Wireless Headphones",
    description: "Studio-grade sound with 40-hour battery life.",
    category: "Electronics",
    price: 2499,
    stock: 32,
    image: "https://images.unsplash.com/photo-1518441902113-f5a56a9c2c0c?auto=format&fit=crop&w=800&q=80",
  },
  {
    product_id: 2,
    name: "Urban Carry Backpack",
    description: "Water-resistant with padded laptop compartment.",
    category: "Accessories",
    price: 1799,
    stock: 18,
    image: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=800&q=80",
  },
  {
    product_id: 3,
    name: "Aura Desk Lamp",
    description: "Warm LED glow with touch dimming control.",
    category: "Home",
    price: 899,
    stock: 25,
    image: "https://images.unsplash.com/photo-1481277542470-605612bd2d61?auto=format&fit=crop&w=800&q=80",
  },
  {
    product_id: 4,
    name: "Everyday Sneakers",
    description: "Cushioned sole built for all-day comfort.",
    category: "Footwear",
    price: 2199,
    stock: 21,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
  },
  {
    product_id: 5,
    name: "Zen Brew Coffee Set",
    description: "Premium beans and ceramic pour-over kit.",
    category: "Kitchen",
    price: 1299,
    stock: 44,
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80",
  },
  {
    product_id: 6,
    name: "Smart Fitness Band",
    description: "Track workouts, sleep, and heart rate.",
    category: "Fitness",
    price: 1399,
    stock: 54,
    image: "https://images.unsplash.com/photo-1517430816045-df4b7de11d1d?auto=format&fit=crop&w=800&q=80",
  },
];

const features = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: "Secure Authentication",
    description: "JWT + OTP two-factor authentication for maximum security",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    title: "Role-Based Access",
    description: "Dedicated dashboards for users, sellers, and admins",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: "Fast Checkout",
    description: "Streamlined ordering with delivery tracking",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
      </svg>
    ),
    title: "Curated Selection",
    description: "Quality products across tech, fashion, and home",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Left content */}
              <div className="animate-fade-in-up">
                <span className="inline-flex items-center gap-2 rounded-full bg-primary-100 dark:bg-primary-900/50 px-4 py-1.5 text-sm font-semibold text-primary-700 dark:text-primary-300 mb-6">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-500"></span>
                  </span>
                  New arrivals every week
                </span>
                
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-surface-900 dark:text-surface-50 leading-tight">
                  Shop smarter with a{" "}
                  <span className="gradient-text">modern marketplace</span>
                </h1>
                
                <p className="mt-6 text-lg text-surface-600 dark:text-surface-400 max-w-xl">
                  Browse trending products without logging in. Create an account to unlock secure ordering, OTP verification,
                  and real-time order tracking.
                </p>
                
                <div className="mt-8 flex flex-wrap gap-4">
                  <Link href="/products" className="btn-primary">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                    </svg>
                    Explore Products
                  </Link>
                  <Link href="/login" className="btn-secondary">
                    Sign in to order
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                </div>
                
                {/* Stats */}
                <div className="mt-12 grid grid-cols-3 gap-8">
                  <div>
                    <p className="text-3xl font-bold gradient-text">500+</p>
                    <p className="text-sm text-surface-500 dark:text-surface-400 mt-1">Products</p>
                  </div>
                  <div>
                    <p className="text-3xl font-bold gradient-text">50+</p>
                    <p className="text-sm text-surface-500 dark:text-surface-400 mt-1">Sellers</p>
                  </div>
                  <div>
                    <p className="text-3xl font-bold gradient-text">10K+</p>
                    <p className="text-sm text-surface-500 dark:text-surface-400 mt-1">Orders</p>
                  </div>
                </div>
              </div>
              
              {/* Right content - Feature card */}
              <div className="relative animate-fade-in animation-delay-200">
                <div className="absolute inset-0 bg-gradient-to-r from-primary-500/20 to-accent-500/20 rounded-3xl blur-3xl" />
                <div className="relative rounded-3xl bg-gradient-to-br from-surface-900 via-surface-800 to-surface-900 dark:from-surface-800 dark:via-surface-700 dark:to-surface-800 p-8 shadow-2xl border border-surface-700/50">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
                      <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    </div>
                    <h2 className="text-xl font-semibold text-white">Why Parama Shop?</h2>
                  </div>
                  
                  <div className="space-y-4">
                    {features.map((feature, index) => (
                      <div key={index} className="flex gap-4 p-3 rounded-xl bg-surface-800/50 dark:bg-surface-600/30 border border-surface-700/50">
                        <div className="flex-shrink-0 h-10 w-10 rounded-lg bg-gradient-to-br from-primary-600/20 to-accent-600/20 flex items-center justify-center text-primary-400">
                          {feature.icon}
                        </div>
                        <div>
                          <h3 className="font-medium text-white text-sm">{feature.title}</h3>
                          <p className="text-xs text-surface-400 mt-0.5">{feature.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Products Section */}
        <section className="py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between gap-4 flex-wrap mb-10">
              <div>
                <h2 className="text-3xl font-bold text-surface-900 dark:text-surface-50">Featured Picks</h2>
                <p className="text-surface-600 dark:text-surface-400 mt-2">Curated products for you</p>
              </div>
              <Link 
                href="/products" 
                className="group inline-flex items-center gap-2 text-sm font-semibold text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 transition-colors"
              >
                View all products
                <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {MOCK_PRODUCTS.map((product, index) => (
                <div 
                  key={product.product_id} 
                  className="group card card-hover overflow-hidden animate-fade-in-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {/* Image */}
                  <div className="relative h-48 overflow-hidden">
                    <div
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                      style={{ backgroundImage: `url(${product.image})` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    
                    {/* Category badge */}
                    <div className="absolute top-3 left-3">
                      <span className="badge badge-primary backdrop-blur-sm">
                        {product.category}
                      </span>
                    </div>
                  </div>
                  
                  {/* Content */}
                  <div className="p-5 space-y-3">
                    <h3 className="font-semibold text-lg text-surface-900 dark:text-surface-100 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-sm text-surface-600 dark:text-surface-400 line-clamp-2">
                      {product.description}
                    </p>
                    
                    <div className="flex items-center justify-between pt-3 border-t border-surface-100 dark:border-surface-700">
                      <p className="text-xl font-bold gradient-text">₹{product.price.toLocaleString()}</p>
                      <span className="badge badge-success">
                        {product.stock} in stock
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-3 pt-2">
                      <button className="btn-secondary !py-2 text-xs">
                        View Details
                      </button>
                      <button className="btn-primary !py-2 text-xs">
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative rounded-3xl overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-primary-600 to-accent-500" />
              <div className="absolute inset-0 bg-gradient-mesh-light opacity-30" />
              
              <div className="relative px-8 py-16 sm:px-16 sm:py-20 text-center">
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                  Ready to start shopping?
                </h2>
                <p className="text-lg text-white/80 max-w-2xl mx-auto mb-8">
                  Join thousands of happy customers. Create your account today and get exclusive deals.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <Link 
                    href="/auth/register" 
                    className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-primary-600 shadow-lg hover:bg-surface-50 transition-colors"
                  >
                    Create Account
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                  <Link 
                    href="/auth/register/seller" 
                    className="inline-flex items-center gap-2 rounded-xl border-2 border-white/30 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
                  >
                    Become a Seller
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-surface-200 dark:border-surface-700 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-primary-600 to-primary-500 flex items-center justify-center">
                <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
              </div>
              <span className="font-bold text-surface-900 dark:text-surface-100">Parama Shop</span>
            </div>
            <p className="text-sm text-surface-500 dark:text-surface-400">
              © 2026 Parama Shopping. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

