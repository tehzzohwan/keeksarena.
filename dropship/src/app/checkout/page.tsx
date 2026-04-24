"use client";

import { useState } from "react";
import { useCartStore } from "@/store/cart";
import { formatPrice } from "@/lib/utils";
import { createCheckoutSession } from "@/lib/actions/orders";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Image from "next/image";
import { Lock, CreditCard, ArrowRight, MapPin, User, Mail } from "lucide-react";
import toast from "react-hot-toast";

export default function CheckoutPage() {
  const { items, totalRetail } = useCartStore();
  const [loading, setLoading] = useState(false);
  const total = totalRetail();
  const shipping = total >= 5000 ? 0 : 599;

  const [form, setForm] = useState({
    email: "", name: "", line1: "", line2: "",
    city: "", state: "", zip: "", country: "US",
  });
  const set = (f: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm((prev) => ({ ...prev, [f]: e.target.value }));

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!items.length) return;
    setLoading(true);
    try {
      const { url } = await createCheckoutSession(items, form);
      window.location.href = url;
    } catch {
      toast.error("Something went wrong. Please try again.");
      setLoading(false);
    }
  }

  const fieldClass = "w-full px-4 py-3 rounded-2xl border-2 border-gray-200 text-sm outline-none focus:border-green-forest transition-colors bg-white";
  const labelClass = "block text-xs font-bold text-gray-600 mb-1.5 uppercase tracking-wide";

  return (
    <>
      <Navbar />
      <main className="pt-20 min-h-screen" style={{ background: "var(--soft-cream)" }}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
          <h1 className="text-3xl font-black text-gray-900 mb-8" style={{ fontFamily: "var(--font-display)" }}>
            Checkout
          </h1>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Contact */}
              <div className="bg-white rounded-3xl p-6 shadow-sm">
                <div className="flex items-center gap-2 mb-5">
                  <div className="w-8 h-8 rounded-xl flex items-center justify-center"
                    style={{ background: "#EEF2FF" }}>
                    <User size={16} style={{ color: "#4338CA" }} />
                  </div>
                  <h2 className="font-bold text-gray-900" style={{ fontFamily: "var(--font-display)" }}>
                    Contact Info
                  </h2>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className={labelClass}>Full Name</label>
                    <input type="text" required value={form.name} onChange={set("name")}
                      placeholder="Jane Smith" className={fieldClass} />
                  </div>
                  <div>
                    <label className={labelClass}>Email</label>
                    <input type="email" required value={form.email} onChange={set("email")}
                      placeholder="you@example.com" className={fieldClass} />
                  </div>
                </div>
              </div>

              {/* Shipping */}
              <div className="bg-white rounded-3xl p-6 shadow-sm">
                <div className="flex items-center gap-2 mb-5">
                  <div className="w-8 h-8 rounded-xl flex items-center justify-center"
                    style={{ background: "#F0FDF4" }}>
                    <MapPin size={16} style={{ color: "#15803D" }} />
                  </div>
                  <h2 className="font-bold text-gray-900" style={{ fontFamily: "var(--font-display)" }}>
                    Shipping Address
                  </h2>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className={labelClass}>Address Line 1</label>
                    <input type="text" required value={form.line1} onChange={set("line1")}
                      placeholder="123 Main Street" className={fieldClass} />
                  </div>
                  <div>
                    <label className={labelClass}>Address Line 2 (optional)</label>
                    <input type="text" value={form.line2} onChange={set("line2")}
                      placeholder="Apt, suite, unit…" className={fieldClass} />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className={labelClass}>City</label>
                      <input type="text" required value={form.city} onChange={set("city")}
                        placeholder="New York" className={fieldClass} />
                    </div>
                    <div>
                      <label className={labelClass}>State</label>
                      <input type="text" required value={form.state} onChange={set("state")}
                        placeholder="NY" className={fieldClass} />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className={labelClass}>ZIP Code</label>
                      <input type="text" required value={form.zip} onChange={set("zip")}
                        placeholder="10001" className={fieldClass} />
                    </div>
                    <div>
                      <label className={labelClass}>Country</label>
                      <select value={form.country} onChange={set("country")} className={fieldClass}>
                        <option value="US">🇺🇸 United States</option>
                        <option value="CA">🇨🇦 Canada</option>
                        <option value="GB">🇬🇧 United Kingdom</option>
                        <option value="AU">🇦🇺 Australia</option>
                        <option value="NG">🇳🇬 Nigeria</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              {/* Payment note */}
              <div className="flex items-start gap-3 p-4 rounded-2xl"
                style={{ background: "rgba(12,81,63,0.06)" }}>
                <CreditCard size={18} style={{ color: "var(--forest-green)" }} className="mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm font-bold text-gray-800" style={{ fontFamily: "var(--font-display)" }}>
                    Secure Payment via Stripe
                  </p>
                  <p className="text-xs text-gray-500 mt-0.5">
                    You'll be redirected to Stripe's secure checkout. We never store card details.
                  </p>
                </div>
              </div>

              <button type="submit" disabled={loading || !items.length}
                className="btn-orange w-full flex items-center justify-center gap-3 py-5 text-lg">
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Redirecting to Stripe…
                  </>
                ) : (
                  <>
                    <Lock size={18} />
                    Pay {formatPrice(total + shipping)} Securely
                    <ArrowRight size={18} />
                  </>
                )}
              </button>
            </form>

            {/* Order Summary */}
            <div>
              <div className="bg-white rounded-3xl shadow-sm p-6 sticky top-24">
                <h2 className="font-black text-xl text-gray-900 mb-5" style={{ fontFamily: "var(--font-display)" }}>
                  Order Summary
                </h2>

                <div className="space-y-3 mb-5">
                  {items.map((item) => (
                    <div key={item.productId} className="flex items-center gap-3">
                      <div className="relative w-14 h-14 rounded-2xl overflow-hidden bg-gray-100 shrink-0">
                        <Image src={item.image} alt={item.name} fill className="object-cover" />
                        <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center text-white font-black text-xs"
                          style={{ background: "var(--vibrant-orange)", fontFamily: "var(--font-display)" }}>
                          {item.quantity}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-gray-800 truncate" style={{ fontFamily: "var(--font-display)" }}>
                          {item.name}
                        </p>
                      </div>
                      <span className="text-sm font-bold text-gray-900 shrink-0" style={{ fontFamily: "var(--font-display)" }}>
                        {formatPrice(item.retailPrice * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="border-t-2 border-dashed border-gray-100 pt-4 space-y-2 text-sm">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span className="font-semibold">{formatPrice(total)}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Shipping</span>
                    <span className={`font-semibold ${shipping === 0 ? "text-green-600" : ""}`}>
                      {shipping === 0 ? "Free 🎉" : formatPrice(shipping)}
                    </span>
                  </div>
                  <div className="pt-2 flex justify-between font-black text-lg"
                    style={{ fontFamily: "var(--font-display)" }}>
                    <span>Total</span>
                    <span style={{ color: "var(--forest-green)" }}>{formatPrice(total + shipping)}</span>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-center gap-1.5 text-xs text-gray-400">
                  <Lock size={11} />
                  <span>Secured by Stripe</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
