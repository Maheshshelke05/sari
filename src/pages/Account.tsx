import { User, Package, Heart, Settings } from "lucide-react";
import { Link } from "react-router-dom";

export default function Account() {
  return (
    <div className="min-h-screen bg-stone-50 pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <User className="text-maroon" size={32} />
            <h1 className="font-serif text-4xl font-bold text-stone-900">My Account</h1>
          </div>
          <p className="text-stone-600">Manage your profile and orders</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Profile Section */}
          <div className="bg-white rounded-2xl p-8 shadow-sm">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-maroon/10 rounded-full flex items-center justify-center">
                <User className="text-maroon" size={24} />
              </div>
              <div>
                <h2 className="text-xl font-bold text-stone-900">Profile Information</h2>
                <p className="text-stone-600">Update your personal details</p>
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">Full Name</label>
                <input type="text" className="w-full px-4 py-3 border border-stone-200 rounded-xl focus:ring-2 focus:ring-maroon/20 focus:border-maroon" placeholder="Enter your name" />
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">Email</label>
                <input type="email" className="w-full px-4 py-3 border border-stone-200 rounded-xl focus:ring-2 focus:ring-maroon/20 focus:border-maroon" placeholder="Enter your email" />
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">Phone</label>
                <input type="tel" className="w-full px-4 py-3 border border-stone-200 rounded-xl focus:ring-2 focus:ring-maroon/20 focus:border-maroon" placeholder="Enter your phone" />
              </div>
              <button className="w-full bg-maroon text-white py-3 rounded-xl font-bold hover:bg-maroon-light transition-colors">
                Update Profile
              </button>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h3 className="text-lg font-bold text-stone-900 mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <Link to="/orders" className="flex items-center gap-3 p-3 rounded-xl hover:bg-stone-50 transition-colors">
                  <Package className="text-maroon" size={20} />
                  <span className="font-medium">My Orders</span>
                </Link>
                <Link to="/wishlist" className="flex items-center gap-3 p-3 rounded-xl hover:bg-stone-50 transition-colors">
                  <Heart className="text-maroon" size={20} />
                  <span className="font-medium">Wishlist</span>
                </Link>
                <Link to="/settings" className="flex items-center gap-3 p-3 rounded-xl hover:bg-stone-50 transition-colors">
                  <Settings className="text-maroon" size={20} />
                  <span className="font-medium">Settings</span>
                </Link>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h3 className="text-lg font-bold text-stone-900 mb-4">Recent Orders</h3>
              <div className="text-center py-8">
                <Package size={48} className="text-stone-300 mx-auto mb-3" />
                <p className="text-stone-600">No orders yet</p>
                <Link to="/shop" className="text-maroon font-medium text-sm hover:underline">
                  Start Shopping
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}