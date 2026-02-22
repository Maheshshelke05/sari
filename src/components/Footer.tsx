import { Link } from "react-router-dom";
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin, Truck, ShieldCheck, RefreshCw, Star } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-stone-50 border-t border-stone-200 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Features Section */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-16 pb-12 border-b border-stone-200">
          <div className="flex flex-col items-center text-center space-y-2">
            <div className="w-12 h-12 bg-gradient-to-br from-maroon to-maroon-light text-white rounded-2xl flex items-center justify-center mb-2">
              <Truck size={20} />
            </div>
            <h3 className="text-sm font-bold text-stone-900">Free Shipping</h3>
            <p className="text-xs text-stone-500">On orders above ₹5000</p>
          </div>
          <div className="flex flex-col items-center text-center space-y-2">
            <div className="w-12 h-12 bg-gradient-to-br from-maroon to-maroon-light text-white rounded-2xl flex items-center justify-center mb-2">
              <ShieldCheck size={20} />
            </div>
            <h3 className="text-sm font-bold text-stone-900">Authentic Quality</h3>
            <p className="text-xs text-stone-500">100% Handpicked Sarees</p>
          </div>
          <div className="flex flex-col items-center text-center space-y-2">
            <div className="w-12 h-12 bg-gradient-to-br from-maroon to-maroon-light text-white rounded-2xl flex items-center justify-center mb-2">
              <RefreshCw size={20} />
            </div>
            <h3 className="text-sm font-bold text-stone-900">Easy Returns</h3>
            <p className="text-xs text-stone-500">7-day return policy</p>
          </div>
          <div className="flex flex-col items-center text-center space-y-2">
            <div className="w-12 h-12 bg-gradient-to-br from-maroon to-maroon-light text-white rounded-2xl flex items-center justify-center mb-2">
              <Star size={20} />
            </div>
            <h3 className="text-sm font-bold text-stone-900">Premium Service</h3>
            <p className="text-xs text-stone-500">Personalized assistance</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <Link to="/" className="flex flex-col mb-6">
              <span className="font-serif text-2xl font-bold text-maroon tracking-tighter leading-none">
                जय जिजाऊ कलेक्शन
              </span>
              <span className="text-xs tracking-[0.2em] text-gold font-medium uppercase">
                शृंगार बाईपणाचा!
              </span>
            </Link>
            <p className="text-stone-600 text-sm leading-relaxed mb-6">
              All Types of Sarees, Ladies Clothing & Premium Jewellery. Wholesale and Retail Seller.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-8 h-8 rounded-full bg-white border border-stone-200 flex items-center justify-center text-stone-600 hover:bg-maroon hover:text-white transition-all">
                <Facebook size={16} />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-white border border-stone-200 flex items-center justify-center text-stone-600 hover:bg-maroon hover:text-white transition-all">
                <Instagram size={16} />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-white border border-stone-200 flex items-center justify-center text-stone-600 hover:bg-maroon hover:text-white transition-all">
                <Twitter size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg font-bold text-stone-900 mb-6 uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-4">
              <li><Link to="/shop" className="text-stone-600 hover:text-maroon text-sm transition-colors">All Collections</Link></li>
              <li><Link to="/shop?category=Banarasi" className="text-stone-600 hover:text-maroon text-sm transition-colors">Banarasi Silk</Link></li>
              <li><Link to="/shop?category=Paithani" className="text-stone-600 hover:text-maroon text-sm transition-colors">Paithani Special</Link></li>
              <li><Link to="/shop?category=Kanjeevaram" className="text-stone-600 hover:text-maroon text-sm transition-colors">Kanjeevaram Pattu</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-serif text-lg font-bold text-stone-900 mb-6 uppercase tracking-wider">Support</h4>
            <ul className="space-y-4">
              <li><Link to="/privacy" className="text-stone-600 hover:text-maroon text-sm transition-colors">Privacy Policy</Link></li>
              <li><Link to="/refund" className="text-stone-600 hover:text-maroon text-sm transition-colors">Refund Policy</Link></li>
              <li><Link to="/terms" className="text-stone-600 hover:text-maroon text-sm transition-colors">Terms of Service</Link></li>
              <li><Link to="/shipping" className="text-stone-600 hover:text-maroon text-sm transition-colors">Shipping Info</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-lg font-bold text-stone-900 mb-6 uppercase tracking-wider">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-gold shrink-0" />
                <span className="text-stone-600 text-sm">Sr. No. 27/21/1/1, Bhairavnath Nagar, Adarsh Nagar, Uruli-Devachi, Pune, Maharashtra - 412308</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-gold shrink-0" />
                <a href="tel:+918788047203" className="text-stone-600 hover:text-maroon text-sm transition-colors">+91 8788047203</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-gold shrink-0" />
                <a href="mailto:jayijaucollection@gmail.com" className="text-stone-600 hover:text-maroon text-sm transition-colors">jayijaucollection@gmail.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-stone-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-stone-500 text-xs">
            © {new Date().getFullYear()} Jai Jijau Collection. All rights reserved.
          </p>
          <div className="flex items-center space-x-4">
            <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" className="h-4 opacity-50 grayscale" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/0/04/Visa.svg" alt="Visa" className="h-4 opacity-50 grayscale" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-4 opacity-50 grayscale" />
          </div>
        </div>
      </div>
    </footer>
  );
}
