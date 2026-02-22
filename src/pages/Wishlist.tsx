import { useWishlistStore } from "../store";
import ProductCard from "../components/ProductCard";
import { Heart } from "lucide-react";

export default function Wishlist() {
  const { items } = useWishlistStore();

  return (
    <div className="min-h-screen bg-stone-50 pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Heart className="text-maroon" size={32} />
            <h1 className="font-serif text-4xl font-bold text-stone-900">My Wishlist</h1>
          </div>
          <p className="text-stone-600">Your favorite products saved for later</p>
        </div>

        {items.length === 0 ? (
          <div className="text-center py-16">
            <Heart size={64} className="text-stone-300 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-stone-900 mb-2">Your wishlist is empty</h2>
            <p className="text-stone-600 mb-6">Start adding products you love!</p>
            <a href="/shop" className="bg-maroon text-white px-6 py-3 rounded-xl font-bold hover:bg-maroon-light transition-colors">
              Browse Products
            </a>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {items.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}