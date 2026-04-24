"use client";

import Link from "next/link";
import Image from "next/image";
import { useCartStore } from "@/store/cart";
import { formatPrice } from "@/lib/utils";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight, Tag } from "lucide-react";

export default function CartPage() {
  const { items, updateQuantity, removeItem, totalRetail, clearCart } = useCartStore();
  const total = totalRetail();
  const shipping = total >= 5000 ? 0 : 599;
  const grandTotal = total + shipping;

  if (items.length === 0) {
    return (
      <>
        <Navbar />
        <main className="pt-24 min-h-screen flex items-center justify-center" style={{ background: "var(--soft-cream)" }}>
          <div className="text-center px-4">
            <div className="text-7xl mb-4 animate-float inline-block">🛒</div>
            <h2 className="text-2xl font-black text-gray-900 mb-2" style={{ fontFamily: "var(--font-display)" }}>
              Your cart is empty
            </h2>
            <p className="text-gray-500 mb-8">Looks like you haven't added anything yet!</p>
            <Link href="/shop" className="btn-orange inline-flex items-center gap-2 px-8 py-4 text-base">
              Start Shopping <ArrowRight size={18} />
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
      <main className="pt-20 min-h-screen" style={{ background: "var(--soft-cream)" }}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-3xl font-black text-gray-900" style={{ fontFamily: "var(--font-display)" }}>
              My Cart
              <span className="text-lg font-semibold text-gray-400 ml-2"
                style={{ fontFamily: "var(--font-body)" }}>
                ({items.length} {items.length === 1 ? "item" : "items"})
              </span>
            </h1>
            <button onClick={clearCart}
              className="text-sm text-gray-400 hover:text-red-500 transition-colors font-medium">
              Clear all
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Items */}
            <div className="lg:col-span-2 space-y-3">
              {items.map((item, i) => (
                <div key={item.productId}
                  className="flex gap-4 bg-white rounded-2xl p-4 shadow-sm card-lift animate-fade-up opacity-0-init"
                  style={{ animationDelay: `${i * 60}ms`, animationFillMode: "forwards" }}>
                  <Link href={`/shop/${item.slug}`}
                    className="relative w-20 h-20 rounded-xl overflow-hidden bg-gray-100 shrink-0 img-zoom">
                    <Image src={item.image} alt={item.name} fill className="object-cover" />
                  </Link>

                  <div className="flex-1 min-w-0">
                    <Link href={`/shop/${item.slug}`}
                      className="font-bold text-sm leading-snug text-gray-900 hover:text-green-forest transition-colors line-clamp-2"
                      style={{ fontFamily: "var(--font-display)" }}>
                      {item.name}
                    </Link>
                    <p className="text-base font-black mt-1" style={{ color: "var(--forest-green)", fontFamily: "var(--font-display)" }}>
                      {formatPrice(item.retailPrice)}
                    </p>

                    <div className="flex items-center justify-between mt-3">
                      {/* Quantity stepper */}
                      <div className="flex items-center rounded-full border-2 border-gray-200 overflow-hidden">
                        <button onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                          className="w-8 h-8 flex items-center justify-center hover:bg-gray-50 transition-colors text-gray-600">
                          <Minus size={13} />
                        </button>
                        <span className="w-8 text-center text-sm font-black"
                          style={{ fontFamily: "var(--font-display)" }}>
                          {item.quantity}
                        </span>
                        <button onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                          className="w-8 h-8 flex items-center justify-center hover:bg-gray-50 transition-colors text-gray-600">
                          <Plus size={13} />
                        </button>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="font-black text-gray-800 text-sm"
                          style={{ fontFamily: "var(--font-display)" }}>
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
                className="flex items-center justify-center gap-2 w-full py-3 rounded-2xl border-2 border-dashed border-gray-200 text-sm font-semibold text-gray-400 hover:border-green-forest hover:text-green-forest transition-all"
                style={{ fontFamily: "var(--font-display)" }}>
                + Add more items
              </Link>
            </div>

            {/* Summary */}
            <div>
              <div className="bg-white rounded-3xl shadow-sm p-6 sticky top-24">
                <h2 className="font-black text-xl text-gray-900 mb-5" style={{ fontFamily: "var(--font-display)" }}>
                  Order Summary
                </h2>

                {/* Promo code */}
                <div className="flex gap-2 mb-5">
                  <div className="relative flex-1">
                    <Tag size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input placeholder="Promo code" className="w-full pl-9 pr-3 py-2.5 rounded-xl border-2 border-gray-200 text-sm outline-none focus:border-green-forest transition-colors"
                      style={{ fontFamily: "var(--font-body)" }} />
                  </div>
                  <button className="btn-green px-4 py-2.5 text-sm">Apply</button>
                </div>

                <div className="space-y-3 text-sm mb-5">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span className="font-semibold text-gray-900">{formatPrice(total)}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Shipping</span>
                    <span className={`font-semibold ${shipping === 0 ? "text-green-600" : "text-gray-900"}`}>
                      {shipping === 0 ? "🎉 Free!" : formatPrice(shipping)}
                    </span>
                  </div>
                  {shipping > 0 && (
                    <p className="text-xs text-gray-400 bg-amber-50 p-2 rounded-xl">
                      Add {formatPrice(5000 - total)} more for free shipping
                    </p>
                  )}
                  <div className="border-t-2 border-dashed border-gray-100 pt-3 flex justify-between font-black text-lg text-gray-900">
                    <span style={{ fontFamily: "var(--font-display)" }}>Total</span>
                    <span style={{ fontFamily: "var(--font-display)", color: "var(--forest-green)" }}>
                      {formatPrice(grandTotal)}
                    </span>
                  </div>
                </div>

                <Link href="/checkout"
                  className="btn-orange w-full flex items-center justify-center gap-2 py-4 text-base">
                  Checkout <ArrowRight size={18} />
                </Link>

                <div className="flex items-center justify-center gap-2 mt-4 text-xs text-gray-400">
                  <span>🔒</span>
                  <span>Secure checkout powered by Stripe</span>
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
