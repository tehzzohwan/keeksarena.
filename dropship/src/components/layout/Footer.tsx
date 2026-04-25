import Link from "next/link";

export default function Footer() {
  return (
    <footer style={{ background: "var(--forest-green)" }} className="text-white mt-0 relative">
      <div className="overflow-hidden" style={{ marginTop: "-1px" }}>
        <svg viewBox="0 0 1440 60" xmlns="http://www.w3.org/2000/svg" className="w-full block"
          style={{ fill: "var(--page-bg)", display: "block" }}>
          <path d="M0,30 C360,60 1080,0 1440,30 L1440,0 L0,0 Z" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center font-black text-sm"
                style={{ background: "var(--warm-yellow)", color: "var(--forest-green)", fontFamily: "var(--font-mono)" }}>
                ka.
              </div>
              <span className="text-2xl font-black" style={{ fontFamily: "var(--font-display)" }}>
                keeks<span style={{ fontFamily: "var(--font-mono)", color: "var(--warm-yellow)" }}>arena</span>.
              </span>
            </div>
            <p className="text-green-100 text-sm leading-relaxed max-w-xs mb-6">
              Nigeria's premium shoe destination. Authentic Nike, Adidas, Gucci, Louboutin & more — delivered to your door.
            </p>
            <div className="flex gap-2">
              <input placeholder="Your email for updates"
                className="flex-1 px-4 py-2.5 rounded-full text-sm text-gray-900 outline-none"
                style={{ fontFamily: "var(--font-body)" }} />
              <button className="btn-orange px-5 py-2.5 text-sm whitespace-nowrap">Subscribe</button>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-sm uppercase tracking-wider"
              style={{ color: "var(--warm-yellow)", fontFamily: "var(--font-mono)" }}>
              Categories
            </h4>
            <ul className="space-y-2.5">
              {["Sneakers", "Boots", "Heels", "Sandals", "Formal", "Casual"].map((cat) => (
                <li key={cat}>
                  <Link href={`/shop?category=${encodeURIComponent(cat)}`}
                    className="text-sm text-green-100 hover:text-white transition-colors">
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-sm uppercase tracking-wider"
              style={{ color: "var(--warm-yellow)", fontFamily: "var(--font-mono)" }}>
              Help
            </h4>
            <ul className="space-y-2.5">
              {[
                { label: "Track Order", href: "/track" },
                { label: "My Account", href: "/account/profile" },
                { label: "My Orders", href: "/account/orders" },
                { label: "Returns", href: "#" },
                { label: "Contact Us", href: "#" },
              ].map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-sm text-green-100 hover:text-white transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-10 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-green-200" style={{ fontFamily: "var(--font-mono)" }}>
            © {new Date().getFullYear()} keeksarena. All rights reserved. 🇳🇬
          </p>
          <div className="flex gap-6">
            {["Privacy", "Terms", "Cookies"].map((l) => (
              <a key={l} href="#" className="text-xs text-green-200 hover:text-white transition-colors"
                style={{ fontFamily: "var(--font-mono)" }}>{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
