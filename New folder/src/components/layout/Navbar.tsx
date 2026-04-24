"use client";

import Link from "next/link";
import { useCartStore } from "@/store/cart";
import { ShoppingBag, Search, User, Menu, X, Package, LucideShoppingCart, ShapesIcon, PackageX } from "lucide-react";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Chelsea_Market } from "next/font/google";

export default function Navbar() {
  const totalItems = useCartStore((s) => s.totalItems);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setMenuOpen(false), [pathname]);

  const navLinks = [
    { href: "/shop", label: "Shop" },
    { href: "/shop?category=Electronics", label: "Electronics" },
    { href: "/shop?category=Accessories", label: "Accessories" },
    { href: "/shop?category=Home+%26+Kitchen", label: "Home" },
    { href: "/track", label: "Track Order" },
  ];

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-stone-100"
          : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center group-hover:bg-brand-700 transition-colors">
              <LucideShoppingCart size={30} className="text-white" />
            </div>
            <span className="font-display text-xl font-bold text-stone-900">
              keeks<span className="text-brand-600">arena</span>.
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-brand-600",
                  pathname === link.href
                    ? "text-brand-600"
                    : "text-stone-600"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <Link
              href="/shop"
              className="p-2 text-stone-600 hover:text-brand-600 hover:bg-stone-100 rounded-lg transition-colors"
              aria-label="Search"
            >
              <Search size={20} />
            </Link>
            <Link
              href="/account/orders"
              className="p-2 text-stone-600 hover:text-brand-600 hover:bg-stone-100 rounded-lg transition-colors"
              aria-label="Account"
            >
              <User size={20} />
            </Link>
            <Link
              href="/cart"
              className="relative p-2 text-stone-600 hover:text-brand-600 hover:bg-stone-100 rounded-lg transition-colors"
              aria-label="Cart"
            >
              <ShoppingBag size={20} />
              {totalItems() > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-brand-600 text-white text-xs rounded-full flex items-center justify-center font-medium">
                  {totalItems() > 9 ? "9+" : totalItems()}
                </span>
              )}
            </Link>
            {/* Mobile menu toggle */}
            <button
              className="md:hidden p-2 text-stone-600 hover:text-brand-600 hover:bg-stone-100 rounded-lg transition-colors"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Menu"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-stone-100 shadow-lg">
          <nav className="flex flex-col px-4 py-3 gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="py-2.5 px-3 text-stone-700 hover:text-brand-600 hover:bg-stone-50 rounded-lg font-medium text-sm transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
