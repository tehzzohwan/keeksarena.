import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ProductCard from "@/components/shop/ProductCard";
import SortSelect from "@/components/shop/SortSelect";
import { getProducts, getCategories, getSubcategories } from "@/lib/actions/products";
import { Search } from "lucide-react";
import Link from "next/link";

interface ShopPageProps {
  searchParams: Promise<{ category?: string; subcategory?: string; search?: string; sort?: string }>;
}

export const metadata = { title: "Shop Shoes — keeksarena" };

const catEmojis: Record<string, string> = {
  Sneakers: "👟", Running: "🏃", Boots: "🥾", Formal: "👞",
  Loafers: "🥿", Casual: "👟", Heels: "👠", Sandals: "🩴", Kids: "👶",
};

export default async function ShopPage({ searchParams }: ShopPageProps) {
  const params = await searchParams;
  const { category, subcategory, search, sort } = params;

  const [products, categories, subcats] = await Promise.all([
    getProducts({ category, subcategory, search, sort }),
    getCategories(),
    category ? getSubcategories(category) : Promise.resolve([]),
  ]);

  return (
    <>
      <Navbar />
      <main className="pt-20 min-h-screen shoe-doodle-bg" style={{ background: "var(--page-bg)" }}>
        {/* Sticky filter bar */}
        <div className="glass border-b sticky top-16 z-30" style={{ borderColor: "var(--border-color)" }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
            {/* Search + Sort */}
            <div className="flex gap-3 items-center mb-3">
              <form className="flex-1 relative max-w-md">
                <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input name="search" defaultValue={search} placeholder="Search by name, brand…"
                  className="input-field pl-10 !rounded-full py-2.5 text-sm" />
                {category && <input type="hidden" name="category" value={category} />}
                {subcategory && <input type="hidden" name="subcategory" value={subcategory} />}
              </form>
              <SortSelect defaultValue={sort} />
            </div>

            {/* Category pills */}
            <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1">
              <Link href="/shop" className={`cat-pill ${!category ? "active" : "inactive"}`}>All</Link>
              {categories.map((cat) => (
                <Link key={cat} href={`/shop?category=${encodeURIComponent(cat)}`}
                  className={`cat-pill ${category === cat ? "active" : "inactive"}`}>
                  {catEmojis[cat] ?? "👟"} {cat}
                </Link>
              ))}
            </div>

            {/* Brand subcategory pills */}
            {category && subcats.length > 0 && (
              <div className="flex gap-2 overflow-x-auto scrollbar-hide pt-2">
                <Link href={`/shop?category=${encodeURIComponent(category)}`}
                  className={`cat-pill ${!subcategory ? "active" : "inactive"} text-xs py-1.5 px-3`}>
                  All {category}
                </Link>
                {subcats.map((sc) => (
                  <Link key={sc}
                    href={`/shop?category=${encodeURIComponent(category)}&subcategory=${encodeURIComponent(sc)}`}
                    className={`cat-pill ${subcategory === sc ? "active" : "inactive"} text-xs py-1.5 px-3`}
                    style={{ fontFamily: "var(--font-mono)" }}>
                    {sc}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          <p className="text-sm mb-6" style={{ color: "var(--mid-grey)", fontFamily: "var(--font-mono)" }}>
            {products.length === 0 ? "// no_results_found" : `// ${products.length}_results${category ? `_in_${category}` : ""}${subcategory ? `_${subcategory}` : ""}${search ? `_for_"${search}"` : ""}`}
          </p>

          {products.length === 0 ? (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-black mb-2 text-gray-900 dark:text-white" style={{ fontFamily: "var(--font-display)" }}>
                Nothing found
              </h3>
              <p className="text-gray-500 mb-6">Try different keywords or browse all categories.</p>
              <Link href="/shop" className="btn-green px-6 py-3 text-sm">Clear Filters</Link>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              {products.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i}
                  showSalesBadge={sort === "sales"} />
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
