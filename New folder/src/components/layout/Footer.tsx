import Link from "next/link";
import { Package, Mail, Twitter, Instagram } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-300 mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center">
                <Package size={16} className="text-white" />
              </div>
              <span className="font-display text-xl font-bold text-white">
                keeks<span className="text-brand-400">arena</span>.
              </span>
            </Link>
            <p className="text-sm text-stone-400 leading-relaxed max-w-xs">
              Curated premium products delivered to your door. Quality you can
              trust, prices you'll love.
            </p>
            <div className="flex gap-3 mt-6">
              {[Twitter, Instagram, Mail].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 bg-stone-800 hover:bg-brand-600 rounded-lg flex items-center justify-center transition-colors"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
              Shop
            </h4>
            <ul className="space-y-2 text-sm">
              {["All Products", "Electronics", "Accessories", "Home & Kitchen", "Sports & Fitness"].map(
                (cat) => (
                  <li key={cat}>
                    <Link
                      href={`/shop?category=${encodeURIComponent(cat)}`}
                      className="hover:text-white transition-colors"
                    >
                      {cat}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
              Help
            </h4>
            <ul className="space-y-2 text-sm">
              {[
                { label: "Track Order", href: "/track" },
                { label: "My Account", href: "/account/orders" },
                { label: "Returns", href: "#" },
                { label: "Shipping Info", href: "#" },
                { label: "Contact Us", href: "#" },
              ].map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="hover:text-white transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-stone-800 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-stone-500">
          <p>© {new Date().getFullYear()} DropShip Pro. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-stone-300 transition-colors">Privacy</a>
            <a href="#" className="hover:text-stone-300 transition-colors">Terms</a>
            <a href="#" className="hover:text-stone-300 transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
