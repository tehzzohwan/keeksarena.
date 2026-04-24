"use client";

import { useState } from "react";
import Image from "next/image";
import { ShoppingBag, Truck, Shield, RefreshCw, Star, Minus, Plus } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import { useCartStore } from "@/store/cart";
import type { Product } from "@/types";
import toast from "react-hot-toast";

interface ProductDetailClientProps {
  product: Product;
  images: string[];
}

export default function ProductDetailClient({
  product,
  images,
}: ProductDetailClientProps) {
  const [qty, setQty] = useState(1);
  const [activeImg, setActiveImg] = useState(0);
  const addItem = useCartStore((s) => s.addItem);

  function handleAddToCart() {
    addItem({
      productId: product.id,
      name: product.name,
      image: images[0],
      retailPrice: product.retailPrice,
      supplierPrice: product.supplierPrice,
      quantity: qty,
      slug: product.slug,
    });
    toast.success(`${qty}× ${product.name} added to cart`);
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
      {/* Images */}
      <div className="space-y-4">
        <div className="relative aspect-square rounded-2xl overflow-hidden bg-stone-100">
          <Image
            src={images[activeImg] ?? images[0]}
            alt={product.name}
            fill
            className="object-cover"
            priority
          />
        </div>
        {images.length > 1 && (
          <div className="flex gap-3">
            {images.map((img, i) => (
              <button
                key={i}
                onClick={() => setActiveImg(i)}
                className={`relative w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${
                  i === activeImg
                    ? "border-brand-600 shadow-md"
                    : "border-stone-200 hover:border-stone-300"
                }`}
              >
                <Image
                  src={img}
                  alt={`View ${i + 1}`}
                  fill
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Info */}
      <div>
        <span className="inline-block bg-brand-50 text-brand-700 text-xs font-semibold px-3 py-1 rounded-full mb-4">
          {product.category}
        </span>

        <h1 className="font-display text-3xl font-bold text-stone-900 mb-3">
          {product.name}
        </h1>

        {/* Stars */}
        <div className="flex items-center gap-2 mb-4">
          <div className="flex gap-0.5">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star
                key={s}
                size={16}
                className={
                  s <= 4
                    ? "fill-amber-400 text-amber-400"
                    : "fill-stone-200 text-stone-200"
                }
              />
            ))}
          </div>
          <span className="text-sm text-stone-500">4.0 (124 reviews)</span>
        </div>

        <div className="text-4xl font-bold font-display text-stone-900 mb-6">
          {formatPrice(product.retailPrice)}
        </div>

        <p className="text-stone-600 leading-relaxed mb-8">{product.description}</p>

        {/* Quantity */}
        <div className="flex items-center gap-4 mb-6">
          <span className="text-sm font-semibold text-stone-700">Quantity</span>
          <div className="flex items-center border border-stone-200 rounded-xl overflow-hidden">
            <button
              onClick={() => setQty(Math.max(1, qty - 1))}
              className="w-10 h-10 flex items-center justify-center hover:bg-stone-50 transition-colors"
            >
              <Minus size={16} />
            </button>
            <span className="w-12 text-center font-semibold text-sm">{qty}</span>
            <button
              onClick={() => setQty(qty + 1)}
              className="w-10 h-10 flex items-center justify-center hover:bg-stone-50 transition-colors"
            >
              <Plus size={16} />
            </button>
          </div>
        </div>

        {/* CTA */}
        <button
          onClick={handleAddToCart}
          className="w-full flex items-center justify-center gap-3 bg-brand-600 hover:bg-brand-700 active:scale-[0.98] text-white font-bold text-lg py-4 rounded-2xl transition-all mb-4"
        >
          <ShoppingBag size={22} />
          Add to Cart — {formatPrice(product.retailPrice * qty)}
        </button>

        {/* Trust */}
        <div className="grid grid-cols-3 gap-3 mt-6">
          {[
            { icon: Truck, label: "Free Shipping", sub: "Orders over $50" },
            { icon: Shield, label: "Secure", sub: "256-bit SSL" },
            { icon: RefreshCw, label: "Easy Returns", sub: "30 days" },
          ].map((b) => (
            <div
              key={b.label}
              className="flex flex-col items-center text-center p-3 bg-stone-50 rounded-xl"
            >
              <b.icon size={18} className="text-brand-600 mb-1.5" />
              <p className="text-xs font-semibold text-stone-800">{b.label}</p>
              <p className="text-xs text-stone-500">{b.sub}</p>
            </div>
          ))}
        </div>

        {/* Supplier (public-safe) */}
        <div className="mt-6 p-4 bg-stone-50 rounded-xl border border-stone-100">
          <p className="text-xs text-stone-500">
            <span className="font-medium text-stone-700">In Stock</span> — Ships
            within 2–5 business days. Drop-shipped directly to you.
          </p>
        </div>
      </div>
    </div>
  );
}
