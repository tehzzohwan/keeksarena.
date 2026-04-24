import { notFound } from "next/navigation";
import { getProductBySlug, getProducts } from "@/lib/actions/products";
import { parseImages } from "@/lib/utils";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ProductCard from "@/components/shop/ProductCard";
import ProductDetailClient from "@/components/shop/ProductDetailClient";
import type { Metadata } from "next";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "Product Not Found" };
  return {
    title: product.name,
    description: product.description.slice(0, 160),
    openGraph: {
      title: product.name,
      description: product.description.slice(0, 160),
      images: parseImages(product.images).slice(0, 1),
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const [product, allProducts] = await Promise.all([
    getProductBySlug(slug),
    getProducts(),
  ]);

  if (!product) notFound();

  const images = parseImages(product.images);
  const related = allProducts
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, 4);

  return (
    <>
      <Navbar />
      <main className="pt-24 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs text-stone-400 mb-8">
            <a href="/" className="hover:text-stone-600">Home</a>
            <span>/</span>
            <a href="/shop" className="hover:text-stone-600">Shop</a>
            <span>/</span>
            <a
              href={`/shop?category=${encodeURIComponent(product.category)}`}
              className="hover:text-stone-600"
            >
              {product.category}
            </a>
            <span>/</span>
            <span className="text-stone-600 truncate max-w-[150px]">{product.name}</span>
          </nav>

          <ProductDetailClient product={product} images={images} />

          {/* Related Products */}
          {related.length > 0 && (
            <section className="mt-20">
              <h2 className="font-display text-2xl font-bold text-stone-900 mb-6">
                You might also like
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {related.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
