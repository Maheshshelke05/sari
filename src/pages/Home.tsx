import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight, Star, ShieldCheck } from "lucide-react";
import ProductCard from "../components/ProductCard";
import { Product } from "../types";

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentImage, setCurrentImage] = useState(0);
  const images = ["/img/homeback1.jpg", "/img/homeback2.jpg"];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    fetch("/api/products")
      .then((res) => res.json())
      .then((data) => {
        // Filter for jewelry products first, then show other products if needed
        const jewelryProducts = data.filter((p: Product) => p.category === "Jewellery");
        const otherProducts = data.filter((p: Product) => p.category !== "Jewellery");
        const displayProducts = [...jewelryProducts, ...otherProducts].slice(0, 4);
        setProducts(displayProducts);
        setLoading(false);
      });
  }, []);

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center overflow-hidden bg-stone-100">
        <motion.div
          key={currentImage}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="absolute inset-0"
        >
          <img
            src={images[currentImage]}
            alt="Hero Saree"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/30" />
        </motion.div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-2xl">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="inline-block text-gold font-bold tracking-[0.3em] uppercase text-xs sm:text-sm mb-4 animate-float"
            >
              ✨ जय जिजाऊ कलेक्शन ✨
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="font-serif text-5xl sm:text-7xl font-bold text-white mb-6 leading-[1.1]"
            >
              <span className="text-gradient" style={{ WebkitTextStroke: '1px white' }}>शृंगार</span> <br />
              <span className="italic text-gold drop-shadow-2xl">बाईपणाचा!</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="text-white/80 text-lg mb-10 max-w-lg"
            >
              All Types of Sarees, Ladies Clothing & Premium Jewellery. Wholesale and Retail Seller.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1 }}
              className="flex flex-wrap gap-4"
            >
              <Link
                to="/shop"
                className="bg-gradient-to-r from-maroon to-maroon-light text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-2 hover:shadow-2xl hover:scale-105 transition-all shadow-2xl shadow-maroon/40 group"
              >
                EXPLORE COLLECTION
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/about"
                className="bg-white/10 backdrop-blur-md border-2 border-white/30 text-white px-8 py-4 rounded-2xl font-bold hover:bg-white/20 hover:scale-105 transition-all"
              >
                OUR STORY
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Collection */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div className="max-w-xl">
              <span className="text-gold font-bold tracking-widest text-xs uppercase mb-3 block">Featured Products</span>
              <h2 className="font-serif text-4xl sm:text-5xl font-bold text-stone-900">Jewellery & Sarees</h2>
            </div>
            <Link to="/shop" className="text-maroon font-bold text-sm flex items-center gap-2 group">
              VIEW ALL PRODUCTS
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
            {loading
              ? Array(4).fill(0).map((_, i) => (
                  <div key={i} className="space-y-4 animate-pulse">
                    <div className="aspect-[3/4] bg-stone-100 rounded-2xl" />
                    <div className="h-4 bg-stone-100 rounded w-3/4" />
                    <div className="h-4 bg-stone-100 rounded w-1/2" />
                  </div>
                ))
              : products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
          </div>
        </div>
      </section>

      {/* Jewellery Highlight Section */}
      <section className="py-20 bg-gradient-to-br from-gold/5 to-maroon/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-gold font-bold tracking-widest text-xs uppercase mb-3 block">Premium Collection</span>
            <h2 className="font-serif text-4xl sm:text-5xl font-bold text-stone-900 mb-4">Exquisite Jewellery</h2>
            <p className="text-stone-600 max-w-2xl mx-auto">Discover our handpicked collection of premium jewellery pieces, perfect for weddings and special occasions.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gold/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <Star className="text-gold" size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-stone-900 mb-2">Premium Quality</h3>
                  <p className="text-stone-600 text-sm">Handcrafted jewellery with finest materials and traditional techniques.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gold/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <ShieldCheck className="text-gold" size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-stone-900 mb-2">Authentic Designs</h3>
                  <p className="text-stone-600 text-sm">Traditional and contemporary designs that celebrate Indian heritage.</p>
                </div>
              </div>
              <Link to="/shop" className="inline-flex items-center gap-2 bg-gradient-to-r from-maroon to-maroon-light text-white px-6 py-3 rounded-xl font-bold hover:shadow-lg transition-all">
                Explore Jewellery
                <ArrowRight size={16} />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img src="/img/jewellery/1.jpg" alt="Jewellery 1" className="w-full aspect-square object-cover rounded-2xl shadow-lg" />
              <img src="/img/jewellery/2.jpg" alt="Jewellery 2" className="w-full aspect-square object-cover rounded-2xl shadow-lg" />
            </div>
          </div>
        </div>
      </section>




    </div>
  );
}
