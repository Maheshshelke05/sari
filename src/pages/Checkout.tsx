import { useState } from "react";
import { useCartStore } from "../store";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion, AnimatePresence } from "motion/react";
import { CheckCircle2, ChevronLeft, CreditCard, Truck, ShoppingBag } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";

const checkoutSchema = z.object({
  email: z.string().email("Invalid email address"),
  firstName: z.string().min(2, "First name is required"),
  lastName: z.string().min(2, "Last name is required"),
  phone: z.string().min(10, "Valid phone number is required"),
  address: z.string().min(5, "Full address is required"),
  city: z.string().min(2, "City is required"),
  state: z.string().min(2, "State is required"),
  pincode: z.string().length(6, "PIN code must be 6 digits"),
});

type CheckoutFormData = z.infer<typeof checkoutSchema>;

export default function Checkout() {
  const { items, total, clearCart } = useCartStore();
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const navigate = useNavigate();

  const { register, handleSubmit, formState: { errors } } = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
  });

  const onSubmit = async (data: CheckoutFormData) => {
    setIsProcessing(true);
    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: `${data.firstName} ${data.lastName}`,
          customer_email: data.email,
          customer_phone: data.phone,
          address: data.address,
          city: data.city,
          state: data.state,
          pincode: data.pincode,
          total_amount: total(),
          items: items,
          payment_method: "Razorpay",
        }),
      });

      if (response.ok) {
        setIsSuccess(true);
        clearCart();
        toast.success("Order placed successfully!");
      }
    } catch (error) {
      toast.error("Failed to place order. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center p-6 text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-8"
        >
          <CheckCircle2 size={48} />
        </motion.div>
        <h1 className="font-serif text-4xl font-bold text-stone-900 mb-4">Thank You for Your Order!</h1>
        <p className="text-stone-600 mb-8 max-w-md">
          Your order has been placed successfully. We'll send you a confirmation email with tracking details shortly.
        </p>
        <Link
          to="/"
          className="bg-maroon text-white px-10 py-4 rounded-2xl font-bold hover:bg-maroon-light transition-all shadow-xl shadow-maroon/20"
        >
          CONTINUE SHOPPING
        </Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center p-6 text-center">
        <ShoppingBag size={64} className="text-stone-200 mb-6" />
        <h1 className="font-serif text-2xl font-bold text-stone-900 mb-4">Your bag is empty</h1>
        <Link to="/shop" className="text-maroon font-bold underline">Go back to shop</Link>
      </div>
    );
  }

  return (
    <div className="bg-stone-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Main Form */}
          <div className="lg:col-span-7 space-y-8">
            <Link to="/shop" className="flex items-center gap-2 text-sm font-bold text-stone-500 hover:text-maroon transition-colors">
              <ChevronLeft size={16} />
              BACK TO SHOP
            </Link>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
              {/* Contact Info */}
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-stone-100">
                <h2 className="font-serif text-2xl font-bold text-stone-900 mb-6 flex items-center gap-3">
                  <CreditCard className="text-maroon" />
                  Contact Information
                </h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-stone-500 uppercase tracking-widest mb-2">Email Address</label>
                    <input
                      {...register("email")}
                      className="w-full bg-stone-50 border border-stone-200 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-maroon/20 transition-all"
                      placeholder="email@example.com"
                    />
                    {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-stone-500 uppercase tracking-widest mb-2">Phone Number</label>
                    <input
                      {...register("phone")}
                      className="w-full bg-stone-50 border border-stone-200 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-maroon/20 transition-all"
                      placeholder="+91 0000000000"
                    />
                    {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
                  </div>
                </div>
              </div>

              {/* Shipping Address */}
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-stone-100">
                <h2 className="font-serif text-2xl font-bold text-stone-900 mb-6 flex items-center gap-3">
                  <Truck className="text-maroon" />
                  Shipping Address
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-stone-500 uppercase tracking-widest mb-2">First Name</label>
                    <input
                      {...register("firstName")}
                      className="w-full bg-stone-50 border border-stone-200 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-maroon/20 transition-all"
                    />
                    {errors.firstName && <p className="text-red-500 text-xs mt-1">{errors.firstName.message}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-stone-500 uppercase tracking-widest mb-2">Last Name</label>
                    <input
                      {...register("lastName")}
                      className="w-full bg-stone-50 border border-stone-200 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-maroon/20 transition-all"
                    />
                    {errors.lastName && <p className="text-red-500 text-xs mt-1">{errors.lastName.message}</p>}
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-xs font-bold text-stone-500 uppercase tracking-widest mb-2">Full Address</label>
                    <textarea
                      {...register("address")}
                      rows={3}
                      className="w-full bg-stone-50 border border-stone-200 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-maroon/20 transition-all"
                    />
                    {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address.message}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-stone-500 uppercase tracking-widest mb-2">City</label>
                    <input
                      {...register("city")}
                      className="w-full bg-stone-50 border border-stone-200 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-maroon/20 transition-all"
                    />
                    {errors.city && <p className="text-red-500 text-xs mt-1">{errors.city.message}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-stone-500 uppercase tracking-widest mb-2">State</label>
                    <input
                      {...register("state")}
                      className="w-full bg-stone-50 border border-stone-200 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-maroon/20 transition-all"
                    />
                    {errors.state && <p className="text-red-500 text-xs mt-1">{errors.state.message}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-stone-500 uppercase tracking-widest mb-2">PIN Code</label>
                    <input
                      {...register("pincode")}
                      className="w-full bg-stone-50 border border-stone-200 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-maroon/20 transition-all"
                    />
                    {errors.pincode && <p className="text-red-500 text-xs mt-1">{errors.pincode.message}</p>}
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={isProcessing}
                className="w-full bg-maroon text-white py-5 rounded-2xl font-bold text-lg hover:bg-maroon-light transition-all shadow-2xl shadow-maroon/20 flex items-center justify-center gap-3"
              >
                {isProcessing ? "PROCESSING..." : `PAY ₹${total().toLocaleString("en-IN")}`}
              </button>
            </form>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-5">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-stone-100 sticky top-32">
              <h2 className="font-serif text-2xl font-bold text-stone-900 mb-8">Order Summary</h2>
              <div className="space-y-6 mb-8 max-h-[40vh] overflow-y-auto pr-2">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-4">
                    <div className="w-16 h-20 bg-stone-50 rounded-lg overflow-hidden shrink-0">
                      <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-sm font-bold text-stone-900 line-clamp-1">{item.name}</h4>
                      <p className="text-xs text-stone-500">{item.quantity} x ₹{item.price.toLocaleString("en-IN")}</p>
                    </div>
                    <span className="text-sm font-bold text-stone-900">₹{(item.price * item.quantity).toLocaleString("en-IN")}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-4 pt-6 border-t border-stone-100">
                <div className="flex justify-between text-stone-500 text-sm">
                  <span>Subtotal</span>
                  <span>₹{total().toLocaleString("en-IN")}</span>
                </div>
                <div className="flex justify-between text-stone-500 text-sm">
                  <span>Shipping</span>
                  <span className="text-emerald-600 font-bold">FREE</span>
                </div>
                <div className="flex justify-between text-stone-900 font-bold text-xl pt-4">
                  <span>Total</span>
                  <span>₹{total().toLocaleString("en-IN")}</span>
                </div>
              </div>

              <div className="mt-8 p-4 bg-stone-50 rounded-2xl border border-stone-100">
                <p className="text-[10px] text-stone-400 text-center uppercase tracking-widest">
                  Secure Checkout Powered by Razorpay & Stripe
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
