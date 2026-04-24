"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingBag, Star } from "lucide-react";
import { formatPrice, parseImages, cn } from "@/lib/utils";
import { useCartStore } from "@/store/cart";
import type { Product } from "@/types";
import toast from "react-hot-toast";

interface ProductCardProps {
  product: Product;
  className?: string;
}

export default function ProductCard({ product, className }: ProductCardProps) {
  const addItem = useCartStore((s) => s.addItem);
  const images = parseImages(product.images);
  const primaryImage = images[0] ?? "https://placehold.co/400x400";

  function handleAddToCart(e: React.MouseEvent) {
    e.preventDefault();
    addItem({
      productId: product.id,
      name: product.name,
      image: primaryImage,
      retailPrice: product.retailPrice,
      supplierPrice: product.supplierPrice,
      quantity: 1,
      slug: product.slug,
    });
    toast.success(`${product.name} added to cart`);
  }

  return (
    <Link
      href={`/shop/${product.slug}`}
      className={cn(
        "group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md border border-stone-100 transition-all duration-300 flex flex-col",
        className
      )}
    >
      {/* Image */}
      <div className="relative aspect-square overflow-hidden bg-stone-100">
        <Image
          src={primaryImage}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent" />
        {/* Category badge */}
        <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-xs font-medium text-stone-600 px-2.5 py-1 rounded-full">
          {product.category}
        </span>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-semibold text-stone-900 text-sm leading-snug line-clamp-2 group-hover:text-brand-600 transition-colors">
            {product.name}
          </h3>
        </div>

        {/* Stars (decorative) */}
        <div className="flex gap-0.5 mb-3">
          {[1, 2, 3, 4, 5].map((s) => (
            <Star
              key={s}
              size={12}
              className={s <= 4 ? "fill-amber-400 text-amber-400" : "text-stone-200 fill-stone-200"}
            />
          ))}
          <span className="text-xs text-stone-400 ml-1">(124)</span>
        </div>

        <div className="mt-auto flex items-center justify-between">
          <span className="text-lg font-bold text-stone-900 font-display">
            {formatPrice(product.retailPrice)}
          </span>
          <button
            onClick={handleAddToCart}
            className="flex items-center gap-1.5 bg-brand-600 hover:bg-brand-700 text-white text-xs font-semibold px-3 py-2 rounded-xl transition-colors"
          >
            <ShoppingBag size={13} />
            Add
          </button>
        </div>
      </div>
    </Link>
  );
}
