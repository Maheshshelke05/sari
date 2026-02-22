import { motion } from "motion/react";
import { Heart, Award, Users, Sparkles } from "lucide-react";

export default function About() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="font-serif text-5xl sm:text-6xl font-bold text-stone-900 mb-6">
              जय जिजाऊ कलेक्शन
            </h1>
            <p className="text-2xl text-gold font-bold mb-6">शृंगार बाईपणाचा!</p>
            <p className="text-lg text-stone-600 leading-relaxed">
              Welcome to Jai Jijau Collection, your trusted destination for premium sarees, ladies clothing, and exquisite jewellery. We are proud wholesale and retail sellers committed to bringing you the finest collection.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-gold font-bold tracking-widest text-xs uppercase mb-3 block">Our Story</span>
              <h2 className="font-serif text-4xl font-bold text-stone-900 mb-6">
                Celebrating Tradition & Elegance
              </h2>
              <div className="space-y-4 text-stone-600 leading-relaxed">
                <p>
                  At Jai Jijau Collection, we believe in celebrating the timeless beauty of Indian ethnic wear. Our journey began with a passion for bringing authentic, high-quality sarees and traditional clothing to women who appreciate elegance and craftsmanship.
                </p>
                <p>
                  Under the guidance of Prop. Asha Kadam, we have built a reputation for offering an extensive collection that caters to every occasion - from daily wear to grand celebrations. Our commitment to quality and customer satisfaction has made us a preferred choice for both wholesale and retail customers.
                </p>
                <p>
                  We take pride in curating collections that blend traditional artistry with contemporary designs, ensuring every woman finds something that resonates with her style and personality.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              <div className="aspect-[3/4] rounded-2xl overflow-hidden">
                <img src="/img/Our Collection/Navari Saree Marathi Look.jpg" alt="Collection" className="w-full h-full object-cover" />
              </div>
              <div className="aspect-[3/4] rounded-2xl overflow-hidden mt-8">
                <img src="/img/Our Collection/fotographiya-wedding-9371895_1920.jpg" alt="Collection" className="w-full h-full object-cover" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* What We Offer */}
      <section className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-bold text-stone-900 mb-4">What We Offer</h2>
            <div className="w-20 h-1 bg-gold mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Sparkles, title: "All Types of Sarees", desc: "From traditional to contemporary designs" },
              { icon: Heart, title: "Ladies Clothing", desc: "Complete ethnic wear collection" },
              { icon: Award, title: "Premium Jewellery", desc: "Exquisite pieces for every occasion" },
              { icon: Users, title: "Wholesale & Retail", desc: "Serving both business and individual customers" },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-3xl shadow-sm border border-stone-100 text-center"
              >
                <div className="w-16 h-16 bg-maroon/10 text-maroon rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <item.icon size={32} />
                </div>
                <h3 className="font-bold text-stone-900 mb-3">{item.title}</h3>
                <p className="text-sm text-stone-600">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Proprietor Info */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-maroon to-maroon-light text-white p-12 rounded-3xl"
          >
            <h3 className="font-serif text-3xl font-bold mb-4">Prop. Asha Kadam</h3>
            <p className="text-white/90 text-lg mb-8">
              Leading Jai Jijau Collection with dedication and passion for bringing the finest ethnic wear to our valued customers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a href="tel:+918788047203" className="bg-white text-maroon px-8 py-3 rounded-xl font-bold hover:bg-stone-50 transition-colors">
                Call: 8788047203
              </a>
              <a href="mailto:jayijaucollection@gmail.com" className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-8 py-3 rounded-xl font-bold hover:bg-white/20 transition-colors">
                Email Us
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
