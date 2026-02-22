import { useState, useEffect } from "react";
import { LayoutDashboard, Package, ShoppingCart, Users, Plus, Edit, Trash2, TrendingUp, DollarSign, PackageCheck } from "lucide-react";
import { Product } from "../types";
import { motion } from "motion/react";

export default function Admin() {
  const [products, setProducts] = useState<Product[]>([]);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      });
  }, []);

  const stats = [
    { label: "Total Revenue", value: "₹4,25,000", icon: DollarSign, color: "bg-emerald-500" },
    { label: "Total Orders", value: "124", icon: ShoppingCart, color: "bg-blue-500" },
    { label: "Active Products", value: products.length.toString(), icon: Package, color: "bg-maroon" },
    { label: "Happy Customers", value: "850+", icon: Users, color: "bg-gold" },
  ];

  return (
    <div className="min-h-screen bg-stone-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-stone-900 text-white p-6 hidden lg:block shrink-0">
        <div className="mb-12">
          <span className="font-serif text-xl font-bold text-gold">Jai Jijau Collection</span>
        </div>
        <nav className="space-y-2">
          {[
            { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
            { id: "products", label: "Products", icon: Package },
            { id: "orders", label: "Orders", icon: ShoppingCart },
            { id: "customers", label: "Customers", icon: Users },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                activeTab === item.id ? "bg-maroon text-white" : "text-stone-400 hover:text-white hover:bg-stone-800"
              }`}
            >
              <item.icon size={20} />
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="max-w-6xl mx-auto">
          <header className="flex justify-between items-center mb-12">
            <div>
              <h1 className="text-3xl font-bold text-stone-900 capitalize">{activeTab}</h1>
              <p className="text-stone-500">Welcome back, Administrator.</p>
            </div>
            {activeTab === "products" && (
              <button className="bg-maroon text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-maroon-light transition-all shadow-lg shadow-maroon/20">
                <Plus size={20} />
                ADD PRODUCT
              </button>
            )}
          </header>

          {activeTab === "dashboard" && (
            <div className="space-y-12">
              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="bg-white p-6 rounded-3xl shadow-sm border border-stone-100"
                  >
                    <div className={`w-12 h-12 ${stat.color} text-white rounded-2xl flex items-center justify-center mb-4`}>
                      <stat.icon size={24} />
                    </div>
                    <p className="text-stone-500 text-sm font-medium mb-1">{stat.label}</p>
                    <h3 className="text-2xl font-bold text-stone-900">{stat.value}</h3>
                  </motion.div>
                ))}
              </div>

              {/* Recent Orders Table */}
              <div className="bg-white rounded-3xl shadow-sm border border-stone-100 overflow-hidden">
                <div className="p-6 border-b border-stone-100 flex justify-between items-center">
                  <h2 className="font-bold text-stone-900">Recent Orders</h2>
                  <button className="text-maroon text-sm font-bold hover:underline">View All</button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead className="bg-stone-50 text-stone-500 text-xs font-bold uppercase tracking-widest">
                      <tr>
                        <th className="px-6 py-4">Order ID</th>
                        <th className="px-6 py-4">Customer</th>
                        <th className="px-6 py-4">Status</th>
                        <th className="px-6 py-4">Amount</th>
                        <th className="px-6 py-4">Date</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-100">
                      {[
                        { id: "#ORD-7742", name: "Rahul Mehta", status: "Delivered", amount: "₹12,500", date: "Oct 24, 2023" },
                        { id: "#ORD-7741", name: "Sonia Gandhi", status: "Processing", amount: "₹8,400", date: "Oct 23, 2023" },
                        { id: "#ORD-7740", name: "Amit Shah", status: "Shipped", amount: "₹15,000", date: "Oct 23, 2023" },
                      ].map((order, i) => (
                        <tr key={i} className="hover:bg-stone-50 transition-colors">
                          <td className="px-6 py-4 font-bold text-stone-900">{order.id}</td>
                          <td className="px-6 py-4 text-stone-600">{order.name}</td>
                          <td className="px-6 py-4">
                            <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${
                              order.status === "Delivered" ? "bg-emerald-100 text-emerald-600" :
                              order.status === "Processing" ? "bg-blue-100 text-blue-600" : "bg-gold/10 text-gold"
                            }`}>
                              {order.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 font-bold text-stone-900">{order.amount}</td>
                          <td className="px-6 py-4 text-stone-500">{order.date}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === "products" && (
            <div className="bg-white rounded-3xl shadow-sm border border-stone-100 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-stone-50 text-stone-500 text-xs font-bold uppercase tracking-widest">
                    <tr>
                      <th className="px-6 py-4">Product</th>
                      <th className="px-6 py-4">Category</th>
                      <th className="px-6 py-4">Price</th>
                      <th className="px-6 py-4">Stock</th>
                      <th className="px-6 py-4">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100">
                    {products.map((product) => (
                      <tr key={product.id} className="hover:bg-stone-50 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <img src={product.images[0]} className="w-10 h-10 rounded-lg object-cover" referrerPolicy="no-referrer" />
                            <span className="font-bold text-stone-900">{product.name}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-stone-600">{product.category}</td>
                        <td className="px-6 py-4 font-bold text-stone-900">₹{product.price.toLocaleString("en-IN")}</td>
                        <td className="px-6 py-4">
                          <span className={`font-bold ${product.stock < 5 ? "text-red-500" : "text-emerald-600"}`}>
                            {product.stock} in stock
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <button className="p-2 text-stone-400 hover:text-blue-500 transition-colors">
                              <Edit size={18} />
                            </button>
                            <button className="p-2 text-stone-400 hover:text-red-500 transition-colors">
                              <Trash2 size={18} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
