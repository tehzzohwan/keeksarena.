import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { getOrderByTracking } from "@/lib/actions/orders";
import { formatPrice } from "@/lib/utils";
import { Search, Package, Truck, CheckCircle, Clock, MapPin } from "lucide-react";

interface TrackPageProps {
  searchParams: Promise<{ number?: string }>;
}

const STEPS = [
  { key: "PENDING",         label: "Order Placed",  icon: Clock,        emoji: "📋" },
  { key: "PROCESSING",      label: "Processing",    icon: Package,      emoji: "⚙️" },
  { key: "SUPPLIER_SHIPPED",label: "Shipped",       icon: Truck,        emoji: "🚚" },
  { key: "DELIVERED",       label: "Delivered",     icon: CheckCircle,  emoji: "🏠" },
];

export default async function TrackPage({ searchParams }: TrackPageProps) {
  const { number } = await searchParams;
  const order = number ? await getOrderByTracking(number) : null;
  const currentStep = order ? STEPS.findIndex((s) => s.key === order.status) : -1;

  return (
    <>
      <Navbar />
      <main className="pt-20 min-h-screen" style={{ background: "var(--soft-cream)" }}>
        {/* Hero bar */}
        <div style={{ background: "var(--forest-green)" }} className="relative overflow-hidden">
          <div className="absolute inset-0 opacity-10"
            style={{ backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)", backgroundSize: "32px 32px" }} />
          <div className="relative max-w-2xl mx-auto px-4 sm:px-6 py-12 text-center">
            <div className="text-5xl mb-3 animate-float inline-block">📦</div>
            <h1 className="font-black text-3xl sm:text-4xl text-white mb-2"
              style={{ fontFamily: "var(--font-display)" }}>
              Track Your Order
            </h1>
            <p className="text-green-100 mb-8">Enter your tracking number to see live status</p>

            {/* Search */}
            <form className="flex gap-3 max-w-md mx-auto">
              <div className="relative flex-1">
                <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input name="number" defaultValue={number}
                  placeholder="e.g. DSABC1234567890"
                  className="w-full pl-10 pr-4 py-3.5 rounded-full text-sm outline-none bg-white"
                  style={{ fontFamily: "var(--font-body)" }} />
              </div>
              <button type="submit" className="btn-orange px-6 py-3.5 text-sm whitespace-nowrap">
                Track
              </button>
            </form>
          </div>

          {/* Wave */}
          <svg viewBox="0 0 1440 50" xmlns="http://www.w3.org/2000/svg" className="w-full block"
            style={{ fill: "var(--soft-cream)" }}>
            <path d="M0,25 C360,50 1080,0 1440,25 L1440,50 L0,50 Z" />
          </svg>
        </div>

        <div className="max-w-lg mx-auto px-4 sm:px-6 py-8">
          {number && !order && (
            <div className="bg-white rounded-3xl shadow-sm p-8 text-center">
              <div className="text-5xl mb-3">😕</div>
              <h3 className="font-black text-xl text-gray-900 mb-2" style={{ fontFamily: "var(--font-display)" }}>
                Order Not Found
              </h3>
              <p className="text-gray-500 text-sm">
                We couldn't find an order with tracking number <span className="font-mono font-bold">{number}</span>.
                Please check and try again.
              </p>
            </div>
          )}

          {order && (
            <div className="space-y-4 animate-fade-up">
              {/* Status card */}
              <div className="bg-white rounded-3xl shadow-sm p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="font-black text-lg text-gray-900" style={{ fontFamily: "var(--font-display)" }}>
                    Shipment Status
                  </h2>
                  <span className="text-xs font-bold px-3 py-1.5 rounded-full"
                    style={{ background: "rgba(12,81,63,0.1)", color: "var(--forest-green)", fontFamily: "var(--font-display)" }}>
                    {order.status.replace("_", " ")}
                  </span>
                </div>

                {/* Steps */}
                <div className="space-y-0">
                  {STEPS.map((step, i) => {
                    const done = i <= currentStep;
                    const active = i === currentStep;
                    return (
                      <div key={step.key} className="flex gap-4">
                        <div className="flex flex-col items-center">
                          <div className={`w-11 h-11 rounded-full flex items-center justify-center text-lg transition-all shrink-0 ${
                            done ? "shadow-md" : "bg-gray-100"
                          }`} style={done ? { background: "var(--forest-green)" } : {}}>
                            {done ? (
                              <span>{step.emoji}</span>
                            ) : (
                              <step.icon size={18} className="text-gray-300" />
                            )}
                          </div>
                          {i < STEPS.length - 1 && (
                            <div className="w-0.5 h-10 mt-1"
                              style={{ background: i < currentStep ? "var(--forest-green)" : "#E5E7EB" }} />
                          )}
                        </div>
                        <div className="pb-8 flex-1 pt-2">
                          <p className="font-bold text-sm"
                            style={{
                              fontFamily: "var(--font-display)",
                              color: active ? "var(--forest-green)" : done ? "#1f2937" : "#9CA3AF"
                            }}>
                            {step.label}
                          </p>
                          {active && (
                            <p className="text-xs text-gray-400 mt-0.5">
                              {order.status === "PROCESSING"
                                ? "Your order is being prepared for dispatch"
                                : order.status === "SUPPLIER_SHIPPED"
                                ? "Your order is on its way to you! 🚀"
                                : "Your order has been received"}
                            </p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Map placeholder */}
              <div className="bg-white rounded-3xl shadow-sm overflow-hidden">
                <div className="h-36 flex items-center justify-center relative"
                  style={{ background: "linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)" }}>
                  <div className="text-center">
                    <MapPin size={32} style={{ color: "var(--forest-green)" }} className="mx-auto mb-2" />
                    <p className="text-sm font-bold text-green-800" style={{ fontFamily: "var(--font-display)" }}>
                      Live tracking coming soon
                    </p>
                    <p className="text-xs text-green-600">We're building real-time map tracking</p>
                  </div>
                </div>
              </div>

              {/* Order details */}
              <div className="bg-white rounded-3xl shadow-sm p-6">
                <h2 className="font-bold text-gray-900 mb-4" style={{ fontFamily: "var(--font-display)" }}>
                  Order Info
                </h2>
                <div className="space-y-3 text-sm">
                  {[
                    { label: "Tracking #", value: order.trackingNumber!, mono: true, highlight: true },
                    { label: "Order Date", value: new Date(order.createdAt).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }) },
                    { label: "Items", value: `${order.items.length} item${order.items.length !== 1 ? "s" : ""}` },
                    { label: "Total", value: formatPrice(order.totalRetail), bold: true },
                  ].map((row) => (
                    <div key={row.label} className="flex justify-between items-center">
                      <span className="text-gray-500">{row.label}</span>
                      <span className={`${row.mono ? "font-mono text-xs" : ""} ${row.bold ? "font-black text-base" : "font-semibold"}`}
                        style={{ color: row.highlight ? "var(--forest-green)" : row.bold ? "var(--forest-green)" : "#1f2937" }}>
                        {row.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Shipping address */}
              <div className="bg-white rounded-3xl shadow-sm p-6">
                <div className="flex items-center gap-2 mb-3">
                  <MapPin size={16} style={{ color: "var(--vibrant-orange)" }} />
                  <h2 className="font-bold text-gray-900" style={{ fontFamily: "var(--font-display)" }}>
                    Shipping Address
                  </h2>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {order.shippingName}<br />
                  {order.shippingLine1}{order.shippingLine2 ? `, ${order.shippingLine2}` : ""}<br />
                  {order.shippingCity}, {order.shippingState} {order.shippingZip}
                </p>
              </div>
            </div>
          )}

          {!number && (
            <div className="bg-white rounded-3xl shadow-sm p-8 text-center">
              <div className="text-5xl mb-3">🔍</div>
              <p className="text-gray-500">Enter your tracking number above to see your order status.</p>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
