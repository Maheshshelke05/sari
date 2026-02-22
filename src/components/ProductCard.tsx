import React from "react";
import { Link } from "react-router-dom";
import { ShoppingBag, Heart, Eye } from "lucide-react";
import { Product } from "../types";
import { useCartStore, useWishlistStore } from "../store";
import { motion } from "motion/react";
import { toast } from "sonner";

const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  const addItem = useCartStore((state) => state.addItem);
  const { toggleItem, isInWishlist } = useWishlistStore();
  const isWishlisted = isInWishlist(product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem(product);
    toast.success("Added to cart", {
      description: `${product.name} has been added to your shopping bag.`,
      action: {
        label: "View Cart",
        onClick: () => console.log("Open cart"),
      },
    });
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    toggleItem(product);
    if (!isWishlisted) {
      toast.success("Added to wishlist");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group"
    >
      <Link to={`/product/${product.id}`} className="block">
        <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-stone-100 mb-4">
          {/* Primary Image */}
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            referrerPolicy="no-referrer"
          />
          {/* Hover Swap Image */}
          {product.images[1] && (
            <img
              src={product.images[1]}
              alt={product.name}
              className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-700 group-hover:opacity-100"
              referrerPolicy="no-referrer"
            />
          )}

          {/* Badges */}
          {product.is_sold_out && (
            <div className="absolute top-4 left-4 bg-stone-900/80 text-white text-[10px] font-bold px-2 py-1 rounded uppercase tracking-widest backdrop-blur-sm">
              Sold Out
            </div>
          )}
          
          {/* Quick Actions */}
          <div className="absolute inset-x-4 bottom-4 flex gap-2 translate-y-12 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <button
              onClick={handleAddToCart}
              disabled={product.is_sold_out}
              className="flex-1 bg-white text-stone-900 py-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 hover:bg-maroon hover:text-white transition-colors shadow-lg"
            >
              <ShoppingBag size={14} />
              ADD TO CART
            </button>
            <button
              onClick={handleWishlist}
              className={`w-12 bg-white flex items-center justify-center rounded-xl shadow-lg transition-colors ${
                isWishlisted ? "text-maroon" : "text-stone-600 hover:text-maroon"
              }`}
            >
              <Heart size={18} fill={isWishlisted ? "currentColor" : "none"} />
            </button>
          </div>
        </div>

        <div className="space-y-1">
          <div className="flex justify-between items-start">
            <h3 className="text-sm font-medium text-stone-900 group-hover:text-maroon transition-colors line-clamp-1">
              {product.name}
            </h3>
          </div>
          <p className="text-xs text-stone-500 uppercase tracking-widest">{product.category}</p>
          <p className="text-sm font-bold text-maroon">₹{product.price.toLocaleString("en-IN")}</p>
        </div>
      </Link>
    </motion.div>
  );
};

export default ProductCard;
