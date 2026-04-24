"use client";

import { useState } from "react";
import { useCartStore } from "@/store/cart";
import { formatPrice } from "@/lib/utils";
import { createCheckoutSession } from "@/lib/actions/orders";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Image from "next/image";
import { Lock, CreditCard, ArrowRight } from "lucide-react";
import toast from "react-hot-toast";

export default function CheckoutPage() {
  const { items, totalRetail } = useCartStore();
  const [loading, setLoading] = useState(false);
  const total = totalRetail();

  const [form, setForm] = useState({
    email: "",
    name: "",
    line1: "",
    line2: "",
    city: "",
    state: "",
    zip: "",
    country: "US",
  });

  const set = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [field]: e.target.value }));

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!items.length) return;
    setLoading(true);
    try {
      const { url } = await createCheckoutSession(items, form);
      window.location.href = url;
    } catch (err) {
      toast.error("Something went wrong. Please try again.");
      console.error(err);
      setLoading(false);
    }
  }

  const inputClass =
    "w-full border border-stone-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent bg-white placeholder-stone-400";
  const labelClass = "block text-xs font-semibold text-stone-600 mb-1.5 uppercase tracking-wide";

  return (
    <>
      <Navbar />
      <main className="pt-24 min-h-screen bg-stone-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
          <h1 className="font-display text-3xl font-bold text-stone-900 mb-8">
            Checkout
          </h1>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Contact */}
              <div className="bg-white rounded-2xl p-6 border border-stone-100 shadow-sm">
                <h2 className="font-semibold text-stone-900 mb-4">Contact</h2>
                <div className="space-y-4">
                  <div>
                    <label className={labelClass}>Email</label>
                    <input
                      type="email"
                      required
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={set("email")}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="Jane Smith"
                      value={form.name}
                      onChange={set("name")}
                      className={inputClass}
                    />
                  </div>
                </div>
              </div>

              {/* Shipping */}
              <div className="bg-white rounded-2xl p-6 border border-stone-100 shadow-sm">
                <h2 className="font-semibold text-stone-900 mb-4">
                  Shipping Address
                </h2>
                <div className="space-y-4">
                  <div>
                    <label className={labelClass}>Address Line 1</label>
                    <input
                      type="text"
                      required
                      placeholder="123 Main St"
                      value={form.line1}
                      onChange={set("line1")}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Address Line 2 (optional)</label>
                    <input
                      type="text"
                      placeholder="Apt, suite, etc."
                      value={form.line2}
                      onChange={set("line2")}
                      className={inputClass}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className={labelClass}>City</label>
                      <input
                        type="text"
                        required
                        placeholder="New York"
                        value={form.city}
                        onChange={set("city")}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>State</label>
                      <input
                        type="text"
                        required
                        placeholder="NY"
                        value={form.state}
                        onChange={set("state")}
                        className={inputClass}
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className={labelClass}>ZIP Code</label>
                      <input
                        type="text"
                        required
                        placeholder="10001"
                        value={form.zip}
                        onChange={set("zip")}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Country</label>
                      <select
                        value={form.country}
                        onChange={set("country")}
                        className={inputClass}
                      >
                        <option value="US">United States</option>
                        <option value="CA">Canada</option>
                        <option value="GB">United Kingdom</option>
                        <option value="AU">Australia</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              {/* Payment note */}
              <div className="bg-stone-50 rounded-2xl p-4 border border-stone-200 flex items-start gap-3">
                <CreditCard size={18} className="text-brand-600 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-stone-800">
                    Secure Payment via Stripe
                  </p>
                  <p className="text-xs text-stone-500 mt-0.5">
                    You'll be redirected to Stripe's secure checkout to complete
                    payment. We never store card details.
                  </p>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading || !items.length}
                className="w-full flex items-center justify-center gap-3 bg-brand-600 hover:bg-brand-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold text-lg py-4 rounded-2xl transition-all active:scale-[0.98]"
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Redirecting…
                  </>
                ) : (
                  <>
                    <Lock size={18} />
                    Pay {formatPrice(total)} Securely
                    <ArrowRight size={18} />
                  </>
                )}
              </button>
            </form>

            {/* Order Summary */}
            <div>
              <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-6 sticky top-24">
                <h2 className="font-display text-xl font-bold text-stone-900 mb-4">
                  Order Summary
                </h2>

                <div className="space-y-3 mb-4">
                  {items.map((item) => (
                    <div key={item.productId} className="flex items-center gap-3">
                      <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-stone-100 shrink-0">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-cover"
                        />
                        <span className="absolute -top-1 -right-1 w-4 h-4 bg-brand-600 text-white text-xs rounded-full flex items-center justify-center font-bold">
                          {item.quantity}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-stone-800 truncate">
                          {item.name}
                        </p>
                      </div>
                      <span className="text-sm font-semibold text-stone-700">
                        {formatPrice(item.retailPrice * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-stone-100 pt-4 space-y-2 text-sm">
                  <div className="flex justify-between text-stone-600">
                    <span>Subtotal</span>
                    <span>{formatPrice(total)}</span>
                  </div>
                  <div className="flex justify-between text-stone-600">
                    <span>Shipping</span>
                    <span className="text-green-600 font-medium">
                      {total >= 5000 ? "Free" : formatPrice(599)}
                    </span>
                  </div>
                  <div className="border-t border-stone-100 pt-2 flex justify-between font-bold text-stone-900 text-base">
                    <span>Total</span>
                    <span>{formatPrice(total >= 5000 ? total : total + 599)}</span>
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-2 text-xs text-stone-400">
                  <Lock size={12} />
                  <span>Payments secured by Stripe</span>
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
