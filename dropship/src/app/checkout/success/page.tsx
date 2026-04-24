import { fulfillOrder } from "@/lib/actions/orders";
import { formatPrice } from "@/lib/utils";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Link from "next/link";
import { ArrowRight, Package } from "lucide-react";
import ClearCartOnSuccess from "@/components/shop/ClearCartOnSuccess";
import ConfettiBlast from "@/components/shop/ConfettiBlast";

interface SuccessPageProps {
  searchParams: Promise<{ session_id?: string }>;
}

export default async function CheckoutSuccessPage({ searchParams }: SuccessPageProps) {
  const { session_id } = await searchParams;

  if (!session_id) {
    return (
      <>
        <Navbar />
        <main className="pt-24 min-h-screen flex items-center justify-center">
          <p className="text-gray-500">No order found.</p>
        </main>
        <Footer />
      </>
    );
  }

  const order = await fulfillOrder(session_id);

  const steps = [
    { label: "Order Placed", done: true, emoji: "✅" },
    { label: "Processing", done: order.status !== "PENDING", emoji: "⚙️" },
    { label: "Shipped", done: order.status === "SUPPLIER_SHIPPED" || order.status === "DELIVERED", emoji: "🚚" },
    { label: "Delivered", done: order.status === "DELIVERED", emoji: "🏠" },
  ];

  return (
    <>
      <Navbar />
      <ClearCartOnSuccess />
      <ConfettiBlast />
      <main className="pt-24 min-h-screen" style={{ background: "var(--soft-cream)" }}>
        <div className="max-w-lg mx-auto px-4 sm:px-6 py-10 text-center">
          {/* Animated checkmark */}
          <div className="relative w-24 h-24 mx-auto mb-6">
            <div className="w-24 h-24 rounded-full flex items-center justify-center animate-pop-in"
              style={{ background: "var(--forest-green)" }}>
              <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                <path d="M8 20L16 28L32 12" stroke="white" strokeWidth="3.5"
                  strokeLinecap="round" strokeLinejoin="round"
                  strokeDasharray="100" strokeDashoffset="0"
                  style={{ animation: "checkDraw 0.6s ease-out 0.3s both" }} />
              </svg>
            </div>
          </div>

          <h1 className="font-black text-4xl text-gray-900 mb-2" style={{ fontFamily: "var(--font-display)" }}>
            Order Confirmed! 🎉
          </h1>
          <p className="text-gray-500 text-lg mb-8">
            Thanks, {order.customerName.split(" ")[0]}! Your order is on its way.
          </p>

          {/* Order card */}
          <div className="bg-white rounded-3xl shadow-sm p-6 mb-5 text-left">
            <h2 className="font-bold text-gray-900 mb-4" style={{ fontFamily: "var(--font-display)" }}>
              Order Details
            </h2>
            <div className="space-y-3 text-sm">
              {[
                { label: "Order ID", value: order.id.slice(0, 14) + "…", mono: true },
                { label: "Tracking Number", value: order.trackingNumber!, mono: true, highlight: true },
                { label: "Total Paid", value: formatPrice(order.totalRetail) },
                { label: "Status", value: order.status.replace("_", " "), badge: true },
              ].map((row) => (
                <div key={row.label} className="flex justify-between items-center">
                  <span className="text-gray-500">{row.label}</span>
                  {row.badge ? (
                    <span className="text-xs font-bold px-2.5 py-1 rounded-full"
                      style={{ background: "rgba(12,81,63,0.1)", color: "var(--forest-green)", fontFamily: "var(--font-display)" }}>
                      {row.value}
                    </span>
                  ) : (
                    <span className={`font-bold ${row.mono ? "font-mono text-xs" : ""}`}
                      style={{ color: row.highlight ? "var(--forest-green)" : "inherit" }}>
                      {row.value}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Progress steps */}
          <div className="bg-white rounded-3xl shadow-sm p-6 mb-5">
            <h2 className="font-bold text-gray-900 mb-5 text-left" style={{ fontFamily: "var(--font-display)" }}>
              What's next?
            </h2>
            <div className="flex items-center justify-between">
              {steps.map((step, i) => (
                <div key={step.label} className="flex flex-col items-center gap-2 flex-1">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-lg transition-all ${step.done ? "shadow-md" : "bg-gray-100"}`}
                    style={step.done ? { background: "var(--forest-green)" } : {}}>
                    {step.done ? (
                      <span>{step.emoji}</span>
                    ) : (
                      <span className="text-gray-300 text-sm">{i + 1}</span>
                    )}
                  </div>
                  <span className="text-xs font-semibold text-center leading-tight"
                    style={{
                      fontFamily: "var(--font-display)",
                      color: step.done ? "var(--forest-green)" : "#9CA3AF"
                    }}>
                    {step.label}
                  </span>
                  {i < steps.length - 1 && (
                    <div className="absolute" />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Shipping */}
          <div className="bg-white rounded-3xl shadow-sm p-6 mb-8 text-left">
            <div className="flex items-center gap-2 mb-3">
              <Package size={18} style={{ color: "var(--vibrant-orange)" }} />
              <h2 className="font-bold text-gray-900" style={{ fontFamily: "var(--font-display)" }}>
                Shipping To
              </h2>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed">
              {order.shippingName}<br />
              {order.shippingLine1}{order.shippingLine2 ? `, ${order.shippingLine2}` : ""}<br />
              {order.shippingCity}, {order.shippingState} {order.shippingZip}<br />
              {order.shippingCountry}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <Link href={`/track?number=${order.trackingNumber}`}
              className="btn-green flex-1 flex items-center justify-center gap-2 py-4 text-base">
              Track Order <ArrowRight size={18} />
            </Link>
            <Link href="/shop"
              className="flex-1 flex items-center justify-center gap-2 py-4 rounded-full font-bold text-base border-2 border-gray-200 text-gray-700 hover:border-gray-300 transition-all"
              style={{ fontFamily: "var(--font-display)" }}>
              Keep Shopping
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
