"use client";

import Link from "next/link";
import Image from "next/image";
import { useCartStore } from "@/store/cart";
import { formatPrice, FREE_SHIPPING_THRESHOLD, SHIPPING_FEE } from "@/lib/utils";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";

export default function CartPage() {
  const { items, updateQuantity, removeItem, totalRetail, clearCart } = useCartStore();
  const total = totalRetail();
  const shipping = total >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  const grandTotal = total + shipping;
  const progress = Math.min((total / FREE_SHIPPING_THRESHOLD) * 100, 100);

  if (items.length === 0) {
    return (
      <>
        <Navbar />
        <main className="pt-24 min-h-screen flex items-center justify-center shoe-doodle-bg"
          style={{ background: "var(--page-bg)" }}>
          <div className="text-center px-4">
            <div className="text-7xl mb-4 animate-float inline-block">👟</div>
            <h2 className="text-2xl font-black mb-2" style={{ fontFamily: "var(--font-display)", color: "var(--text-primary)" }}>
              Your cart is empty
            </h2>
            <p className="mb-8" style={{ color: "var(--text-secondary)" }}>
              No kicks in here yet. Let's fix that!
            </p>
            <Link href="/shop" className="btn-orange inline-flex items-center gap-2 px-8 py-4 text-base">
              Browse Shoes <ArrowRight size={18} />
            </Link>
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
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-3xl font-black" style={{ fontFamily: "var(--font-display)", color: "var(--text-primary)" }}>
              My Cart
              <span className="text-lg font-semibold ml-2" style={{ color: "var(--text-secondary)", fontFamily: "var(--font-mono)" }}>
                ({items.length})
              </span>
            </h1>
            <button onClick={clearCart} className="text-sm font-medium hover:text-red-500 transition-colors"
              style={{ color: "var(--text-secondary)" }}>
              Clear all
            </button>
          </div>

          {/* Free shipping progress bar */}
          {shipping > 0 && (
            <div className="rounded-2xl p-4 mb-5" style={{ background: "var(--card-bg)" }}>
              <div className="flex justify-between text-xs font-bold mb-2"
                style={{ fontFamily: "var(--font-mono)", color: "var(--text-secondary)" }}>
                <span>🚚 Free delivery at {formatPrice(FREE_SHIPPING_THRESHOLD)}</span>
                <span style={{ color: "var(--vibrant-orange)" }}>
                  {formatPrice(FREE_SHIPPING_THRESHOLD - total)} to go
                </span>
              </div>
              <div className="h-2 rounded-full overflow-hidden" style={{ background: "var(--light-grey)" }}>
                <div className="h-full rounded-full transition-all duration-500"
                  style={{ width: `${progress}%`, background: "linear-gradient(90deg, var(--forest-green), var(--vibrant-orange))" }} />
              </div>
            </div>
          )}
          {shipping === 0 && (
            <div className="rounded-2xl p-4 mb-5 text-sm font-bold"
              style={{ background: "rgba(12,81,63,0.08)", color: "var(--forest-green)", fontFamily: "var(--font-mono)" }}>
              🎉 You've unlocked FREE delivery!
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Items */}
            <div className="lg:col-span-2 space-y-3">
              {items.map((item, i) => (
                <div key={item.productId}
                  className="flex gap-4 rounded-2xl p-4 card-lift animate-fade-up opacity-0-init"
                  style={{ animationDelay: `${i * 60}ms`, animationFillMode: "forwards" }}>
                  <Link href={`/shop/${item.slug}`}
                    className="relative w-20 h-20 rounded-xl overflow-hidden shrink-0 img-zoom"
                    style={{ background: "var(--light-grey)" }}>
                    <Image src={item.image} alt={item.name} fill className="object-cover" />
                  </Link>
                  <div className="flex-1 min-w-0">
                    <Link href={`/shop/${item.slug}`}
                      className="font-bold text-sm leading-snug hover:text-orange-500 transition-colors line-clamp-2"
                      style={{ fontFamily: "var(--font-display)", color: "var(--text-primary)" }}>
                      {item.name}
                    </Link>
                    <p className="text-base font-black mt-1"
                      style={{ color: "var(--forest-green)", fontFamily: "var(--font-mono)" }}>
                      {formatPrice(item.retailPrice)}
                    </p>
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center rounded-full border-2 overflow-hidden"
                        style={{ borderColor: "var(--border-color)" }}>
                        <button onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                          className="w-8 h-8 flex items-center justify-center hover:bg-gray-50 transition-colors"
                          style={{ color: "var(--text-primary)" }}>
                          <Minus size={13} />
                        </button>
                        <span className="w-8 text-center text-sm font-black"
                          style={{ fontFamily: "var(--font-mono)", color: "var(--text-primary)" }}>
                          {item.quantity}
                        </span>
                        <button onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                          className="w-8 h-8 flex items-center justify-center hover:bg-gray-50 transition-colors"
                          style={{ color: "var(--text-primary)" }}>
                          <Plus size={13} />
                        </button>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="font-black text-sm" style={{ fontFamily: "var(--font-mono)", color: "var(--text-primary)" }}>
                          {formatPrice(item.retailPrice * item.quantity)}
                        </span>
                        <button onClick={() => removeItem(item.productId)}
                          className="w-8 h-8 rounded-full flex items-center justify-center text-gray-300 hover:text-red-500 hover:bg-red-50 transition-all">
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              <Link href="/shop"
                className="flex items-center justify-center gap-2 w-full py-3 rounded-2xl border-2 border-dashed text-sm font-semibold transition-all hover:border-green-600 hover:text-green-700"
                style={{ borderColor: "var(--border-color)", color: "var(--text-secondary)", fontFamily: "var(--font-display)" }}>
                + Add more shoes
              </Link>
            </div>

            {/* Summary */}
            <div>
              <div className="rounded-3xl shadow-sm p-6 sticky top-24" style={{ background: "var(--card-bg)" }}>
                <h2 className="font-black text-xl mb-5" style={{ fontFamily: "var(--font-display)", color: "var(--text-primary)" }}>
                  Summary
                </h2>
                <div className="space-y-3 text-sm mb-5">
                  <div className="flex justify-between" style={{ color: "var(--text-secondary)" }}>
                    <span>Subtotal</span>
                    <span className="font-semibold" style={{ fontFamily: "var(--font-mono)", color: "var(--text-primary)" }}>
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
                  <div className="border-t-2 border-dashed pt-3 flex justify-between font-black text-lg"
                    style={{ borderColor: "var(--border-color)" }}>
                    <span style={{ fontFamily: "var(--font-display)", color: "var(--text-primary)" }}>Total</span>
                    <span style={{ fontFamily: "var(--font-mono)", color: "var(--forest-green)" }}>
                      {formatPrice(grandTotal)}
                    </span>
                  </div>
                </div>
                <Link href="/checkout"
                  className="btn-orange w-full flex items-center justify-center gap-2 py-4 text-base">
                  Checkout <ArrowRight size={18} />
                </Link>
                <div className="flex items-center justify-center gap-2 mt-3 text-xs"
                  style={{ color: "var(--text-secondary)", fontFamily: "var(--font-mono)" }}>
                  🔒 Secured by Remita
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
