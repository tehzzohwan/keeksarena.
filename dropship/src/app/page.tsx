import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Truck, Shield, RefreshCw, Star, Zap } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ProductCard from "@/components/shop/ProductCard";
import { getProducts } from "@/lib/actions/products";

export default async function HomePage() {
  const products = await getProducts({ active: true });
  const featured = products.slice(0, 4);

  const categories = [
    { emoji: "👟", name: "Sneakers", color: "#EEF2FF", textColor: "#4338CA" },
    { emoji: "🥾", name: "Boots", color: "#FFF7ED", textColor: "#C2410C" },
    { emoji: "👠", name: "Heels", color: "#FFF1F2", textColor: "#BE123C" },
    { emoji: "🩴", name: "Sandals", color: "#F0FDF4", textColor: "#15803D" },
    { emoji: "👞", name: "Formal", color: "#F5F3FF", textColor: "#6D28D9" },
    { emoji: "🥿", name: "Casual", color: "#FFFBEB", textColor: "#B45309" },
  ];

  return (
    <>
      <Navbar />
      <main>
        {/* ===== HERO ===== */}
        <section className="relative min-h-screen flex items-center overflow-hidden pt-16"
          style={{ background: "var(--forest-green)" }}>

          {/* Background blobs */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute -top-20 -right-20 w-96 h-96 rounded-full opacity-20 animate-float2"
              style={{ background: "var(--warm-yellow)" }} />
            <div className="absolute bottom-20 -left-20 w-64 h-64 rounded-full opacity-15 animate-float"
              style={{ background: "var(--vibrant-orange)" }} />
            <div className="absolute top-1/2 left-1/3 w-32 h-32 rounded-full opacity-10"
              style={{ background: "var(--warm-yellow)" }} />
            {/* Grid pattern */}
            <div className="absolute inset-0 opacity-5"
              style={{ backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left content */}
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 animate-fade-up"
                style={{ background: "rgba(255,237,179,0.15)", border: "1px solid rgba(255,237,179,0.3)" }}>
                <Zap size={14} style={{ color: "var(--warm-yellow)" }} />
                <span className="text-xs font-bold" style={{ color: "var(--warm-yellow)", fontFamily: "var(--font-display)" }}>
                  Free shipping on orders over &#8358;100k
                </span>
              </div>

              <h1 className="font-black leading-tight mb-6 animate-fade-up delay-100 opacity-0-init text-white"
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(42px, 6vw, 76px)",
                  animationFillMode: "forwards"
                }}>
                As It,<br />
                <span style={{ color: "var(--warm-yellow)" }}>Shoed Be.</span>
              </h1>

              <p className="text-lg mb-8 animate-fade-up delay-200 opacity-0-init leading-relaxed"
                style={{ color: "rgba(255,255,255,0.75)", animationFillMode: "forwards", maxWidth: "480px" }}>
                Discover keeksarena's curated collection of premium shoes — sneakers, boots, heels and more. Delivered straight to your door.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 animate-fade-up delay-300 opacity-0-init"
                style={{ animationFillMode: "forwards" }}>
                <Link href="/shop"
                  className="btn-orange inline-flex items-center justify-center gap-2 px-8 py-4 text-base">
                  Shop Now <ArrowRight size={18} />
                </Link>
                <Link href="/track"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base rounded-full font-bold transition-all border-2 text-white hover:bg-white/10"
                  style={{ borderColor: "rgba(255,255,255,0.3)", fontFamily: "var(--font-display)" }}>
                  Track Order
                </Link>
              </div>

              {/* Stats */}
              <div className="flex gap-8 mt-12 animate-fade-down delay-400 opacity-0-init"
                style={{ animationFillMode: "forwards" }}>
                {[
                  { value: "10K+", label: "Customers" },
                  { value: "500+", label: "Products" },
                  { value: "4.9★", label: "Rating" },
                ].map((stat) => (
                  <div key={stat.label}>
                    <div className="text-3xl font-black text-white" style={{ fontFamily: "var(--font-display)" }}>
                      {stat.value}
                    </div>
                    <div className="text-sm" style={{ color: "rgba(255,255,255,0.6)" }}>{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — floating product cards */}
            <div className="hidden lg:flex relative h-[500px] items-center justify-center">
              {featured.slice(0, 3).map((product, i) => {
                const imgs = JSON.parse(product.images || "[]");
                const pos = [
                  { top: "10%", left: "10%", rotate: "-6deg", z: 10 },
                  { top: "20%", right: "5%", rotate: "4deg", z: 20 },
                  { bottom: "10%", left: "25%", rotate: "-2deg", z: 15 },
                ][i];
                return (
                  <div key={product.id}
                    className={i === 0 ? "animate-float" : i === 1 ? "animate-float2" : "animate-float"}
                    style={{
                      position: "absolute",
                      ...pos,
                      zIndex: pos.z,
                      transform: `rotate(${pos.rotate})`,
                      animationDelay: `${i * 0.8}s`,
                    }}>
                    <div className="bg-white rounded-2xl shadow-2xl overflow-hidden w-44"
                      style={{ boxShadow: "0 20px 60px rgba(0,0,0,0.25)" }}>
                      <div className="relative w-44 h-44">
                        <Image src={imgs[0] || ""} alt={product.name} fill className="object-cover" />
                      </div>
                      <div className="p-3">
                        <p className="text-xs font-bold text-gray-900 truncate" style={{ fontFamily: "var(--font-display)" }}>
                          {product.name}
                        </p>
                        <p className="text-sm font-black mt-1" style={{ color: "var(--forest-green)", fontFamily: "var(--font-display)" }}>
                          ${(product.retailPrice / 100).toFixed(2)}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Decorative ring */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-80 h-80 rounded-full border-2 border-white/10 animate-spin-slow" />
                <div className="absolute w-60 h-60 rounded-full border border-white/5" />
              </div>
            </div>
          </div>

          {/* Bottom wave */}
          <div className="absolute bottom-0 left-0 right-0">
            <svg viewBox="0 0 1440 80" xmlns="http://www.w3.org/2000/svg" className="w-full block"
              style={{ fill: "var(--soft-cream)" }}>
              <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" />
            </svg>
          </div>
        </section>

        {/* ===== TRUST BADGES ===== */}
        <section className="py-8" style={{ background: "var(--soft-cream)" }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { icon: Truck, title: "Free Shipping", desc: "On orders over $50", color: "#EEF2FF", iconColor: "#4338CA" },
                { icon: Shield, title: "Secure Payment", desc: "256-bit SSL encryption", color: "#F0FDF4", iconColor: "#15803D" },
                { icon: RefreshCw, title: "Easy Returns", desc: "30-day return policy", color: "#FFF7ED", iconColor: "#C2410C" },
              ].map((badge) => (
                <div key={badge.title} className="flex items-center gap-4 p-5 rounded-2xl bg-white shadow-sm card-lift">
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
                    style={{ background: badge.color }}>
                    <badge.icon size={22} style={{ color: badge.iconColor }} />
                  </div>
                  <div>
                    <p className="font-bold text-sm text-gray-900" style={{ fontFamily: "var(--font-display)" }}>
                      {badge.title}
                    </p>
                    <p className="text-xs text-gray-500">{badge.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== CATEGORIES ===== */}
        <section className="py-12" style={{ background: "var(--soft-cream)" }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="section-eyebrow mb-1">Browse by category</p>
                <h2 className="section-title">What are you looking for?</h2>
              </div>
            </div>
            <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-2">
              {categories.map((cat, i) => (
                <Link key={cat.name}
                  href={`/shop?category=${encodeURIComponent(cat.name)}`}
                  className="flex items-center gap-3 px-6 py-4 rounded-2xl bg-white shadow-sm card-lift shrink-0 border-2 border-transparent hover:border-current transition-all"
                  style={{ animationDelay: `${i * 80}ms` }}>
                  <span className="text-2xl">{cat.emoji}</span>
                  <span className="font-bold text-sm whitespace-nowrap" style={{ fontFamily: "var(--font-display)", color: cat.textColor }}>
                    {cat.name}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ===== FEATURED PRODUCTS ===== */}
        <section className="py-12" style={{ background: "var(--soft-cream)" }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex items-end justify-between mb-8">
              <div>
                <p className="section-eyebrow mb-1">Handpicked for you</p>
                <h2 className="section-title">Fresh Kicks 🔥</h2>
              </div>
              <Link href="/shop"
                className="hidden sm:flex items-center gap-1.5 font-bold text-sm transition-all hover:gap-3"
                style={{ color: "var(--vibrant-orange)", fontFamily: "var(--font-display)" }}>
                View all <ArrowRight size={16} />
              </Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {featured.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))}
            </div>
          </div>
        </section>

        {/* ===== PROMO BANNER ===== */}
        <section className="py-6 px-4 sm:px-6">
          <div className="max-w-7xl mx-auto">
            <div className="relative overflow-hidden rounded-3xl p-8 sm:p-12 flex flex-col sm:flex-row items-center justify-between gap-6"
              style={{ background: "linear-gradient(135deg, var(--vibrant-orange) 0%, #c84c18 100%)" }}>
              <div className="absolute inset-0 opacity-10"
                style={{ backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)", backgroundSize: "30px 30px" }} />
              <div className="relative text-white text-center sm:text-left">
                <p className="text-sm font-bold opacity-80 mb-2" style={{ fontFamily: "var(--font-display)" }}>
                  LIMITED TIME OFFER
                </p>
                <h2 className="text-3xl sm:text-4xl font-black mb-3" style={{ fontFamily: "var(--font-display)" }}>
                  Free Shipping<br />This Week Only!
                </h2>
                <p className="opacity-80 text-sm max-w-xs">
                  No minimum order required. Get your favourite shoes delivered for free.
                </p>
              </div>
              <Link href="/shop"
                className="relative btn-green px-8 py-4 text-base shrink-0"
                style={{ background: "white", color: "var(--vibrant-orange)" }}>
                Shop the Sale
              </Link>
            </div>
          </div>
        </section>

        {/* ===== ALL PRODUCTS ===== */}
        <section className="py-12" style={{ background: "var(--soft-cream)" }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex items-end justify-between mb-8">
              <div>
                <p className="section-eyebrow mb-1">Our Full Collection</p>
                <h2 className="section-title">All Products</h2>
              </div>
              <span className="text-sm text-gray-400">{products.length} items</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              {products.map((product, i) => (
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
            <p className="section-eyebrow mb-3" style={{ color: "var(--warm-yellow)" }}>Join the family</p>
            <h2 className="text-4xl sm:text-5xl font-black text-white mb-4"
              style={{ fontFamily: "var(--font-display)" }}>
              Ready to find something great?
            </h2>
            <p className="text-green-100 mb-8 text-lg max-w-md mx-auto">
              Join thousands of happy customers who walk in style every day.
            </p>
            <Link href="/shop" className="btn-orange inline-flex items-center gap-2 px-8 py-4 text-base">
              Start Shopping <ArrowRight size={18} />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
