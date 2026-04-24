"use client";

import { useState } from "react";
import Image from "next/image";
import { ShoppingBag, Truck, Shield, RefreshCw, Star, Minus, Plus, ChevronDown } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import { useCartStore } from "@/store/cart";
import type { Product } from "@/types";
import toast from "react-hot-toast";

interface ProductDetailClientProps {
  product: Product;
  images: string[];
}

export default function ProductDetailClient({ product, images }: ProductDetailClientProps) {
  const [qty, setQty] = useState(1);
  const [activeImg, setActiveImg] = useState(0);
  const [descOpen, setDescOpen] = useState(false);
  const addItem = useCartStore((s) => s.addItem);

  function handleAdd() {
    addItem({
      productId: product.id,
      name: product.name,
      image: images[0],
      retailPrice: product.retailPrice,
      supplierPrice: product.supplierPrice,
      quantity: qty,
      slug: product.slug,
    });
    toast.success(`${qty}× ${product.name} added! 🛍️`, {
      style: { background: "var(--forest-green)", color: "white", borderRadius: "12px" }
    });
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
      {/* Images */}
      <div className="space-y-3">
        <div className="relative rounded-3xl overflow-hidden img-zoom bg-gray-100"
          style={{ aspectRatio: "1/1" }}>
          <Image src={images[activeImg] ?? images[0]} alt={product.name} fill className="object-cover" priority />
          <span className="absolute top-4 left-4 text-xs font-bold px-3 py-1.5 rounded-full glass"
            style={{ fontFamily: "var(--font-display)", color: "var(--forest-green)" }}>
            {product.category}
          </span>
        </div>
        {images.length > 1 && (
          <div className="flex gap-3">
            {images.map((img, i) => (
              <button key={i} onClick={() => setActiveImg(i)}
                className="relative w-20 h-20 rounded-2xl overflow-hidden border-2 transition-all shrink-0"
                style={{ borderColor: i === activeImg ? "var(--forest-green)" : "transparent" }}>
                <Image src={img} alt={`View ${i + 1}`} fill className="object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Info */}
      <div className="flex flex-col">
        <h1 className="font-black text-3xl sm:text-4xl text-gray-900 mb-3 leading-tight"
          style={{ fontFamily: "var(--font-display)" }}>
          {product.name}
        </h1>

        {/* Stars */}
        <div className="flex items-center gap-2 mb-4">
          <div className="flex gap-0.5">
            {[1,2,3,4,5].map((s) => (
              <Star key={s} size={16} className={s <= 4 ? "fill-amber-400 text-amber-400" : "fill-gray-200 text-gray-200"} />
            ))}
          </div>
          <span className="text-sm text-gray-500">4.0 (124 reviews)</span>
        </div>

        {/* Price */}
        <div className="text-5xl font-black mb-6"
          style={{ fontFamily: "var(--font-display)", color: "var(--forest-green)" }}>
          {formatPrice(product.retailPrice)}
        </div>

        {/* Description toggle */}
        <button onClick={() => setDescOpen(!descOpen)}
          className="flex items-center justify-between w-full p-4 rounded-2xl bg-gray-50 mb-5 text-left transition-colors hover:bg-gray-100">
          <span className="font-semibold text-sm text-gray-800" style={{ fontFamily: "var(--font-display)" }}>
            Product Description
          </span>
          <ChevronDown size={18} className={`text-gray-500 transition-transform ${descOpen ? "rotate-180" : ""}`} />
        </button>
        {descOpen && (
          <p className="text-gray-600 text-sm leading-relaxed mb-5 px-1 animate-fade-in">
            {product.description}
          </p>
        )}

        {/* Quantity */}
        <div className="flex items-center gap-4 mb-6">
          <span className="text-sm font-bold text-gray-700" style={{ fontFamily: "var(--font-display)" }}>
            Quantity
          </span>
          <div className="flex items-center rounded-full border-2 border-gray-200 overflow-hidden">
            <button onClick={() => setQty(Math.max(1, qty - 1))}
              className="w-11 h-11 flex items-center justify-center hover:bg-gray-50 transition-colors text-gray-600">
              <Minus size={16} />
            </button>
            <span className="w-12 text-center font-black text-base"
              style={{ fontFamily: "var(--font-display)" }}>
              {qty}
            </span>
            <button onClick={() => setQty(qty + 1)}
              className="w-11 h-11 flex items-center justify-center hover:bg-gray-50 transition-colors text-gray-600">
              <Plus size={16} />
            </button>
          </div>
        </div>

        {/* CTA */}
        <button onClick={handleAdd}
          className="btn-orange w-full flex items-center justify-center gap-3 py-5 text-lg mb-4">
          <ShoppingBag size={22} />
          Add to Cart — {formatPrice(product.retailPrice * qty)}
        </button>

        {/* In stock */}
        <div className="flex items-center gap-2 mb-6 justify-center">
          <div className="w-2 h-2 rounded-full bg-green-500" />
          <span className="text-xs text-gray-500">In Stock · Ships in 2–5 business days</span>
        </div>

        {/* Trust grid */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { icon: Truck, label: "Free Shipping", sub: "Over $50", color: "#EEF2FF", iconColor: "#4338CA" },
            { icon: Shield, label: "Secure", sub: "256-bit SSL", color: "#F0FDF4", iconColor: "#15803D" },
            { icon: RefreshCw, label: "Returns", sub: "30 days", color: "#FFF7ED", iconColor: "#C2410C" },
          ].map((b) => (
            <div key={b.label} className="flex flex-col items-center text-center p-3 rounded-2xl"
              style={{ background: b.color }}>
              <b.icon size={18} style={{ color: b.iconColor }} className="mb-1.5" />
              <p className="text-xs font-bold" style={{ color: b.iconColor, fontFamily: "var(--font-display)" }}>
                {b.label}
              </p>
              <p className="text-xs text-gray-500">{b.sub}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Sticky mobile bottom bar */}
      <div className="lg:hidden fixed bottom-16 left-0 right-0 z-30 p-4 glass border-t border-white/60">
        <div className="flex items-center gap-3 max-w-lg mx-auto">
          <div>
            <p className="text-xs text-gray-500">Total</p>
            <p className="text-xl font-black" style={{ fontFamily: "var(--font-display)", color: "var(--forest-green)" }}>
              {formatPrice(product.retailPrice * qty)}
            </p>
          </div>
          <button onClick={handleAdd}
            className="btn-orange flex-1 flex items-center justify-center gap-2 py-4 text-sm">
            <ShoppingBag size={18} /> Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
