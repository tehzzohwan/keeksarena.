export const dynamic = "force-dynamic";
import { getProducts } from "@/lib/actions/products";
import { formatPrice, parseImages } from "@/lib/utils";
import { deleteProduct } from "@/lib/actions/products";
import Link from "next/link";
import Image from "next/image";
import { Plus, Edit, Trash2, Eye, EyeOff } from "lucide-react";
import AdminProductForm from "@/components/admin/AdminProductForm";

export const metadata = { title: "Products — Admin" };

export default async function AdminProductsPage() {
  const products = await getProducts({ active: undefined });

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-3xl font-bold text-stone-900">Products</h1>
          <p className="text-stone-500 mt-1">{products.length} products</p>
        </div>
        <AdminProductForm />
      </div>

      {/* Products Table */}
      <div className="bg-white rounded-2xl border border-stone-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-stone-50 bg-stone-50/50">
                <th className="text-left px-5 py-3.5 text-xs font-semibold text-stone-500 uppercase tracking-wider">
                  Product
                </th>
                <th className="text-left px-4 py-3.5 text-xs font-semibold text-stone-500 uppercase tracking-wider">
                  Category
                </th>
                <th className="text-right px-4 py-3.5 text-xs font-semibold text-stone-500 uppercase tracking-wider">
                  Supplier
                </th>
                <th className="text-right px-4 py-3.5 text-xs font-semibold text-stone-500 uppercase tracking-wider">
                  Commission
                </th>
                <th className="text-right px-4 py-3.5 text-xs font-semibold text-stone-500 uppercase tracking-wider">
                  Retail Price
                </th>
                <th className="text-center px-4 py-3.5 text-xs font-semibold text-stone-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-4 py-3.5" />
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-50">
              {products.map((product) => {
                const images = parseImages(product.images);
                const profit = product.retailPrice - product.supplierPrice;
                const margin = Math.round((profit / product.retailPrice) * 100);

                return (
                  <tr key={product.id} className="hover:bg-stone-50/50 transition-colors">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="relative w-10 h-10 rounded-xl overflow-hidden bg-stone-100 shrink-0">
                          {images[0] && (
                            <Image
                              src={images[0]}
                              alt={product.name}
                              fill
                              className="object-cover"
                            />
                          )}
                        </div>
                        <div className="min-w-0">
                          <p className="font-medium text-stone-900 truncate max-w-[200px]">
                            {product.name}
                          </p>
                          <p className="text-xs text-stone-400">{product.supplierName}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-stone-600">{product.category}</td>
                    <td className="px-4 py-4 text-right font-medium text-stone-700">
                      {formatPrice(product.supplierPrice)}
                    </td>
                    <td className="px-4 py-4 text-right">
                      <span className="text-green-700 font-semibold">
                        {product.commissionType === "PERCENTAGE"
                          ? `${product.commissionValue}%`
                          : formatPrice(product.commissionValue)}
                      </span>
                      <span className="text-stone-400 text-xs block">
                        {margin}% margin
                      </span>
                    </td>
                    <td className="px-4 py-4 text-right font-bold text-stone-900">
                      {formatPrice(product.retailPrice)}
                      <span className="text-green-600 text-xs font-normal block">
                        +{formatPrice(profit)} profit
                      </span>
                    </td>
                    <td className="px-4 py-4 text-center">
                      <span
                        className={`inline-flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full ${
                          product.isActive
                            ? "bg-green-50 text-green-700"
                            : "bg-stone-100 text-stone-500"
                        }`}
                      >
                        {product.isActive ? (
                          <><Eye size={11} /> Active</>
                        ) : (
                          <><EyeOff size={11} /> Inactive</>
                        )}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-1 justify-end">
                        <Link
                          href={`/shop/${product.slug}`}
                          className="p-1.5 text-stone-400 hover:text-brand-600 hover:bg-brand-50 rounded-lg transition-colors"
                          title="View"
                        >
                          <Eye size={15} />
                        </Link>
                        <AdminProductForm product={product} />
                        <form
                          action={async () => {
                            "use server";
                            await deleteProduct(product.id);
                          }}
                        >
                          <button
                            type="submit"
                            className="p-1.5 text-stone-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                            title="Deactivate"
                          >
                            <Trash2 size={15} />
                          </button>
                        </form>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
