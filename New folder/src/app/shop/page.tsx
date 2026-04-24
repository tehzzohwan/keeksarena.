import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ProductCard from "@/components/shop/ProductCard";
import { getProducts, getCategories } from "@/lib/actions/products";
import { Search, SlidersHorizontal } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import SortSelect from "@/components/shop/SortSelect";

interface ShopPageProps {
  searchParams: Promise<{ category?: string; search?: string; sort?: string }>;
}

export const metadata = {
  title: "Shop — All Products",
  description: "Browse our full collection of premium products.",
};

export default async function ShopPage({ searchParams }: ShopPageProps) {
  const params = await searchParams;
  const { category, search, sort } = params;

  const [allProducts, categories] = await Promise.all([
    getProducts({ category, search }),
    getCategories(),
  ]);

  // Sort
  let products = [...allProducts];
  if (sort === "price-asc") products.sort((a, b) => a.retailPrice - b.retailPrice);
  if (sort === "price-desc") products.sort((a, b) => b.retailPrice - a.retailPrice);
  if (sort === "name") products.sort((a, b) => a.name.localeCompare(b.name));

  return (
    <>
      <Navbar />
      <main className="pt-24 min-h-screen">
        {/* Header */}
        <div className="bg-white border-b border-stone-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
            <h1 className="font-display text-3xl font-bold text-stone-900 mb-6">
              {category ? category : "All Products"}
              <span className="text-stone-400 text-lg font-sans font-normal ml-3">
                ({products.length})
              </span>
            </h1>

            {/* Filters row */}
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
              {/* Search */}
              <form className="relative flex-1 max-w-md">
                <Search
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400"
                />
                <input
                  name="search"
                  defaultValue={search}
                  placeholder="Search products…"
                  className="w-full pl-9 pr-4 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                />
                {category && (
                  <input type="hidden" name="category" value={category} />
                )}
              </form>

              {/* Sort */}
              <div className="flex items-center gap-2">
                <SlidersHorizontal size={16} className="text-stone-400" />
                <SortSelect defaultValue={sort} />
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 flex gap-8">
          {/* Sidebar categories */}
          <aside className="hidden lg:block w-52 shrink-0">
            <h3 className="font-semibold text-stone-900 mb-4 text-sm uppercase tracking-wider">
              Categories
            </h3>
            <ul className="space-y-1">
              <li>
                <Link
                  href="/shop"
                  className={cn(
                    "block px-3 py-2 rounded-lg text-sm transition-colors",
                    !category
                      ? "bg-brand-600 text-white font-medium"
                      : "text-stone-600 hover:bg-stone-100"
                  )}
                >
                  All Products
                </Link>
              </li>
              {categories.map((cat) => (
                <li key={cat}>
                  <Link
                    href={`/shop?category=${encodeURIComponent(cat)}`}
                    className={cn(
                      "block px-3 py-2 rounded-lg text-sm transition-colors",
                      category === cat
                        ? "bg-brand-600 text-white font-medium"
                        : "text-stone-600 hover:bg-stone-100"
                    )}
                  >
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </aside>

          {/* Product grid */}
          <div className="flex-1">
            {products.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-stone-400 text-lg">
                  No products found.{" "}
                  <Link href="/shop" className="text-brand-600 underline">
                    Clear filters
                  </Link>
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
