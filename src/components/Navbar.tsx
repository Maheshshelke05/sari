import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Search, User, ShoppingBag, Heart, Menu, X } from "lucide-react";
import { useCartStore, useWishlistStore } from "../store";
import { motion, AnimatePresence } from "motion/react";

export default function Navbar({ onCartClick }: { onCartClick: () => void }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const cartItems = useCartStore((state) => state.items);
  const wishlistItems = useWishlistStore((state) => state.items);
  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const wishlistCount = wishlistItems.length;
  const location = useLocation();
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery("");
      setShowSearch(false);
    }
  };

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  return (
    <nav
      className={`sticky top-0 z-40 transition-all duration-300 ${
        isScrolled ? "bg-white/95 backdrop-blur-xl shadow-lg py-3" : "bg-white py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden p-2 text-stone-600"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <Menu size={24} />
          </button>

          {/* Logo */}
          <Link to="/" className="flex flex-col items-center group">
            <span className="font-serif text-xl sm:text-2xl font-bold text-maroon tracking-tighter leading-none group-hover:scale-105 transition-transform">
              जय जिजाऊ कलेक्शन
            </span>
            <span className="text-[10px] sm:text-xs tracking-[0.2em] text-gold font-medium uppercase">
              शृंगार बाईपणाचा!
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center space-x-8">
            <Link to="/" className="text-sm font-semibold hover:text-maroon transition-colors relative group">
              HOME
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-maroon group-hover:w-full transition-all"></span>
            </Link>
            <Link to="/shop" className="text-sm font-semibold hover:text-maroon transition-colors relative group">
              COLLECTION
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-maroon group-hover:w-full transition-all"></span>
            </Link>
            <Link to="/about" className="text-sm font-semibold hover:text-maroon transition-colors relative group">
              OUR STORY
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-maroon group-hover:w-full transition-all"></span>
            </Link>
            <Link to="/contact" className="text-sm font-semibold hover:text-maroon transition-colors relative group">
              CONTACT
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-maroon group-hover:w-full transition-all"></span>
            </Link>
          </div>

          {/* Icons */}
          <div className="flex items-center space-x-2 sm:space-x-5">
            <button 
              onClick={() => setShowSearch(!showSearch)}
              className="p-2 text-stone-600 hover:text-maroon transition-all hover:scale-110 hidden sm:block"
            >
              <Search size={20} />
            </button>
            <Link to="/account" className="p-2 text-stone-600 hover:text-maroon transition-all hover:scale-110">
              <User size={20} />
            </Link>
            <Link to="/wishlist" className="p-2 text-stone-600 hover:text-maroon transition-all hover:scale-110 relative">
              <Heart size={20} />
              {wishlistCount > 0 && (
                <span className="absolute top-0 right-0 bg-maroon text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center animate-pulse">
                  {wishlistCount}
                </span>
              )}
            </Link>
            <button
              onClick={onCartClick}
              className="p-2 text-stone-600 hover:text-maroon transition-all hover:scale-110 relative"
            >
              <ShoppingBag size={20} />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-maroon text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center animate-pulse">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Search Bar */}
        <AnimatePresence>
          {showSearch && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="border-t border-stone-200 pt-4 mt-4"
            >
              <form onSubmit={handleSearch} className="max-w-md mx-auto">
                <div className="relative">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search products..."
                    className="w-full px-4 py-3 pr-12 border border-stone-200 rounded-xl focus:ring-2 focus:ring-maroon/20 focus:border-maroon"
                    autoFocus
                  />
                  <button
                    type="submit"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-maroon"
                  >
                    <Search size={20} />
                  </button>
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/50 z-50 lg:hidden"
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 left-0 w-4/5 max-w-sm bg-white z-50 lg:hidden p-6 shadow-2xl"
            >
              <div className="flex justify-between items-center mb-8">
                <span className="font-serif text-xl font-bold text-maroon">Menu</span>
                <button onClick={() => setIsMobileMenuOpen(false)}>
                  <X size={24} />
                </button>
              </div>
              <div className="flex flex-col space-y-6">
                <Link to="/" className="text-lg font-medium border-b border-stone-100 pb-2">Home</Link>
                <Link to="/shop" className="text-lg font-medium border-b border-stone-100 pb-2">Collection</Link>
                <Link to="/about" className="text-lg font-medium border-b border-stone-100 pb-2">Our Story</Link>
                <Link to="/contact" className="text-lg font-medium border-b border-stone-100 pb-2">Contact</Link>
                <Link to="/account" className="text-lg font-medium border-b border-stone-100 pb-2">Account</Link>
                <Link to="/wishlist" className="text-lg font-medium border-b border-stone-100 pb-2">Wishlist</Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
}
