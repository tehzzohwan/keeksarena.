"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingBag, Star, TrendingUp } from "lucide-react";
import { formatPrice, parseImages, cn } from "@/lib/utils";
import { useCartStore } from "@/store/cart";
import type { Product } from "@/types";
import toast from "react-hot-toast";

interface ProductCardProps {
  product: Product;
  className?: string;
  index?: number;
  showSalesBadge?: boolean;
}

export default function ProductCard({ product, className, index = 0, showSalesBadge }: ProductCardProps) {
  const addItem = useCartStore((s) => s.addItem);
  const images = parseImages(product.images);
  const img = images[0] ?? "https://placehold.co/400x400/f3f4f6/9ca3af?text=Shoe";

  function handleAdd(e: React.MouseEvent) {
    e.preventDefault();
    addItem({
      productId: product.id,
      name: product.name,
      image: img,
      retailPrice: product.retailPrice,
      supplierPrice: product.supplierPrice,
      quantity: 1,
      slug: product.slug,
    });
    toast.success(`Added to cart! 👟`, {
      style: { background: "var(--forest-green)", color: "white", borderRadius: "12px", fontFamily: "var(--font-display)" }
    });
  }

  const salesCount = product.salesCount ?? 0;

  return (
    <Link
      href={`/shop/${product.slug}`}
      className={cn(
        "group rounded-3xl overflow-hidden card-lift flex flex-col opacity-0-init animate-fade-up",
        className
      )}
      style={{
        animationDelay: `${index * 60}ms`,
        animationFillMode: "forwards",
        boxShadow: "0 2px 16px rgba(0,0,0,0.06)",
        background: "var(--card-bg)",
      }}
    >
      {/* Image */}
      <div className="relative img-zoom" style={{ aspectRatio: "1/1", background: "var(--light-grey)" }}>
        <Image src={img} alt={product.name} fill className="object-cover"
          sizes="(max-width:640px) 50vw,(max-width:1024px) 33vw,25vw" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />

        {/* Category badge */}
        <span className="absolute top-3 left-3 text-xs font-bold px-2.5 py-1 rounded-full glass"
          style={{ fontFamily: "var(--font-mono)", color: "var(--forest-green)", fontSize: "10px" }}>
          {product.subcategory ?? product.category}
        </span>

        {/* Sales badge */}
        {showSalesBadge && salesCount > 0 && (
          <span className="absolute top-3 right-3 flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full text-white"
            style={{ background: "var(--vibrant-orange)", fontFamily: "var(--font-mono)", fontSize: "10px" }}>
            <TrendingUp size={10} /> {salesCount} sold
          </span>
        )}

        {/* Add to cart slides up on hover */}
        <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <button onClick={handleAdd}
            className="btn-orange w-full py-2.5 text-xs flex items-center justify-center gap-1.5">
            <ShoppingBag size={14} /> Add to Cart
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-bold text-sm leading-snug mb-2 line-clamp-2 transition-colors group-hover:text-orange-500"
          style={{ fontFamily: "var(--font-display)", color: "var(--text-primary)" }}>
          {product.name}
        </h3>

        {/* Stars */}
        <div className="flex items-center gap-1 mb-3">
          {[1,2,3,4,5].map((s) => (
            <Star key={s} size={11} className={s <= 4 ? "fill-amber-400 text-amber-400" : "text-gray-200 fill-gray-200"} />
          ))}
          <span className="text-xs text-gray-400 ml-1" style={{ fontFamily: "var(--font-mono)" }}>(124)</span>
        </div>

        <div className="mt-auto flex items-center justify-between">
          <span className="text-lg font-black" style={{ fontFamily: "var(--font-mono)", color: "var(--forest-green)" }}>
            {formatPrice(product.retailPrice)}
          </span>
          <button onClick={handleAdd}
            className="w-9 h-9 rounded-full flex items-center justify-center text-white transition-all hover:scale-110 active:scale-95"
            style={{ background: "var(--vibrant-orange)" }}>
            <ShoppingBag size={15} />
          </button>
        </div>
      </div>
    </Link>
  );
}
