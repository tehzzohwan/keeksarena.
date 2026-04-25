import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { getMyOrders } from "@/lib/actions/orders";
import { formatPrice, parseImages } from "@/lib/utils";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Image from "next/image";
import Link from "next/link";
import { Package, ArrowRight, ShoppingBag, ChevronDown } from "lucide-react";

export const metadata = { title: "My Orders — keeksarena" };

const STATUS_COLORS: Record<string, { bg: string; text: string }> = {
  PENDING:          { bg: "#FEF9C3", text: "#854D0E" },
  PROCESSING:       { bg: "#DBEAFE", text: "#1E40AF" },
  SUPPLIER_SHIPPED: { bg: "#EDE9FE", text: "#5B21B6" },
  DELIVERED:        { bg: "#DCFCE7", text: "#15803D" },
  CANCELLED:        { bg: "#FEE2E2", text: "#DC2626" },
  REFUNDED:         { bg: "#F3F4F6", text: "#6B7280" },
};

export default async function AccountOrdersPage() {
  const session = await auth();
  if (!session) redirect("/auth/login?callbackUrl=/account/orders");

  const orders = await getMyOrders();

  return (
    <>
      <Navbar />
      <main className="pt-20 min-h-screen" style={{ background: "var(--soft-cream)" }}>
        {/* Header */}
        <div style={{ background: "var(--forest-green)" }} className="relative overflow-hidden">
          <div className="absolute inset-0 opacity-10"
            style={{ backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)", backgroundSize: "32px 32px" }} />
          <div className="relative max-w-4xl mx-auto px-4 sm:px-6 py-10">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center font-black text-xl"
                  style={{ background: "var(--warm-yellow)", color: "var(--forest-green)", fontFamily: "var(--font-display)" }}>
                  {(session.user.name ?? session.user.email ?? "U").charAt(0).toUpperCase()}
                </div>
                <div>
                  <h1 className="font-black text-2xl text-white" style={{ fontFamily: "var(--font-display)" }}>
                    {session.user.name ?? "My Account"}
                  </h1>
                  <p className="text-green-200 text-sm">{session.user.email}</p>
                </div>
              </div>
              <Link href="/track"
                className="hidden sm:flex items-center gap-2 text-sm font-bold rounded-full px-4 py-2 transition-all"
                style={{ background: "rgba(255,255,255,0.15)", color: "white", fontFamily: "var(--font-display)" }}>
                Track Order <ArrowRight size={14} />
              </Link>
            </div>
          </div>
          <svg viewBox="0 0 1440 40" xmlns="http://www.w3.org/2000/svg" className="w-full block"
            style={{ fill: "var(--soft-cream)" }}>
            <path d="M0,20 C360,40 1080,0 1440,20 L1440,40 L0,40 Z" />
          </svg>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-black text-xl text-gray-900" style={{ fontFamily: "var(--font-display)" }}>
              My Orders
              <span className="text-base font-semibold text-gray-400 ml-2"
                style={{ fontFamily: "var(--font-body)" }}>
                ({orders.length})
              </span>
            </h2>
          </div>

          {orders.length === 0 ? (
            <div className="bg-white rounded-3xl shadow-sm p-16 text-center">
              <div className="text-6xl mb-4 animate-float inline-block">🛍️</div>
              <h3 className="font-black text-xl text-gray-900 mb-2" style={{ fontFamily: "var(--font-display)" }}>
                No orders yet
              </h3>
              <p className="text-gray-400 mb-8">When you place an order, it'll show up here.</p>
              <Link href="/shop" className="btn-orange inline-flex items-center gap-2 px-8 py-4 text-base">
                Start Shopping <ArrowRight size={18} />
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map((order, i) => {
                const colors = STATUS_COLORS[order.status] ?? { bg: "#F3F4F6", text: "#6B7280" };
                return (
                  <div key={order.id}
                    className="bg-white rounded-3xl shadow-sm overflow-hidden animate-fade-up opacity-0-init"
                    style={{ animationDelay: `${i * 60}ms`, animationFillMode: "forwards" }}>
                    {/* Order header */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-6 py-4"
                      style={{ background: "#FAFAF9" }}>
                      <div className="flex items-center gap-4 flex-wrap">
                        <div>
                          <p className="text-xs text-gray-400">Order</p>
                          <p className="font-mono text-xs font-bold text-gray-700">
                            {order.id.slice(0, 12)}…
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-400">Date</p>
                          <p className="text-sm font-semibold text-gray-700">
                            {new Date(order.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-400">Total</p>
                          <p className="text-sm font-black" style={{ fontFamily: "var(--font-display)", color: "var(--forest-green)" }}>
                            {formatPrice(order.totalRetail)}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-bold px-3 py-1.5 rounded-full"
                          style={{ background: colors.bg, color: colors.text, fontFamily: "var(--font-display)" }}>
                          {order.status.replace("_", " ")}
                        </span>
                        {order.trackingNumber && (
                          <Link href={`/track?number=${order.trackingNumber}`}
                            className="text-xs font-bold flex items-center gap-1 hover:underline"
                            style={{ color: "var(--vibrant-orange)", fontFamily: "var(--font-display)" }}>
                            <Package size={12} /> Track
                          </Link>
                        )}
                      </div>
                    </div>

                    {/* Items */}
                    <div className="divide-y divide-gray-50">
                      {order.items.map((item) => {
                        const images = parseImages(item.product.images);
                        return (
                          <div key={item.id} className="flex items-center gap-4 px-6 py-4">
                            <div className="relative w-14 h-14 rounded-2xl overflow-hidden bg-gray-100 shrink-0 img-zoom">
                              {images[0] && (
                                <Image src={images[0]} alt={item.productName} fill className="object-cover" />
                              )}
                            </div>
                            <div className="flex-1 min-w-0">
                              <Link href={`/shop/${item.product.slug}`}
                                className="font-semibold text-sm text-gray-900 hover:text-green-forest transition-colors line-clamp-1"
                                style={{ fontFamily: "var(--font-display)" }}>
                                {item.productName}
                              </Link>
                              <p className="text-xs text-gray-400 mt-0.5">Qty: {item.quantity}</p>
                            </div>
                            <p className="font-black text-sm shrink-0"
                              style={{ fontFamily: "var(--font-display)", color: "var(--forest-green)" }}>
                              {formatPrice(item.retailPrice * item.quantity)}
                            </p>
                          </div>
                        );
                      })}
                    </div>

                    {/* Tracking */}
                    {order.trackingNumber && (
                      <div className="px-6 py-3 flex items-center gap-2"
                        style={{ background: "rgba(12,81,63,0.05)" }}>
                        <Package size={14} style={{ color: "var(--forest-green)" }} />
                        <p className="text-xs text-green-800">
                          <span className="font-semibold">Tracking:</span>{" "}
                          <span className="font-mono">{order.trackingNumber}</span>
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
