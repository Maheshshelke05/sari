import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Filter, ChevronDown, SlidersHorizontal } from "lucide-react";
import ProductCard from "../components/ProductCard";
import { Product } from "../types";
import { motion, AnimatePresence } from "motion/react";

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState("newest");
  const [showFilters, setShowFilters] = useState(false);

  const category = searchParams.get("category");
  const searchQuery = searchParams.get("search");

  useEffect(() => {
    fetch("/api/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    let result = [...products];
    
    // Filter by category
    if (category) {
      result = result.filter((p) => p.category === category);
    }
    
    // Filter by search query
    if (searchQuery) {
      result = result.filter((p) => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Sort products
    if (sortBy === "price-low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-high") {
      result.sort((a, b) => b.price - a.price);
    }

    setFilteredProducts(result);
  }, [products, category, searchQuery, sortBy]);

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-stone-50 py-16 border-b border-stone-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-stone-900 mb-4">
            {searchQuery ? `Search Results for "${searchQuery}"` : category ? `${category} Collection` : "All Collections"}
          </h1>
          <p className="text-stone-500 max-w-2xl mx-auto">
            Browse through our exclusive range of premium sarees, crafted with love and tradition.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-6 mb-12">
          <div className="flex items-center gap-4 w-full sm:w-auto">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-4 py-2.5 bg-stone-50 rounded-xl text-sm font-bold border border-stone-200 hover:bg-stone-100 transition-colors"
            >
              <SlidersHorizontal size={18} />
              FILTERS
            </button>
            <div className="text-sm text-stone-500">
              Showing <span className="font-bold text-stone-900">{filteredProducts.length}</span> products
            </div>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <span className="text-sm text-stone-500 whitespace-nowrap">Sort by:</span>
            <div className="relative flex-1 sm:flex-none">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none w-full bg-stone-50 border border-stone-200 px-4 py-2.5 pr-10 rounded-xl text-sm font-bold focus:outline-none focus:ring-2 focus:ring-maroon/20 transition-all cursor-pointer"
              >
                <option value="newest">Newest Arrivals</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
              <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-stone-400" />
            </div>
          </div>
        </div>

        <div className="flex gap-12">
          {/* Filters Sidebar (Desktop) */}
          <aside className="hidden lg:block w-64 shrink-0 space-y-10">
            <div>
              <h3 className="font-serif text-lg font-bold text-stone-900 mb-6 uppercase tracking-wider">Categories</h3>
              <div className="space-y-3">
                {["All", "Navari", "Wedding", "Designer", "Traditional", "Jewellery"].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSearchParams(cat === "All" ? {} : { category: cat })}
                    className={`block w-full text-left text-sm transition-colors ${
                      (category === cat || (!category && cat === "All"))
                        ? "text-maroon font-bold"
                        : "text-stone-600 hover:text-maroon"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-serif text-lg font-bold text-stone-900 mb-6 uppercase tracking-wider">Price Range</h3>
              <div className="space-y-3">
                {["Under ₹5,000", "₹5,000 - ₹10,000", "₹10,000 - ₹20,000", "Above ₹20,000"].map((range) => (
                  <label key={range} className="flex items-center gap-3 cursor-pointer group">
                    <input type="checkbox" className="w-4 h-4 rounded border-stone-300 text-maroon focus:ring-maroon" />
                    <span className="text-sm text-stone-600 group-hover:text-maroon transition-colors">{range}</span>
                  </label>
                ))}
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-1">
            {loading ? (
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
                {Array(6).fill(0).map((_, i) => (
                  <div key={i} className="space-y-4 animate-pulse">
                    <div className="aspect-[3/4] bg-stone-100 rounded-2xl" />
                    <div className="h-4 bg-stone-100 rounded w-3/4" />
                    <div className="h-4 bg-stone-100 rounded w-1/2" />
                  </div>
                ))}
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="text-center py-24 bg-stone-50 rounded-3xl">
                <h3 className="font-serif text-xl font-bold text-stone-900 mb-2">No products found</h3>
                <p className="text-stone-500 mb-6">Try adjusting your filters or search criteria.</p>
                <button
                  onClick={() => setSearchParams({})}
                  className="bg-maroon text-white px-8 py-3 rounded-xl text-sm font-bold hover:bg-maroon-light transition-colors"
                >
                  CLEAR ALL FILTERS
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
