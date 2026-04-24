import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { getMyOrders } from "@/lib/actions/orders";
import { formatPrice, parseImages } from "@/lib/utils";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Image from "next/image";
import Link from "next/link";
import { Package, ArrowRight, ShoppingBag } from "lucide-react";

export const metadata = { title: "My Orders" };

const STATUS_COLORS: Record<string, string> = {
  PENDING: "bg-yellow-50 text-yellow-700",
  PROCESSING: "bg-blue-50 text-blue-700",
  SUPPLIER_SHIPPED: "bg-indigo-50 text-indigo-700",
  DELIVERED: "bg-green-50 text-green-700",
  CANCELLED: "bg-red-50 text-red-700",
  REFUNDED: "bg-stone-100 text-stone-500",
};

export default async function AccountOrdersPage() {
  const session = await auth();
  if (!session) redirect("/auth/login?callbackUrl=/account/orders");
      
  const orders = await getMyOrders();

  return (
    <>
      <Navbar />
      <main className="pt-24 min-h-screen bg-stone-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="font-display text-3xl font-bold text-stone-900">
                My Orders
              </h1>
              <p className="text-stone-500 mt-1">
                Welcome back, {session.user.name ?? session.user.email}
              </p>
            </div>
            <Link
              href="/track"
              className="flex items-center gap-2 text-sm text-brand-600 font-semibold hover:underline"
            >
              Track an order <ArrowRight size={14} />
            </Link>
          </div>

          {orders.length === 0 ? (
            <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-16 text-center">
              <div className="w-20 h-20 bg-stone-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <ShoppingBag size={36} className="text-stone-300" />
              </div>
              <h2 className="font-display text-xl font-bold text-stone-900 mb-2">
                No orders yet
              </h2>
              <p className="text-stone-400 mb-6">
                When you place an order, it'll appear here.
              </p>
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 bg-brand-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-brand-700 transition-colors"
              >
                Start Shopping <ArrowRight size={16} />
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => (
                <div
                  key={order.id}
                  className="bg-white rounded-2xl border border-stone-100 shadow-sm overflow-hidden"
                >
                  {/* Order Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-6 py-4 bg-stone-50/60 border-b border-stone-100">
                    <div className="flex items-center gap-4">
                      <div>
                        <p className="text-xs text-stone-400">Order ID</p>
                        <p className="font-mono text-sm font-semibold text-stone-700">
                          {order.id.slice(0, 14)}…
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-stone-400">Date</p>
                        <p className="text-sm font-medium text-stone-700">
                          {new Date(order.createdAt).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-stone-400">Total</p>
                        <p className="text-sm font-bold text-stone-900">
                          {formatPrice(order.totalRetail)}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <span
                        className={`text-xs font-semibold px-3 py-1 rounded-full ${
                          STATUS_COLORS[order.status] ??
                          "bg-stone-100 text-stone-500"
                        }`}
                      >
                        {order.status.replace("_", " ")}
                      </span>
                      {order.trackingNumber && (
                        <Link
                          href={`/track?number=${order.trackingNumber}`}
                          className="text-xs text-brand-600 font-semibold hover:underline flex items-center gap-1"
                        >
                          <Package size={12} />
                          Track
                        </Link>
                      )}
                    </div>
                  </div>

                  {/* Order Items */}
                  <div className="divide-y divide-stone-50">
                    {order.items.map((item) => {
                      const images = parseImages(item.product.images);
                      return (
                        <div
                          key={item.id}
                          className="flex items-center gap-4 px-6 py-4"
                        >
                          <div className="relative w-14 h-14 rounded-xl overflow-hidden bg-stone-100 shrink-0">
                            {images[0] && (
                              <Image
                                src={images[0]}
                                alt={item.productName}
                                fill
                                className="object-cover"
                              />
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <Link
                              href={`/shop/${item.product.slug}`}
                              className="font-medium text-stone-900 text-sm hover:text-brand-600 transition-colors line-clamp-1"
                            >
                              {item.productName}
                            </Link>
                            <p className="text-xs text-stone-400 mt-0.5">
                              Qty: {item.quantity}
                            </p>
                          </div>
                          <p className="font-semibold text-stone-900 text-sm">
                            {formatPrice(item.retailPrice * item.quantity)}
                          </p>
                        </div>
                      );
                    })}
                  </div>

                  {/* Tracking number */}
                  {order.trackingNumber && (
                    <div className="px-6 py-3 bg-brand-50 border-t border-brand-100">
                      <p className="text-xs text-brand-700">
                        <span className="font-semibold">Tracking:</span>{" "}
                        <span className="font-mono">{order.trackingNumber}</span>
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
