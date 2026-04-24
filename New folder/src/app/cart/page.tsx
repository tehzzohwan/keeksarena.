"use client";

import Link from "next/link";
import Image from "next/image";
import { useCartStore } from "@/store/cart";
import { formatPrice } from "@/lib/utils";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";

export default function CartPage() {
  const { items, updateQuantity, removeItem, totalRetail, clearCart } =
    useCartStore();
  const total = totalRetail();
  const shipping = total >= 5000 ? 0 : 599;

  if (items.length === 0) {
    return (
      <>
        <Navbar />
        <main className="pt-24 min-h-screen flex items-center justify-center">
          <div className="text-center">
            <div className="w-24 h-24 bg-stone-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <ShoppingBag size={40} className="text-stone-300" />
            </div>
            <h2 className="font-display text-2xl font-bold text-stone-900 mb-2">
              Your cart is empty
            </h2>
            <p className="text-stone-500 mb-8">
              Looks like you haven't added anything yet.
            </p>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 bg-brand-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-brand-700 transition-colors"
            >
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
      <main className="pt-24 min-h-screen">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
          <div className="flex items-center justify-between mb-8">
            <h1 className="font-display text-3xl font-bold text-stone-900">
              Your Cart
              <span className="text-stone-400 text-lg font-sans font-normal ml-3">
                ({items.length} {items.length === 1 ? "item" : "items"})
              </span>
            </h1>
            <button
              onClick={clearCart}
              className="text-sm text-stone-400 hover:text-red-500 transition-colors"
            >
              Clear all
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Items */}
            <div className="lg:col-span-2 space-y-4">
              {items.map((item) => (
                <div
                  key={item.productId}
                  className="flex gap-4 bg-white rounded-2xl p-4 border border-stone-100 shadow-sm"
                >
                  <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-stone-100 shrink-0">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <Link
                      href={`/shop/${item.slug}`}
                      className="font-semibold text-stone-900 text-sm leading-snug hover:text-brand-600 transition-colors line-clamp-2"
                    >
                      {item.name}
                    </Link>
                    <p className="text-brand-600 font-bold mt-1">
                      {formatPrice(item.retailPrice)}
                    </p>

                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center border border-stone-200 rounded-lg overflow-hidden">
                        <button
                          onClick={() =>
                            updateQuantity(item.productId, item.quantity - 1)
                          }
                          className="w-8 h-8 flex items-center justify-center hover:bg-stone-50 transition-colors"
                        >
                          <Minus size={13} />
                        </button>
                        <span className="w-8 text-center text-sm font-semibold">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(item.productId, item.quantity + 1)
                          }
                          className="w-8 h-8 flex items-center justify-center hover:bg-stone-50 transition-colors"
                        >
                          <Plus size={13} />
                        </button>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="text-sm font-bold text-stone-700">
                          {formatPrice(item.retailPrice * item.quantity)}
                        </span>
                        <button
                          onClick={() => removeItem(item.productId)}
                          className="text-stone-300 hover:text-red-500 transition-colors"
                          aria-label="Remove"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div>
              <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-6 sticky top-24">
                <h2 className="font-display text-xl font-bold text-stone-900 mb-6">
                  Order Summary
                </h2>

                <div className="space-y-3 text-sm">
                  <div className="flex justify-between text-stone-600">
                    <span>Subtotal</span>
                    <span>{formatPrice(total)}</span>
                  </div>
                  <div className="flex justify-between text-stone-600">
                    <span>Shipping</span>
                    <span className={shipping === 0 ? "text-green-600 font-medium" : ""}>
                      {shipping === 0 ? "Free" : formatPrice(shipping)}
                    </span>
                  </div>
                  {shipping > 0 && (
                    <p className="text-xs text-stone-400">
                      Add {formatPrice(5000 - total)} more for free shipping
                    </p>
                  )}
                  <div className="border-t border-stone-100 pt-3 flex justify-between font-bold text-stone-900 text-base">
                    <span>Total</span>
                    <span>{formatPrice(total + shipping)}</span>
                  </div>
                </div>

                <Link
                  href="/checkout"
                  className="mt-6 w-full flex items-center justify-center gap-2 bg-brand-600 hover:bg-brand-700 text-white font-bold py-4 rounded-2xl transition-colors"
                >
                  Checkout <ArrowRight size={18} />
                </Link>

                <Link
                  href="/shop"
                  className="mt-3 w-full flex items-center justify-center text-sm text-stone-500 hover:text-stone-700 transition-colors py-2"
                >
                  ← Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
