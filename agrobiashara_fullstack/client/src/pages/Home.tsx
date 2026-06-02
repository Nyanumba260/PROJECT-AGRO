import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useAuth } from "@/_core/hooks/useAuth";
import { getLoginUrl } from "@/const";
import { Leaf, Truck, Users, TrendingUp, Star, MapPin } from "lucide-react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";

export default function Home() {
  const { user, isAuthenticated } = useAuth();
  const [, navigate] = useLocation();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 via-white to-amber-50">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-green-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Leaf className="w-8 h-8 text-green-600" />
            <span className="text-2xl font-bold text-green-700">AGROBIASHARA</span>
          </div>
          <div className="flex gap-4">
            {isAuthenticated ? (
              <>
                <Button variant="outline" onClick={() => navigate("/products")}>
                  Shop
                </Button>
                <Button variant="outline" onClick={() => navigate("/dashboard")}>
                  Dashboard
                </Button>
              </>
            ) : (
              <>
                <Button variant="outline" onClick={() => window.location.href = getLoginUrl()}>
                  Login
                </Button>
                <Button className="bg-green-600 hover:bg-green-700" onClick={() => window.location.href = getLoginUrl()}>
                  Get Started
                </Button>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <motion.section
        className="relative overflow-hidden py-20 px-4"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div variants={itemVariants}>
            <h1 className="text-5xl lg:text-6xl font-bold text-green-900 mb-6 leading-tight">
              Fresh Farm Produce, Delivered to Your Door
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Connect directly with local farmers across Kenya. Get the freshest vegetables, fruits, and farm products at fair prices with fast delivery.
            </p>
            <div className="flex gap-4">
              <Button
                size="lg"
                className="bg-green-600 hover:bg-green-700 text-white"
                onClick={() => navigate("/products")}
              >
                Shop Now
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-green-600 text-green-600 hover:bg-green-50"
                onClick={() => window.location.href = getLoginUrl()}
              >
                Become a Farmer
              </Button>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="relative">
            <div className="bg-gradient-to-br from-green-400 to-green-600 rounded-2xl p-8 text-white shadow-2xl">
              <div className="text-center">
                <Leaf className="w-24 h-24 mx-auto mb-4 opacity-80" />
                <p className="text-2xl font-bold">Supporting Local Farmers</p>
                <p className="text-green-100 mt-2">Fair prices, fresh produce, sustainable agriculture</p>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Features Section */}
      <motion.section className="py-20 px-4 bg-white" variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
        <div className="max-w-7xl mx-auto">
          <motion.h2 variants={itemVariants} className="text-4xl font-bold text-center text-green-900 mb-16">
            Why Choose AGROBIASHARA?
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Truck,
                title: "Fast Delivery",
                description: "Get fresh produce delivered within 24-48 hours to your location",
              },
              {
                icon: Users,
                title: "Direct from Farmers",
                description: "Buy directly from local farmers, supporting sustainable agriculture",
              },
              {
                icon: TrendingUp,
                title: "Fair Prices",
                description: "No middlemen - farmers get better prices, you save money",
              },
              {
                icon: Star,
                title: "Quality Assured",
                description: "All products are verified and rated by our community",
              },
            ].map((feature, idx) => (
              <motion.div key={idx} variants={itemVariants}>
                <Card className="p-6 hover:shadow-lg transition-shadow border-green-100">
                  <feature.icon className="w-12 h-12 text-green-600 mb-4" />
                  <h3 className="text-xl font-semibold text-green-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* How It Works */}
      <motion.section className="py-20 px-4 bg-gradient-to-r from-green-50 to-amber-50" variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
        <div className="max-w-7xl mx-auto">
          <motion.h2 variants={itemVariants} className="text-4xl font-bold text-center text-green-900 mb-16">
            How It Works
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: "1", title: "Browse Products", description: "Explore fresh produce from local farmers" },
              { step: "2", title: "Add to Cart", description: "Select items and quantities you need" },
              { step: "3", title: "Checkout", description: "Choose delivery location and pay securely" },
              { step: "4", title: "Enjoy Fresh", description: "Receive your order fresh at your door" },
            ].map((item, idx) => (
              <motion.div key={idx} variants={itemVariants} className="relative">
                <div className="bg-white rounded-xl p-6 text-center border-2 border-green-200 hover:border-green-400 transition-colors">
                  <div className="w-12 h-12 bg-green-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                    {item.step}
                  </div>
                  <h3 className="text-lg font-semibold text-green-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm">{item.description}</p>
                </div>
                {idx < 3 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-green-300" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Testimonials */}
      <motion.section className="py-20 px-4 bg-white" variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
        <div className="max-w-7xl mx-auto">
          <motion.h2 variants={itemVariants} className="text-4xl font-bold text-center text-green-900 mb-16">
            What Our Customers Say
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah Kipchoge",
                role: "Nairobi Buyer",
                text: "The freshness of the produce is incredible! I've been buying from AGROBIASHARA for 3 months and never looked back.",
                rating: 5,
              },
              {
                name: "James Mwangi",
                role: "Farmer, Nakuru",
                text: "Finally, a platform where I get fair prices for my harvest. AGROBIASHARA has changed my farming business.",
                rating: 5,
              },
              {
                name: "Grace Omondi",
                role: "Kisumu Buyer",
                text: "The delivery is fast and reliable. My family loves the quality of vegetables we get every week.",
                rating: 5,
              },
            ].map((testimonial, idx) => (
              <motion.div key={idx} variants={itemVariants}>
                <Card className="p-6 border-green-100 hover:shadow-lg transition-shadow">
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-gray-700 mb-4 italic">"{testimonial.text}"</p>
                  <div>
                    <p className="font-semibold text-green-900">{testimonial.name}</p>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Featured Products */}
      <motion.section className="py-20 px-4 bg-gradient-to-b from-white to-green-50" variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
        <div className="max-w-7xl mx-auto">
          <motion.h2 variants={itemVariants} className="text-4xl font-bold text-center text-green-900 mb-16">
            Featured Products
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { emoji: "🍅", name: "Fresh Tomatoes", price: "KES 150/kg", location: "Nakuru" },
              { emoji: "🥕", name: "Carrots", price: "KES 120/kg", location: "Kiambu" },
              { emoji: "🥬", name: "Lettuce", price: "KES 100/bunch", location: "Nairobi" },
              { emoji: "🍌", name: "Bananas", price: "KES 200/bunch", location: "Kisumu" },
            ].map((product, idx) => (
              <motion.div key={idx} variants={itemVariants}>
                <Card className="p-6 border-green-100 hover:shadow-lg transition-all hover:scale-105">
                  <div className="text-5xl mb-4">{product.emoji}</div>
                  <h3 className="text-lg font-semibold text-green-900 mb-2">{product.name}</h3>
                  <p className="text-green-600 font-bold mb-2">{product.price}</p>
                  <div className="flex items-center gap-1 text-sm text-gray-600">
                    <MapPin className="w-4 h-4" />
                    {product.location}
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div variants={itemVariants} className="text-center mt-12">
            <Button
              size="lg"
              className="bg-green-600 hover:bg-green-700 text-white"
              onClick={() => navigate("/products")}
            >
              View All Products
            </Button>
          </motion.div>
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section className="py-20 px-4 bg-gradient-to-r from-green-600 to-green-700 text-white" variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2 variants={itemVariants} className="text-4xl font-bold mb-6">
            Ready to Support Local Farmers?
          </motion.h2>
          <motion.p variants={itemVariants} className="text-xl text-green-100 mb-8">
            Join thousands of customers enjoying fresh, fair-priced farm produce delivered to their doorstep.
          </motion.p>
          <motion.div variants={itemVariants} className="flex gap-4 justify-center flex-wrap">
            <Button
              size="lg"
              className="bg-white text-green-600 hover:bg-green-50"
              onClick={() => navigate("/products")}
            >
              Shop Now
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-green-700"
              onClick={() => window.location.href = getLoginUrl()}
            >
              Become a Farmer
            </Button>
          </motion.div>
        </div>
      </motion.section>

      {/* Footer */}
      <footer className="bg-green-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Leaf className="w-6 h-6" />
              <span className="text-xl font-bold">AGROBIASHARA</span>
            </div>
            <p className="text-green-200">Connecting farmers directly to consumers across Kenya.</p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-green-200">
              <li><a href="#" className="hover:text-white">Products</a></li>
              <li><a href="#" className="hover:text-white">About Us</a></li>
              <li><a href="#" className="hover:text-white">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-green-200">
              <li><a href="#" className="hover:text-white">FAQs</a></li>
              <li><a href="#" className="hover:text-white">Shipping Info</a></li>
              <li><a href="#" className="hover:text-white">Returns</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <p className="text-green-200">Email: info@agrobiashara.com</p>
            <p className="text-green-200">Phone: +254 722 736 023</p>
            <p className="text-green-200">Hours: Mon-Fri 8AM-6PM</p>
          </div>
        </div>
        <div className="border-t border-green-700 pt-8 text-center text-green-200">
          <p>&copy; 2026 AGROBIASHARA. All rights reserved. | Supporting Local Farmers, Serving Fresh Produce</p>
        </div>
      </footer>
    </div>
  );
}
