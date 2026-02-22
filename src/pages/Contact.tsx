import { motion } from "motion/react";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Message sent successfully! We'll get back to you soon.");
    setFormData({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="py-16 bg-stone-50 border-b border-stone-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-stone-900 mb-4">
            Contact Us
          </h1>
          <p className="text-stone-500 max-w-2xl mx-auto">
            We'd love to hear from you. Get in touch with us for any queries or visit our store.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h2 className="font-serif text-3xl font-bold text-stone-900 mb-6">
                Get In Touch
              </h2>
              <p className="text-stone-600 mb-8">
                Visit our store or reach out to us through any of the following channels. We're here to help you find the perfect saree or jewellery piece.
              </p>
            </motion.div>

            <div className="space-y-6">
              {/* Address */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className="flex gap-4 p-6 bg-stone-50 rounded-2xl"
              >
                <div className="w-12 h-12 bg-maroon/10 text-maroon rounded-xl flex items-center justify-center shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-stone-900 mb-2">Visit Our Store</h3>
                  <p className="text-stone-600 text-sm leading-relaxed">
                    Sr. No. 27/21/1/1, Bhairavnath Nagar,<br />
                    Adarsh Nagar, Uruli-Devachi,<br />
                    Pune, Maharashtra - 412308
                  </p>
                </div>
              </motion.div>

              {/* Phone */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="flex gap-4 p-6 bg-stone-50 rounded-2xl"
              >
                <div className="w-12 h-12 bg-maroon/10 text-maroon rounded-xl flex items-center justify-center shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-stone-900 mb-2">Call Us</h3>
                  <a href="tel:+918788047203" className="text-maroon font-bold hover:underline">
                    +91 8788047203
                  </a>
                  <p className="text-stone-500 text-sm mt-1">Prop. Asha Kadam</p>
                </div>
              </motion.div>

              {/* Email */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="flex gap-4 p-6 bg-stone-50 rounded-2xl"
              >
                <div className="w-12 h-12 bg-maroon/10 text-maroon rounded-xl flex items-center justify-center shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-stone-900 mb-2">Email Us</h3>
                  <a href="mailto:jayijaucollection@gmail.com" className="text-maroon font-bold hover:underline break-all">
                    jayijaucollection@gmail.com
                  </a>
                </div>
              </motion.div>

              {/* Hours */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="flex gap-4 p-6 bg-stone-50 rounded-2xl"
              >
                <div className="w-12 h-12 bg-maroon/10 text-maroon rounded-xl flex items-center justify-center shrink-0">
                  <Clock size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-stone-900 mb-2">Business Hours</h3>
                  <p className="text-stone-600 text-sm">
                    Monday - Saturday: 10:00 AM - 8:00 PM<br />
                    Sunday: 10:00 AM - 6:00 PM
                  </p>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-stone-50 p-8 rounded-3xl"
          >
            <h3 className="font-serif text-2xl font-bold text-stone-900 mb-6">
              Send Us a Message
            </h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-xs font-bold text-stone-500 uppercase tracking-widest mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-white border border-stone-200 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-maroon/20 transition-all"
                  placeholder="Enter your name"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-500 uppercase tracking-widest mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-white border border-stone-200 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-maroon/20 transition-all"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-500 uppercase tracking-widest mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-white border border-stone-200 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-maroon/20 transition-all"
                  placeholder="+91 0000000000"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-500 uppercase tracking-widest mb-2">
                  Message
                </label>
                <textarea
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-white border border-stone-200 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-maroon/20 transition-all resize-none"
                  placeholder="Tell us how we can help you..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-maroon text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-maroon-light transition-all shadow-xl shadow-maroon/20"
              >
                <Send size={20} />
                SEND MESSAGE
              </button>
            </form>
          </motion.div>
        </div>

        {/* Map */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 rounded-3xl overflow-hidden shadow-lg"
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3784.4!2d73.9!3d18.5!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTjCsDMwJzAwLjAiTiA3M8KwNTQnMDAuMCJF!5e0!3m2!1sen!2sin!4v1234567890"
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Jai Jijau Collection Location"
          />
        </motion.div>
      </div>
    </div>
  );
}
