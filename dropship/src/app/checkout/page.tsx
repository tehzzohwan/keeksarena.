"use client";

import { useState } from "react";
import { useCartStore } from "@/store/cart";
import { formatPrice, FREE_SHIPPING_THRESHOLD, SHIPPING_FEE } from "@/lib/utils";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Image from "next/image";
import { Lock, MapPin, User, Package, CheckCircle } from "lucide-react";
import toast from "react-hot-toast";
import RemitaPayButton from "@/components/shop/RemitaPayButton";

export default function CheckoutPage() {
  const { items, totalRetail, clearCart } = useCartStore();
  const [step, setStep] = useState<"form" | "payment" | "done">("form");
  const [orderData, setOrderData] = useState<{ name: string; email: string } | null>(null);

  const total = totalRetail();
  const shipping = total >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  const grandTotal = total + shipping;

  const [form, setForm] = useState({
    email: "", name: "", line1: "", line2: "",
    city: "", state: "", zip: "", country: "Nigeria",
  });
  const set = (f: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm((prev) => ({ ...prev, [f]: e.target.value }));

  function handleFormSubmit(e: React.FormEvent) {
    e.preventDefault();
    setOrderData({ name: form.name, email: form.email });
    setStep("payment");
  }

  function handlePaymentSuccess(transactionId: string) {
    console.log("Remita transaction ID:", transactionId);
    clearCart();
    setStep("done");
    toast.success("Payment confirmed! 🎉", {
      style: { background: "var(--forest-green)", color: "white", borderRadius: "12px" },
    });
  }

  function handlePaymentError(error: string) {
    toast.error(error || "Payment failed. Please try again.");
  }

  const fieldClass = "input-field";
  const labelClass = "block text-xs font-bold mb-1.5 uppercase tracking-wide" ;

  if (step === "done") {
    return (
      <>
        <Navbar />
        <main className="pt-20 min-h-screen flex items-center justify-center shoe-doodle-bg"
          style={{ background: "var(--page-bg)" }}>
          <div className="text-center max-w-md px-4 animate-fade-up">
            <div className="w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6"
              style={{ background: "var(--forest-green)" }}>
              <CheckCircle size={44} className="text-white" />
            </div>
            <h1 className="font-black text-3xl mb-3" style={{ fontFamily: "var(--font-display)", color: "var(--text-primary)" }}>
              Order Confirmed! 🎉
            </h1>
            <p style={{ color: "var(--text-secondary)" }} className="mb-8">
              Thanks {orderData?.name?.split(" ")[0]}! We've received your payment and will process your order shortly.
            </p>
            <div className="flex flex-col gap-3">
              <a href="/account/orders" className="btn-green px-8 py-4 text-base">
                View My Orders
              </a>
              <a href="/shop" className="px-8 py-4 text-sm font-bold rounded-full border-2 transition-all"
                style={{ borderColor: "var(--border-color)", color: "var(--text-secondary)", fontFamily: "var(--font-display)" }}>
                Continue Shopping
              </a>
            </div>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main className="pt-20 min-h-screen shoe-doodle-bg" style={{ background: "var(--page-bg)" }}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
          <h1 className="font-black text-3xl mb-2" style={{ fontFamily: "var(--font-display)", color: "var(--text-primary)" }}>
            Checkout
          </h1>

          {/* Steps indicator */}
          <div className="flex items-center gap-3 mb-8">
            {["Delivery Info", "Payment"].map((s, i) => {
              const stepKey = i === 0 ? "form" : "payment";
              const active = step === stepKey;
              const done = (i === 0 && step === "payment") || step === "done";
              return (
                <div key={s} className="flex items-center gap-2">
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-black text-white`}
                    style={{ background: done || active ? "var(--forest-green)" : "var(--border-color)", fontFamily: "var(--font-mono)" }}>
                    {done ? "✓" : i + 1}
                  </div>
                  <span className="text-sm font-semibold" style={{
                    color: active ? "var(--text-primary)" : "var(--text-secondary)",
                    fontFamily: "var(--font-display)"
                  }}>{s}</span>
                  {i < 1 && <div className="w-8 h-0.5 ml-1" style={{ background: step === "payment" ? "var(--forest-green)" : "var(--border-color)" }} />}
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left — Form or Payment */}
            <div>
              {step === "form" && (
                <form onSubmit={handleFormSubmit} className="space-y-5">
                  {/* Contact */}
                  <div className="rounded-3xl p-6 shadow-sm" style={{ background: "var(--card-bg)" }}>
                    <div className="flex items-center gap-2 mb-5">
                      <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: "#EEF2FF" }}>
                        <User size={16} style={{ color: "#4338CA" }} />
                      </div>
                      <h2 className="font-bold" style={{ fontFamily: "var(--font-display)", color: "var(--text-primary)" }}>
                        Contact Info
                      </h2>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <label className={labelClass} style={{ color: "var(--text-secondary)" }}>Full Name</label>
                        <input type="text" required value={form.name} onChange={set("name")}
                          placeholder="Jane Smith" className={fieldClass} />
                      </div>
                      <div>
                        <label className={labelClass} style={{ color: "var(--text-secondary)" }}>Email Address</label>
                        <input type="email" required value={form.email} onChange={set("email")}
                          placeholder="you@example.com" className={fieldClass} />
                      </div>
                    </div>
                  </div>

                  {/* Shipping */}
                  <div className="rounded-3xl p-6 shadow-sm" style={{ background: "var(--card-bg)" }}>
                    <div className="flex items-center gap-2 mb-5">
                      <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: "#F0FDF4" }}>
                        <MapPin size={16} style={{ color: "#15803D" }} />
                      </div>
                      <h2 className="font-bold" style={{ fontFamily: "var(--font-display)", color: "var(--text-primary)" }}>
                        Delivery Address
                      </h2>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <label className={labelClass} style={{ color: "var(--text-secondary)" }}>Street Address</label>
                        <input type="text" required value={form.line1} onChange={set("line1")}
                          placeholder="12 Adeola Odeku Street" className={fieldClass} />
                      </div>
                      <div>
                        <label className={labelClass} style={{ color: "var(--text-secondary)" }}>Apartment / Flat (optional)</label>
                        <input type="text" value={form.line2} onChange={set("line2")}
                          placeholder="Flat 3B" className={fieldClass} />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className={labelClass} style={{ color: "var(--text-secondary)" }}>City / LGA</label>
                          <input type="text" required value={form.city} onChange={set("city")}
                            placeholder="Lagos" className={fieldClass} />
                        </div>
                        <div>
                          <label className={labelClass} style={{ color: "var(--text-secondary)" }}>State</label>
                          <select value={form.state} onChange={set("state")} className={fieldClass}>
                            <option value="">Select state</option>
                            {["Abia","Adamawa","Akwa Ibom","Anambra","Bauchi","Bayelsa","Benue","Borno","Cross River","Delta","Ebonyi","Edo","Ekiti","Enugu","Gombe","Imo","Jigawa","Kaduna","Kano","Katsina","Kebbi","Kogi","Kwara","Lagos","Nasarawa","Niger","Ogun","Ondo","Osun","Oyo","Plateau","Rivers","Sokoto","Taraba","Yobe","Zamfara","FCT"].map((s) => (
                              <option key={s} value={s}>{s}</option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>

                  <button type="submit" className="btn-orange w-full py-4 text-base gap-2">
                    Continue to Payment →
                  </button>
                </form>
              )}

              {step === "payment" && (
                <div className="space-y-5">
                  <div className="rounded-3xl p-6 shadow-sm" style={{ background: "var(--card-bg)" }}>
                    <div className="flex items-center gap-2 mb-2">
                      <Package size={18} style={{ color: "var(--vibrant-orange)" }} />
                      <h2 className="font-bold" style={{ fontFamily: "var(--font-display)", color: "var(--text-primary)" }}>
                        Delivering to
                      </h2>
                    </div>
                    <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                      {form.name} · {form.line1}{form.line2 ? `, ${form.line2}` : ""}, {form.city}, {form.state}
                    </p>
                    <button onClick={() => setStep("form")}
                      className="text-xs font-bold mt-2 hover:underline"
                      style={{ color: "var(--vibrant-orange)", fontFamily: "var(--font-mono)" }}>
                      ← Edit address
                    </button>
                  </div>

                  {/* Remita payment */}
                  <div className="rounded-3xl p-6 shadow-sm" style={{ background: "var(--card-bg)" }}>
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-8 h-8 rounded-xl flex items-center justify-center"
                        style={{ background: "rgba(255,107,44,0.1)" }}>
                        <span className="text-sm font-black" style={{ color: "var(--vibrant-orange)", fontFamily: "var(--font-mono)" }}>₦</span>
                      </div>
                      <h2 className="font-bold" style={{ fontFamily: "var(--font-display)", color: "var(--text-primary)" }}>
                        Pay with Remita
                      </h2>
                    </div>

                    <div className="rounded-2xl p-4 mb-5 text-sm"
                      style={{ background: "rgba(12,81,63,0.06)", color: "var(--text-secondary)" }}>
                      <p className="font-semibold mb-1" style={{ color: "var(--text-primary)", fontFamily: "var(--font-display)" }}>
                        Remita Secure Payment
                      </p>
                      <p>Pay safely with your bank card, internet banking, or USSD. Powered by Remita — Nigeria's trusted payment platform.</p>
                    </div>

                    <div className="flex gap-3 mb-5">
                      {["💳 Card", "🏦 Bank Transfer", "📱 USSD"].map((m) => (
                        <div key={m} className="flex-1 text-center py-2 rounded-xl text-xs font-bold"
                          style={{ background: "var(--light-grey)", color: "var(--text-secondary)", fontFamily: "var(--font-mono)" }}>
                          {m}
                        </div>
                      ))}
                    </div>

                    <RemitaPayButton
                      amount={grandTotal}
                      email={form.email}
                      name={form.name}
                      onSuccess={handlePaymentSuccess}
                      onError={handlePaymentError}
                    />

                    <div className="flex items-center justify-center gap-1.5 mt-4 text-xs" style={{ color: "var(--text-secondary)" }}>
                      <Lock size={11} />
                      <span style={{ fontFamily: "var(--font-mono)" }}>256-bit SSL · Secured by Remita</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Right — Order summary */}
            <div>
              <div className="rounded-3xl shadow-sm p-6 sticky top-24" style={{ background: "var(--card-bg)" }}>
                <h2 className="font-black text-xl mb-5" style={{ fontFamily: "var(--font-display)", color: "var(--text-primary)" }}>
                  Order Summary
                </h2>

                <div className="space-y-3 mb-5">
                  {items.map((item) => (
                    <div key={item.productId} className="flex items-center gap-3">
                      <div className="relative w-14 h-14 rounded-2xl overflow-hidden shrink-0"
                        style={{ background: "var(--light-grey)" }}>
                        <Image src={item.image} alt={item.name} fill className="object-cover" />
                        <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center text-white font-black text-xs"
                          style={{ background: "var(--vibrant-orange)", fontFamily: "var(--font-mono)" }}>
                          {item.quantity}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold truncate" style={{ fontFamily: "var(--font-display)", color: "var(--text-primary)" }}>
                          {item.name}
                        </p>
                      </div>
                      <span className="text-sm font-black shrink-0" style={{ fontFamily: "var(--font-mono)", color: "var(--text-primary)" }}>
                        {formatPrice(item.retailPrice * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="border-t-2 border-dashed pt-4 space-y-2 text-sm"
                  style={{ borderColor: "var(--border-color)" }}>
                  <div className="flex justify-between" style={{ color: "var(--text-secondary)" }}>
                    <span>Subtotal</span>
                    <span className="font-semibold" style={{ color: "var(--text-primary)", fontFamily: "var(--font-mono)" }}>
                      {formatPrice(total)}
                    </span>
                  </div>
                  <div className="flex justify-between" style={{ color: "var(--text-secondary)" }}>
                    <span>Delivery</span>
                    <span className={`font-semibold ${shipping === 0 ? "text-green-600" : ""}`}
                      style={{ fontFamily: "var(--font-mono)" }}>
                      {shipping === 0 ? "FREE 🎉" : formatPrice(shipping)}
                    </span>
                  </div>
                  {shipping > 0 && (
                    <p className="text-xs rounded-xl p-2" style={{ background: "rgba(255,107,44,0.08)", color: "var(--vibrant-orange)", fontFamily: "var(--font-mono)" }}>
                      Add {formatPrice(FREE_SHIPPING_THRESHOLD - total)} more for free delivery
                    </p>
                  )}
                  <div className="border-t pt-3 flex justify-between font-black text-lg"
                    style={{ borderColor: "var(--border-color)" }}>
                    <span style={{ fontFamily: "var(--font-display)", color: "var(--text-primary)" }}>Total</span>
                    <span style={{ fontFamily: "var(--font-mono)", color: "var(--forest-green)" }}>
                      {formatPrice(grandTotal)}
                    </span>
                  </div>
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
