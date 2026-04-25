import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Truck, Shield, RefreshCw, Zap } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ProductCard from "@/components/shop/ProductCard";
import InteractiveDots from "@/components/shop/InteractiveDots";
import { getProducts } from "@/lib/actions/products";

export default async function HomePage() {
  const [featured, topSellers, allProducts] = await Promise.all([
    getProducts({ active: true }),
    getProducts({ active: true, sort: "sales" }),
    getProducts({ active: true }),
  ]);

  const categories = [
    { emoji: "👟", name: "Sneakers", brands: ["Nike", "Adidas", "Jordan", "New Balance", "Puma", "Vans"] },
    { emoji: "🥾", name: "Boots", brands: ["Timberland", "Dr. Martens", "Clarks"] },
    { emoji: "👠", name: "Heels", brands: ["Louboutin", "Gucci"] },
    { emoji: "🩴", name: "Sandals", brands: ["Birkenstock"] },
    { emoji: "👞", name: "Formal", brands: ["Clarks"] },
    { emoji: "🥿", name: "Casual", brands: ["Vans"] },
  ];

  return (
    <>
      <Navbar />
      <main>
        {/* ===== HERO ===== */}
        <section
          className="relative min-h-screen flex items-center overflow-hidden pt-16"
          style={{ background: "var(--forest-green)" }}
        >
          {/* Interactive cursor dots */}
          <InteractiveDots />

          {/* Background blobs */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none" style={{ zIndex: 2 }}>
            <div className="absolute -top-20 -right-20 w-96 h-96 rounded-full opacity-15 animate-float2"
              style={{ background: "var(--warm-yellow)" }} />
            <div className="absolute bottom-20 -left-20 w-64 h-64 rounded-full opacity-10 animate-float"
              style={{ background: "var(--vibrant-orange)" }} />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
            style={{ zIndex: 3 }}>
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
                style={{ background: "rgba(255,237,179,0.15)", border: "1px solid rgba(255,237,179,0.3)" }}>
                <Zap size={14} style={{ color: "var(--warm-yellow)" }} />
                <span className="text-xs font-bold" style={{ color: "var(--warm-yellow)", fontFamily: "var(--font-mono)" }}>
                  Free SHIPPING OVER ₦100,000
                </span>
              </div>

              <h1 className="font-black leading-tight mb-6 text-white"
              
                style={{ fontFamily: "var(--font-display)", fontSize: "clamp(44px, 6vw, 80px)" }}>
                Authentic or nothing,<br />
                <span style={{ color: "var(--warm-yellow)", fontFamily: "var(--font-mono)" }}>
                  Just As <br />
                  It Shoed Be.
                </span>
              </h1>

              <p className="text-lg mb-8 leading-relaxed max-w-md"
                style={{ color: "rgba(255,255,255,0.75)", fontFamily: "var(--font-body)" }}>
                {/* Nigeria's premium shoe destination. Nike, Adidas, Gucci, Louboutin and more — authentic kicks delivered to your door. */}
                Nike, Gucci, Adidas, Louboutin verified and delivered across Nigeria.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/shop" className="btn-orange inline-flex items-center justify-center gap-2 px-8 py-4 text-base">
                  Shop Now <ArrowRight size={18} />
                </Link>
                <Link href="/shop?sort=sales"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base rounded-full font-bold transition-all border-2 text-white hover:bg-white/10"
                  style={{ borderColor: "rgba(255,255,255,0.3)", fontFamily: "var(--font-display)" }}>
                  🔥 Top Sellers
                </Link>
              </div>

              <div className="flex gap-10 mt-12">
                {[{ v: "10K+", l: "Customers" }, { v: "200+", l: "Brands" }, { v: "4.9★", l: "Rating" }].map((s) => (
                  <div key={s.l}>
                    <div className="text-3xl font-black text-white" style={{ fontFamily: "var(--font-mono)" }}>{s.v}</div>
                    <div className="text-sm" style={{ color: "rgba(255,255,255,0.6)" }}>{s.l}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Floating shoe cards */}
            <div className="hidden lg:flex relative h-[480px] items-center justify-center">
              {featured.slice(0, 3).map((product, i) => {
                const imgs = JSON.parse(product.images || "[]");
                const positions = [
                  { top: "8%", left: "5%", rotate: "-6deg", anim: "animate-float" },
                  { top: "15%", right: "2%", rotate: "4deg", anim: "animate-float2" },
                  { bottom: "8%", left: "22%", rotate: "-2deg", anim: "animate-float" },
                ];
                const pos = positions[i];
                return (
                  <div key={product.id} className={pos.anim} style={{
                    position: "absolute", ...pos, transform: `rotate(${pos.rotate})`,
                    zIndex: 10 + i, animationDelay: `${i * 0.7}s`,
                  }}>
                    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl overflow-hidden w-44"
                      style={{ boxShadow: "0 20px 60px rgba(0,0,0,0.3)" }}>
                      <div className="relative w-44 h-44">
                        <Image src={imgs[0] || ""} alt={product.name} fill className="object-cover" />
                      </div>
                      <div className="p-3">
                        <p className="text-xs font-bold text-gray-900 dark:text-white truncate" style={{ fontFamily: "var(--font-display)" }}>
                          {product.name}
                        </p>
                        <p className="text-sm font-black mt-1" style={{ color: "var(--forest-green)", fontFamily: "var(--font-mono)" }}>
                          ₦{(product.retailPrice / 100).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none" style={{ zIndex: 5 }}>
                <div className="w-80 h-80 rounded-full border-2 border-white/10 animate-spin-slow" />
              </div>
            </div>
          </div>

          {/* Wave */}
          <div className="absolute bottom-0 left-0 right-0" style={{ zIndex: 4 }}>
            <svg viewBox="0 0 1440 80" xmlns="http://www.w3.org/2000/svg" className="w-full block"
              style={{ fill: "var(--page-bg)" }}>
              <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" />
            </svg>
          </div>
        </section>

        {/* ===== TRUST BADGES ===== */}
        <section className="py-8 shoe-doodle-bg" style={{ background: "var(--page-bg)" }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { icon: Truck, title: "Free Delivery", desc: "On orders over ₦100,000", color: "#EEF2FF", ic: "#4338CA" },
                { icon: Shield, title: "100% Authentic", desc: "Every pair verified genuine", color: "#F0FDF4", ic: "#15803D" },
                { icon: RefreshCw, title: "Easy Returns", desc: "30-day hassle-free returns", color: "#FFF7ED", ic: "#C2410C" },
              ].map((b) => (
                <div key={b.title} className="flex items-center gap-4 p-5 rounded-2xl card-lift shadow-sm">
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0" style={{ background: b.color }}>
                    <b.icon size={22} style={{ color: b.ic }} />
                  </div>
                  <div>
                    <p className="font-bold text-sm" style={{ fontFamily: "var(--font-display)" }}>{b.title}</p>
                    <p className="text-xs" style={{ color: "var(--mid-grey)" }}>{b.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== TOP SELLERS ===== */}
        <section className="py-12 shoe-doodle-bg" style={{ background: "var(--page-bg)" }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex items-end justify-between mb-8">
              <div>
                <p className="section-eyebrow mb-1"></p>
                <h2 className="section-title">Top Sellers 🔥</h2>
              </div>
              <Link href="/shop?sort=sales"
                className="hidden sm:flex items-center gap-1.5 font-bold text-sm transition-all hover:gap-3"
                style={{ color: "var(--vibrant-orange)", fontFamily: "var(--font-display)" }}>
                View all <ArrowRight size={16} />
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {topSellers.slice(0, 4).map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} showSalesBadge />
              ))}
            </div>
          </div>
        </section>

        {/* ===== CATEGORIES WITH BRAND SUBCATEGORIES ===== */}
        <section className="py-12" style={{ background: "var(--forest-green)" }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-10">
              <p className="section-eyebrow mb-2" style={{ color: "var(--warm-yellow)" }}></p>
              <h2 className="section-title text-white">Browse by Style & Brand</h2>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {categories.map((cat, i) => (
                <div key={cat.name} className="bg-white/10 hover:bg-white/15 rounded-2xl p-5 transition-all"
                  style={{ animationDelay: `${i * 60}ms` }}>
                  <Link href={`/shop?category=${encodeURIComponent(cat.name)}`}
                    className="flex items-center gap-3 mb-3">
                    <span className="text-2xl">{cat.emoji}</span>
                    <span className="font-black text-white text-base" style={{ fontFamily: "var(--font-display)" }}>
                      {cat.name}
                    </span>
                  </Link>
                  <div className="flex flex-wrap gap-1.5">
                    {cat.brands.map((brand) => (
                      <Link key={brand}
                        href={`/shop?category=${encodeURIComponent(cat.name)}&subcategory=${encodeURIComponent(brand)}`}
                        className="text-xs font-bold px-2.5 py-1 rounded-full transition-all hover:bg-white"
                        style={{
                          background: "rgba(255,255,255,0.15)",
                          color: "rgba(255,255,255,0.85)",
                          fontFamily: "var(--font-mono)",
                        }}>
                        {brand}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== ALL PRODUCTS ===== */}
        <section className="py-12 shoe-doodle-bg" style={{ background: "var(--page-bg)" }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex items-end justify-between mb-8">
              <div>
                <p className="section-eyebrow mb-1"></p>
                <h2 className="section-title">New Arrivals</h2>
              </div>
              <span className="text-sm" style={{ color: "var(--mid-grey)", fontFamily: "var(--font-mono)" }}>
                {allProducts.length} pairs
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              {allProducts.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))}
            </div>
          </div>
        </section>

        {/* ===== CTA ===== */}
        <section className="py-16 mx-4 sm:mx-6 mb-8 rounded-3xl overflow-hidden relative"
          style={{ background: "var(--forest-green)" }}>
          <div className="absolute inset-0 opacity-5"
            style={{ backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
          <div className="relative text-center px-4">
            <p className="section-eyebrow mb-3" style={{ color: "var(--warm-yellow)" }}></p>
            <h2 className="text-4xl sm:text-5xl font-black text-white mb-4" style={{ fontFamily: "var(--font-display)" }}>
              Walk in style every day, just as it shoed be.
            </h2>
            <p className="mb-8 text-lg max-w-md mx-auto" style={{ color: "rgba(255,255,255,0.7)" }}>
              Thousands of Nigerians shop keeksarena for authentic premium footwear.
            </p>
            <Link href="/shop" className="btn-orange inline-flex items-center gap-2 px-8 py-4 text-base">
              Shop All Shoes <ArrowRight size={18} />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
