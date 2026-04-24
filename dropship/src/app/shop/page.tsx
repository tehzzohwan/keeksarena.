import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ProductCard from "@/components/shop/ProductCard";
import SortSelect from "@/components/shop/SortSelect";
import { getProducts, getCategories } from "@/lib/actions/products";
import { Search } from "lucide-react";
import Link from "next/link";

interface ShopPageProps {
  searchParams: Promise<{ category?: string; search?: string; sort?: string }>;
}

export const metadata = { title: "Shop Shoes — keeksarena" };

export default async function ShopPage({ searchParams }: ShopPageProps) {
  const params = await searchParams;
  const { category, search, sort } = params;

  const [allProducts, categories] = await Promise.all([
    getProducts({ category, search }),
    getCategories(),
  ]);

  let products = [...allProducts];
  if (sort === "price-asc") products.sort((a, b) => a.retailPrice - b.retailPrice);
  if (sort === "price-desc") products.sort((a, b) => b.retailPrice - a.retailPrice);
  if (sort === "name") products.sort((a, b) => a.name.localeCompare(b.name));

  const catEmojis: Record<string, string> = {
    "Sneakers": "👟", "Running": "🏃",
    "Boots": "🥾", "Formal": "👞",
    "Loafers": "🥿", "Casual": "👟",
    "Heels": "👠", "Sandals": "🩴",
    "Kids": "👶", "Other": "👟",
  };

  return (
    <>
      <Navbar />
      <main className="pt-20 min-h-screen" style={{ background: "var(--soft-cream)" }}>
        {/* Header */}
        <div className="bg-white border-b border-gray-100 sticky top-16 z-30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
            {/* Search + Sort row */}
            <div className="flex gap-3 items-center mb-4">
              <form className="flex-1 relative max-w-md">
                <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input name="search" defaultValue={search}
                  placeholder="Search products…"
                  className="w-full pl-10 pr-4 py-2.5 rounded-full border-2 border-gray-200 text-sm outline-none focus:border-green-forest bg-white transition-colors"
                  style={{ fontFamily: "var(--font-body)" }} />
                {category && <input type="hidden" name="category" value={category} />}
              </form>
              <SortSelect defaultValue={sort} />
            </div>

            {/* Category pills */}
            <div className="flex gap-2 overflow-x-auto scrollbar-hide">
              <Link href="/shop"
                className={`cat-pill ${!category ? "active" : "inactive"}`}>
                All
              </Link>
              {categories.map((cat) => (
                <Link key={cat}
                  href={`/shop?category=${encodeURIComponent(cat)}`}
                  className={`cat-pill ${category === cat ? "active" : "inactive"}`}>
                  {catEmojis[cat] ?? "📦"} {cat}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          {/* Results count */}
          <p className="text-sm text-gray-500 mb-6" style={{ fontFamily: "var(--font-body)" }}>
            {products.length === 0
              ? "No products found"
              : `${products.length} product${products.length !== 1 ? "s" : ""}${category ? ` in ${category}` : ""}${search ? ` for "${search}"` : ""}`}
          </p>

          {products.length === 0 ? (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2"
                style={{ fontFamily: "var(--font-display)" }}>
                Nothing found
              </h3>
              <p className="text-gray-500 mb-6">Try adjusting your filters or search terms.</p>
              <Link href="/shop" className="btn-green px-6 py-3 text-sm">
                Clear Filters
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              {products.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
