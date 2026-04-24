import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Truck, Shield, RefreshCw, Star } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ProductCard from "@/components/shop/ProductCard";
import { getProducts } from "@/lib/actions/products";

export default async function HomePage() {
  const products = await getProducts({ active: true });
  const featured = products.slice(0, 4);

  const categories = [
    {
      name: "Electronics",
      image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400",
      count: products.filter((p) => p.category === "Electronics").length,
    },
    {
      name: "Accessories",
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400",
      count: products.filter((p) => p.category === "Accessories").length,
    },
    {
      name: "Home & Kitchen",
      image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400",
      count: products.filter((p) => p.category === "Home & Kitchen").length,
    },
    {
      name: "Sports & Fitness",
      image: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=400",
      count: products.filter((p) => p.category === "Sports & Fitness").length,
    },
  ];

  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-stone-900 via-stone-800 to-stone-900 overflow-hidden">
          {/* Background texture */}
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage:
                "radial-gradient(circle at 25% 25%, #f97316 0%, transparent 50%), radial-gradient(circle at 75% 75%, #fb923c 0%, transparent 50%)",
            }}
          />
          <div
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage:
                "repeating-linear-gradient(45deg, transparent, transparent 35px, rgba(255,255,255,0.1) 35px, rgba(255,255,255,0.1) 36px)",
            }}
          />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-32 text-center">
            <div className="inline-flex items-center gap-2 bg-brand-600/20 border border-brand-500/30 text-brand-300 text-xs font-semibold px-4 py-2 rounded-full mb-8 animate-fade-in">
              <Star size={12} className="fill-brand-400 text-brand-400" />
              Free shipping on orders over $50
            </div>

            <h1 className="font-display text-5xl sm:text-7xl font-bold text-white leading-tight mb-6 animate-slide-up">
              Premium Products,{" "}
              <span className="text-brand-400">Delivered</span>
              <br />
              to Your Door
            </h1>

            <p className="text-stone-300 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed animate-slide-up animate-delay-100">
              Discover our curated selection of high-quality products at unbeatable
              prices. From electronics to everyday essentials.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up animate-delay-200">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 bg-brand-600 hover:bg-brand-700 text-white font-semibold px-8 py-4 rounded-2xl transition-all hover:scale-105 text-lg"
              >
                Shop Now
                <ArrowRight size={20} />
              </Link>
              <Link
                href="/track"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-8 py-4 rounded-2xl transition-all backdrop-blur-sm border border-white/20 text-lg"
              >
                Track Order
              </Link>
            </div>

            {/* Stats */}
            <div className="flex flex-col sm:flex-row gap-8 justify-center mt-20 animate-fade-in animate-delay-300">
              {[
                { value: "10K+", label: "Happy Customers" },
                { value: "500+", label: "Products" },
                { value: "4.9★", label: "Average Rating" },
                { value: "24/7", label: "Support" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-3xl font-bold font-display text-white">
                    {stat.value}
                  </div>
                  <div className="text-stone-400 text-sm mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
            <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-1.5">
              <div className="w-1.5 h-2.5 bg-white/60 rounded-full" />
            </div>
          </div>
        </section>

        {/* Trust Badges */}
        <section className="bg-white border-b border-stone-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[
                {
                  icon: Truck,
                  title: "Free Shipping",
                  desc: "On all orders over $50",
                },
                {
                  icon: Shield,
                  title: "Secure Payment",
                  desc: "256-bit SSL encryption",
                },
                {
                  icon: RefreshCw,
                  title: "Easy Returns",
                  desc: "30-day return policy",
                },
              ].map((badge) => (
                <div
                  key={badge.title}
                  className="flex items-center gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors"
                >
                  <div className="w-12 h-12 bg-brand-50 rounded-xl flex items-center justify-center shrink-0">
                    <badge.icon size={22} className="text-brand-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-stone-900 text-sm">
                      {badge.title}
                    </p>
                    <p className="text-stone-500 text-xs">{badge.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Products */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-brand-600 font-semibold text-sm uppercase tracking-wider mb-2">
                Handpicked for you
              </p>
              <h2 className="font-display text-4xl font-bold text-stone-900">
                Featured Products
              </h2>
            </div>
            <Link
              href="/shop"
              className="hidden sm:flex items-center gap-1.5 text-brand-600 font-semibold hover:gap-3 transition-all text-sm"
            >
              View all <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center mt-8 sm:hidden">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 bg-brand-600 text-white font-semibold px-6 py-3 rounded-xl"
            >
              View all products <ArrowRight size={16} />
            </Link>
          </div>
        </section>

        {/* Categories */}
        <section className="bg-stone-900 py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-12">
              <p className="text-brand-400 font-semibold text-sm uppercase tracking-wider mb-2">
                Browse by category
              </p>
              <h2 className="font-display text-4xl font-bold text-white">
                Shop Categories
              </h2>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {categories.map((cat) => (
                <Link
                  key={cat.name}
                  href={`/shop?category=${encodeURIComponent(cat.name)}`}
                  className="group relative aspect-square rounded-2xl overflow-hidden"
                >
                  <Image
                    src={cat.image}
                    alt={cat.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <h3 className="font-display text-white font-bold text-lg">
                      {cat.name}
                    </h3>
                    <p className="text-stone-300 text-xs">
                      {cat.count} products
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* All Products */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
          <div className="mb-10">
            <p className="text-brand-600 font-semibold text-sm uppercase tracking-wider mb-2">
              Complete collection
            </p>
            <h2 className="font-display text-4xl font-bold text-stone-900">
              All Products
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* CTA Banner */}
        <section className="bg-brand-600 py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
            <h2 className="font-display text-4xl font-bold text-white mb-4">
              Ready to find something great?
            </h2>
            <p className="text-brand-100 mb-8 text-lg">
              Join thousands of happy customers and discover your next favourite
              product.
            </p>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 bg-white text-brand-700 font-bold px-8 py-4 rounded-2xl hover:bg-brand-50 transition-colors text-lg"
            >
              Start Shopping <ArrowRight size={20} />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
