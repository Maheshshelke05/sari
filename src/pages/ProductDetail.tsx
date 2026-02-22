import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { ShoppingBag, Heart, Share2, Truck, ShieldCheck, RefreshCw, Minus, Plus, ChevronRight, Star } from "lucide-react";
import { Product } from "../types";
import { useCartStore, useWishlistStore } from "../store";
import { motion, AnimatePresence } from "motion/react";
import { toast } from "sonner";
import ProductCard from "../components/ProductCard";

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const addItem = useCartStore((state) => state.addItem);
  const { toggleItem, isInWishlist } = useWishlistStore();

  useEffect(() => {
    setLoading(true);
    fetch(`/api/products/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setProduct(data);
        setLoading(false);
        // Fetch related
        fetch("/api/products")
          .then((res) => res.json())
          .then((all) => {
            setRelatedProducts(all.filter((p: Product) => p.id !== Number(id)).slice(0, 4));
          });
      });
    window.scrollTo(0, 0);
  }, [id]);

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  if (!product) return <div className="min-h-screen flex items-center justify-center">Product not found</div>;

  const isWishlisted = isInWishlist(product.id);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem(product);
    }
    toast.success("Added to cart", {
      description: `${quantity} x ${product.name} added to your bag.`,
    });
  };

  return (
    <div className="bg-white">
      {/* Breadcrumbs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-center gap-2 text-xs font-medium text-stone-400 uppercase tracking-widest">
          <Link to="/" className="hover:text-maroon transition-colors">Home</Link>
          <ChevronRight size={12} />
          <Link to="/shop" className="hover:text-maroon transition-colors">Collection</Link>
          <ChevronRight size={12} />
          <span className="text-stone-900">{product.name}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Image Gallery */}
          <div className="space-y-4">
            <motion.div
              layoutId={`product-img-${product.id}`}
              className="aspect-[3/4] rounded-3xl overflow-hidden bg-stone-100 relative group"
            >
              <img
                src={product.images[activeImage]}
                alt={product.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <button className="absolute top-6 right-6 p-3 bg-white/80 backdrop-blur-md rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity">
                <Share2 size={20} className="text-stone-900" />
              </button>
            </motion.div>
            <div className="grid grid-cols-4 gap-4">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`aspect-square rounded-xl overflow-hidden border-2 transition-all ${
                    activeImage === i ? "border-maroon" : "border-transparent opacity-60 hover:opacity-100"
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="flex flex-col">
            <div className="mb-8">
              <div className="flex items-center gap-2 mb-4">
                <div className="flex text-gold">
                  {Array(5).fill(0).map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                </div>
                <span className="text-xs text-stone-400 font-bold uppercase tracking-widest">(24 Reviews)</span>
              </div>
              <h1 className="font-serif text-4xl sm:text-5xl font-bold text-stone-900 mb-4">{product.name}</h1>
              <p className="text-stone-500 text-sm uppercase tracking-[0.2em] font-bold mb-6">{product.category} Collection</p>
              <div className="flex items-baseline gap-4">
                <span className="text-3xl font-bold text-maroon">₹{product.price.toLocaleString("en-IN")}</span>
                <span className="text-stone-400 line-through text-lg">₹{(product.price * 1.2).toLocaleString("en-IN")}</span>
                <span className="text-emerald-600 text-sm font-bold">20% OFF</span>
              </div>
            </div>

            <div className="space-y-8 mb-10">
              <p className="text-stone-600 leading-relaxed">{product.description}</p>
              
              <div className="grid grid-cols-2 gap-y-4 text-sm">
                <div className="flex flex-col gap-1">
                  <span className="text-stone-400 uppercase tracking-widest text-[10px] font-bold">Fabric</span>
                  <span className="text-stone-900 font-medium">{product.fabric}</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-stone-400 uppercase tracking-widest text-[10px] font-bold">Color</span>
                  <span className="text-stone-900 font-medium">{product.color}</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-stone-400 uppercase tracking-widest text-[10px] font-bold">Blouse</span>
                  <span className="text-stone-900 font-medium">{product.blouse_info}</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-stone-400 uppercase tracking-widest text-[10px] font-bold">Availability</span>
                  <span className={product.is_sold_out ? "text-red-500 font-bold" : "text-emerald-600 font-bold"}>
                    {product.is_sold_out ? "Sold Out" : "In Stock"}
                  </span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-4 mb-12">
              <div className="flex items-center gap-4">
                <div className="flex items-center border border-stone-200 rounded-2xl p-1 bg-stone-50">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 flex items-center justify-center hover:text-maroon transition-colors"
                  >
                    <Minus size={18} />
                  </button>
                  <span className="w-12 text-center font-bold">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-10 h-10 flex items-center justify-center hover:text-maroon transition-colors"
                  >
                    <Plus size={18} />
                  </button>
                </div>
                <button
                  onClick={handleAddToCart}
                  disabled={product.is_sold_out}
                  className="flex-1 bg-maroon text-white h-12 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-maroon-light transition-all shadow-xl shadow-maroon/20 disabled:bg-stone-300 disabled:shadow-none"
                >
                  <ShoppingBag size={20} />
                  ADD TO BAG
                </button>
                <button
                  onClick={() => toggleItem(product)}
                  className={`w-12 h-12 flex items-center justify-center rounded-2xl border transition-all ${
                    isWishlisted ? "border-maroon text-maroon bg-maroon/5" : "border-stone-200 text-stone-600 hover:border-maroon hover:text-maroon"
                  }`}
                >
                  <Heart size={20} fill={isWishlisted ? "currentColor" : "none"} />
                </button>
              </div>
              <button
                disabled={product.is_sold_out}
                className="w-full bg-stone-900 text-white h-12 rounded-2xl font-bold hover:bg-black transition-all disabled:bg-stone-300"
              >
                BUY IT NOW
              </button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-stone-100">
              <div className="flex flex-col items-center text-center gap-2">
                <Truck size={20} className="text-gold" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-stone-500">Free Shipping</span>
              </div>
              <div className="flex flex-col items-center text-center gap-2">
                <ShieldCheck size={20} className="text-gold" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-stone-500">Secure Payment</span>
              </div>
              <div className="flex flex-col items-center text-center gap-2">
                <RefreshCw size={20} className="text-gold" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-stone-500">Easy Returns</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <section className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold text-stone-900 mb-12 text-center">You May Also Like</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
