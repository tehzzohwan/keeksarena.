"use client";

import Link from "next/link";
import { useCartStore } from "@/store/cart";
import { ShoppingBag, Search, User, Home, Grid3X3, X, Menu, LogOut, Settings } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useSession, signOut } from "next-auth/react";
import DarkModeToggle from "@/components/ui/DarkModeToggle";

export default function Navbar() {
  const totalItems = useCartStore((s) => s.totalItems);
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [cartBounce, setCartBounce] = useState(false);
  const [prevCount, setPrevCount] = useState(0);
  const pathname = usePathname();
  const count = totalItems();
  const { data: session } = useSession();
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (count > prevCount) { setCartBounce(true); setTimeout(() => setCartBounce(false), 600); }
    setPrevCount(count);
  }, [count, prevCount]);

  useEffect(() => {
    setMenuOpen(false); setSearchOpen(false); setProfileOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) setProfileOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const cats = ["Sneakers", "Boots", "Heels", "Sandals", "Formal", "Casual"];
  const isAdmin = session?.user?.role === "ADMIN";
  const initials = session?.user?.name
    ? session.user.name.split(" ").map((w: string) => w[0]).join("").toUpperCase().slice(0, 2)
    : null;

  const navBg = scrolled ? "glass shadow-sm" : "bg-white/95 dark:bg-gray-900/95";

  return (
    <>
      <header className={cn("fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b", navBg)}
        style={{ borderColor: scrolled ? "var(--border-color)" : "transparent" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 shrink-0">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center font-black text-xs text-white"
                style={{ background: "var(--forest-green)", fontFamily: "var(--font-mono)" }}>ka.</div>
              <span className="text-xl font-black hidden sm:block"
                style={{ fontFamily: "var(--font-display)", color: "var(--forest-green)" }}>
                keeks<span style={{ fontFamily: "var(--font-mono)", color: "var(--vibrant-orange)" }}>arena</span>.
              </span>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-1">
              {cats.map((cat) => (
                <Link key={cat} href={`/shop?category=${encodeURIComponent(cat)}`}
                  className="px-3 py-2 rounded-full text-sm font-semibold transition-all hover:bg-gray-100 dark:hover:bg-white/10"
                  style={{ fontFamily: "var(--font-display)", color: "var(--text-secondary)" }}>{cat}</Link>
              ))}
              <Link href="/track" className="px-3 py-2 rounded-full text-sm font-bold transition-all"
                style={{ fontFamily: "var(--font-mono)", color: "var(--vibrant-orange)" }}>Track</Link>
            </nav>

            <div className="flex items-center gap-1">
              {/* Dark mode */}
              <DarkModeToggle />

              {/* Search */}
              <button onClick={() => setSearchOpen(true)}
                className="p-2.5 rounded-full hover:bg-gray-100 dark:hover:bg-white/10 transition-colors"
                style={{ color: "var(--text-secondary)" }}>
                <Search size={20} />
              </button>

              {/* Profile dropdown */}
              <div ref={profileRef} className="relative hidden sm:block">
                <button onClick={() => setProfileOpen(!profileOpen)}
                  className="p-1.5 rounded-full hover:bg-gray-100 dark:hover:bg-white/10 transition-colors">
                  {initials ? (
                    <div className="w-8 h-8 rounded-full flex items-center justify-center font-black text-xs text-white"
                      style={{ background: "var(--forest-green)", fontFamily: "var(--font-mono)" }}>{initials}</div>
                  ) : (
                    <User size={20} style={{ color: "var(--text-secondary)" }} />
                  )}
                </button>
                {profileOpen && (
                  <div className="absolute right-0 top-12 w-56 rounded-2xl shadow-xl border overflow-hidden animate-fade-up z-50"
                    style={{ background: "var(--card-bg)", borderColor: "var(--border-color)" }}>
                    {session ? (
                      <>
                        <div className="px-4 py-3 border-b" style={{ borderColor: "var(--border-color)" }}>
                          <p className="text-sm font-bold truncate" style={{ fontFamily: "var(--font-display)", color: "var(--text-primary)" }}>
                            {session.user.name ?? "My Account"}
                          </p>
                          <p className="text-xs truncate" style={{ color: "var(--text-secondary)", fontFamily: "var(--font-mono)" }}>
                            {session.user.email}
                          </p>
                        </div>
                        <div className="py-1">
                          {[
                            { href: "/account/profile", label: "My Profile", icon: User },
                            { href: "/account/orders", label: "My Orders", icon: ShoppingBag },
                          ].map((l) => (
                            <Link key={l.href} href={l.href}
                              className="flex items-center gap-3 px-4 py-2.5 text-sm font-semibold transition-colors hover:bg-gray-50 dark:hover:bg-white/5"
                              style={{ fontFamily: "var(--font-display)", color: "var(--text-primary)" }}>
                              <l.icon size={15} style={{ color: "var(--text-secondary)" }} /> {l.label}
                            </Link>
                          ))}
                          {isAdmin && (
                            <Link href="/admin"
                              className="flex items-center gap-3 px-4 py-2.5 text-sm font-semibold transition-colors hover:bg-orange-50"
                              style={{ color: "var(--vibrant-orange)", fontFamily: "var(--font-display)" }}>
                              <Settings size={15} /> Admin Panel
                            </Link>
                          )}
                        </div>
                        <div className="border-t py-1" style={{ borderColor: "var(--border-color)" }}>
                          <button onClick={() => signOut({ callbackUrl: "/" })}
                            className="w-full flex items-center gap-3 px-4 py-2.5 text-sm font-semibold text-red-500 hover:bg-red-50 transition-colors"
                            style={{ fontFamily: "var(--font-display)" }}>
                            <LogOut size={15} /> Sign Out
                          </button>
                        </div>
                      </>
                    ) : (
                      <div className="py-1">
                        {[
                          { href: "/auth/login", label: "Sign In" },
                          { href: "/auth/register", label: "Create Account" },
                        ].map((l) => (
                          <Link key={l.href} href={l.href}
                            className="flex items-center gap-3 px-4 py-2.5 text-sm font-semibold transition-colors hover:bg-gray-50 dark:hover:bg-white/5"
                            style={{ fontFamily: "var(--font-display)", color: "var(--text-primary)" }}>
                            {l.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Cart */}
              <Link href="/cart" className="relative p-2.5 rounded-full hover:bg-gray-100 dark:hover:bg-white/10 transition-colors"
                style={{ color: "var(--text-secondary)" }}>
                <ShoppingBag size={20} />
                {count > 0 && (
                  <span className={cn("absolute -top-0.5 -right-0.5 w-5 h-5 text-white text-xs rounded-full flex items-center justify-center font-bold",
                    cartBounce ? "animate-pop-in" : "")}
                    style={{ background: "var(--vibrant-orange)", fontFamily: "var(--font-mono)", fontSize: "10px" }}>
                    {count > 9 ? "9+" : count}
                  </span>
                )}
              </Link>

              <button onClick={() => setMenuOpen(!menuOpen)}
                className="md:hidden p-2.5 rounded-full hover:bg-gray-100 dark:hover:bg-white/10 transition-colors"
                style={{ color: "var(--text-secondary)" }}>
                {menuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden border-t shadow-lg animate-slide-up"
            style={{ background: "var(--card-bg)", borderColor: "var(--border-color)" }}>
            <div className="px-4 py-3 space-y-1">
              {cats.map((cat) => (
                <Link key={cat} href={`/shop?category=${encodeURIComponent(cat)}`}
                  className="flex items-center px-4 py-3 rounded-2xl font-semibold text-sm transition-colors hover:bg-gray-50 dark:hover:bg-white/5"
                  style={{ fontFamily: "var(--font-display)", color: "var(--text-primary)" }}>{cat}</Link>
              ))}
              <Link href="/track" className="flex items-center px-4 py-3 rounded-2xl font-bold text-sm transition-colors"
                style={{ fontFamily: "var(--font-mono)", color: "var(--vibrant-orange)" }}>📦 Track Order</Link>
              <div className="border-t pt-2 mt-2" style={{ borderColor: "var(--border-color)" }}>
                {session ? (
                  <>
                    <Link href="/account/profile" className="flex items-center gap-2 px-4 py-3 rounded-2xl font-semibold text-sm transition-colors hover:bg-gray-50 dark:hover:bg-white/5"
                      style={{ fontFamily: "var(--font-display)", color: "var(--text-primary)" }}>
                      <User size={15} /> My Profile
                    </Link>
                    <Link href="/account/orders" className="flex items-center gap-2 px-4 py-3 rounded-2xl font-semibold text-sm transition-colors hover:bg-gray-50 dark:hover:bg-white/5"
                      style={{ fontFamily: "var(--font-display)", color: "var(--text-primary)" }}>
                      <ShoppingBag size={15} /> My Orders
                    </Link>
                    {isAdmin && (
                      <Link href="/admin" className="flex items-center gap-2 px-4 py-3 rounded-2xl font-semibold text-sm transition-colors hover:bg-orange-50"
                        style={{ color: "var(--vibrant-orange)", fontFamily: "var(--font-display)" }}>
                        <Settings size={15} /> Admin Panel
                      </Link>
                    )}
                    <button onClick={() => signOut({ callbackUrl: "/" })}
                      className="w-full flex items-center gap-2 px-4 py-3 rounded-2xl font-semibold text-sm text-red-500 hover:bg-red-50 transition-colors"
                      style={{ fontFamily: "var(--font-display)" }}>
                      <LogOut size={15} /> Sign Out
                    </button>
                  </>
                ) : (
                  <>
                    <Link href="/auth/login" className="flex items-center gap-2 px-4 py-3 rounded-2xl font-semibold text-sm transition-colors hover:bg-gray-50"
                      style={{ fontFamily: "var(--font-display)", color: "var(--text-primary)" }}>
                      Sign In
                    </Link>
                    <Link href="/auth/register" className="flex items-center gap-2 px-4 py-3 rounded-2xl font-semibold text-sm transition-colors hover:bg-green-50"
                      style={{ color: "var(--forest-green)", fontFamily: "var(--font-display)" }}>
                      Create Account
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Search overlay */}
      {searchOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setSearchOpen(false)} />
          <div className="relative w-full max-w-xl animate-fade-up">
            <form action="/shop" className="flex items-center gap-3 rounded-2xl shadow-2xl p-3"
              style={{ background: "var(--card-bg)" }}>
              <Search size={20} style={{ color: "var(--forest-green)" }} className="ml-2 shrink-0" />
              <input name="search" autoFocus placeholder="Search by shoe, brand, style…"
                className="flex-1 text-base outline-none bg-transparent"
                style={{ fontFamily: "var(--font-body)", color: "var(--text-primary)" }} />
              <button type="button" onClick={() => setSearchOpen(false)}
                className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-white/10 transition-colors">
                <X size={18} style={{ color: "var(--text-secondary)" }} />
              </button>
            </form>
            <div className="mt-3 rounded-2xl shadow-lg p-4" style={{ background: "var(--card-bg)" }}>
              <p className="text-xs font-bold mb-3 uppercase tracking-wider" style={{ fontFamily: "var(--font-mono)", color: "var(--text-secondary)" }}>
                Popular Searches
              </p>
              <div className="flex flex-wrap gap-2">
                {["Nike Air Force 1", "Jordan 1", "Timberland", "Louboutin", "Birkenstock"].map((s) => (
                  <Link key={s} href={`/shop?search=${encodeURIComponent(s)}`}
                    className="cat-pill inactive text-xs" onClick={() => setSearchOpen(false)}>
                    {s}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Bottom mobile nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 border-t shadow-lg"
        style={{ background: "var(--card-bg)", borderColor: "var(--border-color)" }}>
        <div className="grid grid-cols-4 h-16">
          {[
            { href: "/", icon: Home, label: "Home" },
            { href: "/shop", icon: Grid3X3, label: "Shop" },
            { href: "/cart", icon: ShoppingBag, label: "Cart", badge: count },
            { href: "/account/profile", icon: User, label: "Profile" },
          ].map(({ href, icon: Icon, label, badge }) => {
            const active = pathname === href || (href !== "/" && pathname.startsWith(href));
            return (
              <Link key={href} href={href} className="flex flex-col items-center justify-center gap-1 relative">
                <div className="relative">
                  <Icon size={22} style={{ color: active ? "var(--forest-green)" : "var(--text-secondary)" }} />
                  {badge != null && badge > 0 && (
                    <span className="absolute -top-1.5 -right-1.5 w-4 h-4 text-white rounded-full flex items-center justify-center font-bold"
                      style={{ background: "var(--vibrant-orange)", fontSize: "10px", fontFamily: "var(--font-mono)" }}>
                      {badge}
                    </span>
                  )}
                </div>
                <span className="text-xs font-semibold"
                  style={{ color: active ? "var(--forest-green)" : "var(--text-secondary)", fontFamily: "var(--font-display)" }}>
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
