"use client";

import Link from "next/link";
import { useCartStore } from "@/store/cart";
import { ShoppingBag, Search, User, Home, Grid3X3, X, Menu, Package } from "lucide-react";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const totalItems = useCartStore((s) => s.totalItems);
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartBounce, setCartBounce] = useState(false);
  const [prevCount, setPrevCount] = useState(0);
  const pathname = usePathname();
  const count = totalItems();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (count > prevCount) {
      setCartBounce(true);
      setTimeout(() => setCartBounce(false), 600);
    }
    setPrevCount(count);
  }, [count, prevCount]);

  useEffect(() => { setMenuOpen(false); setSearchOpen(false); }, [pathname]);

  const cats = ["Sneakers", "Boots", "Heels", "Sandals", "Formal", "Casual"];

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled ? "glass shadow-sm border-b border-white/60" : "bg-white/95"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2.5 shrink-0">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center text-white font-black text-xs"
                style={{ background: "var(--forest-green)" }}>
                K
              </div>
              <span className="text-xl font-black hidden sm:block"
                style={{ fontFamily: "var(--font-display)", color: "var(--forest-green)" }}>
                keeks                 
                <span style={{ color: "orange" }}>
                  arena
                  </span>.
              </span>
            </Link>

            <nav className="hidden md:flex items-center gap-1">
              {cats.map((cat) => (
                <Link key={cat} href={`/shop?category=${encodeURIComponent(cat)}`}
                  className="px-4 py-2 rounded-full text-sm font-semibold transition-all hover:bg-green-50 text-gray-700"
                  style={{ fontFamily: "var(--font-display)" }}>
                  {cat}
                </Link>
              ))}
              <Link href="/track"
                className="px-4 py-2 rounded-full text-sm font-semibold transition-all"
                style={{ fontFamily: "var(--font-display)", color: "var(--vibrant-orange)" }}>
                Track Order
              </Link>
            </nav>

            <div className="flex items-center gap-1">
              <button onClick={() => setSearchOpen(true)}
                className="p-2.5 rounded-full hover:bg-gray-100 transition-colors text-gray-700">
                <Search size={20} />
              </button>
              <Link href="/account/orders"
                className="hidden sm:flex p-2.5 rounded-full hover:bg-gray-100 transition-colors text-gray-700">
                <User size={20} />
              </Link>
              <Link href="/cart" className="relative p-2.5 rounded-full hover:bg-gray-100 transition-colors text-gray-700">
                <ShoppingBag size={20} />
                {count > 0 && (
                  <span className={cn(
                    "absolute -top-0.5 -right-0.5 w-5 h-5 text-white text-xs rounded-full flex items-center justify-center font-bold",
                    cartBounce ? "animate-pop-in" : ""
                  )} style={{ background: "var(--vibrant-orange)", fontFamily: "var(--font-display)" }}>
                    {count > 9 ? "9+" : count}
                  </span>
                )}
              </Link>
              <button onClick={() => setMenuOpen(!menuOpen)}
                className="md:hidden p-2.5 rounded-full hover:bg-gray-100 transition-colors text-gray-700">
                {menuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>

        {menuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 shadow-lg animate-slide-up">
            <div className="px-4 py-3 space-y-1">
              {cats.map((cat) => (
                <Link key={cat} href={`/shop?category=${encodeURIComponent(cat)}`}
                  className="flex items-center px-4 py-3 rounded-2xl hover:bg-gray-50 font-semibold text-sm text-gray-800 transition-colors"
                  style={{ fontFamily: "var(--font-display)" }}>
                  {cat}
                </Link>
              ))}
              <Link href="/track"
                className="flex items-center px-4 py-3 rounded-2xl font-semibold text-sm transition-colors"
                style={{ fontFamily: "var(--font-display)", color: "var(--vibrant-orange)" }}>
                📦 Track My Order
              </Link>
            </div>
          </div>
        )}
      </header>

      {searchOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setSearchOpen(false)} />
          <div className="relative w-full max-w-xl animate-fade-up">
            <form action="/shop" className="flex items-center gap-3 bg-white rounded-2xl shadow-2xl p-3">
              <Search size={20} style={{ color: "var(--forest-green)" }} className="ml-2 shrink-0" />
              <input name="search" autoFocus placeholder="Search products…"
                className="flex-1 text-base outline-none bg-transparent"
                style={{ fontFamily: "var(--font-body)" }} />
              <button type="button" onClick={() => setSearchOpen(false)}
                className="p-2 rounded-xl hover:bg-gray-100 transition-colors">
                <X size={18} />
              </button>
            </form>
            <div className="mt-3 bg-white rounded-2xl shadow-lg p-4">
              <p className="text-xs font-semibold text-gray-400 mb-3 uppercase tracking-wider">Popular Searches</p>
              <div className="flex flex-wrap gap-2">
                {["Headphones", "Wallet", "Water Bottle", "Speaker", "Yoga Mat"].map((s) => (
                  <Link key={s} href={`/shop?search=${s}`}
                    className="cat-pill inactive" onClick={() => setSearchOpen(false)}>
                    {s}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Bottom mobile nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-gray-100 shadow-lg"
        style={{ background: "rgba(255,255,255,0.97)", backdropFilter: "blur(12px)" }}>
        <div className="grid grid-cols-4 h-16">
          {[
            { href: "/", icon: Home, label: "Home" },
            { href: "/shop", icon: Grid3X3, label: "Shop" },
            { href: "/cart", icon: ShoppingBag, label: "Cart", badge: count },
            { href: "/account/orders", icon: User, label: "Account" },
          ].map(({ href, icon: Icon, label, badge }) => {
            const active = pathname === href || (href !== "/" && pathname.startsWith(href));
            return (
              <Link key={href} href={href} className="flex flex-col items-center justify-center gap-1 relative">
                <div className="relative">
                  <Icon size={22} style={{ color: active ? "var(--forest-green)" : "#9CA3AF" }} />
                  {badge != null && badge > 0 && (
                    <span className="absolute -top-1.5 -right-1.5 w-4 h-4 text-white rounded-full flex items-center justify-center font-bold"
                      style={{ background: "var(--vibrant-orange)", fontSize: "10px", fontFamily: "var(--font-display)" }}>
                      {badge}
                    </span>
                  )}
                </div>
                <span className="text-xs font-semibold"
                  style={{ color: active ? "var(--forest-green)" : "#9CA3AF", fontFamily: "var(--font-display)" }}>
                  {label}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
