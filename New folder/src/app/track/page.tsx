import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { getOrderByTracking } from "@/lib/actions/orders";
import { formatPrice } from "@/lib/utils";
import { Package, Truck, CheckCircle, Clock, Search } from "lucide-react";

interface TrackPageProps {
  searchParams: Promise<{ number?: string }>;
}

const STATUS_STEPS = [
  { key: "PENDING", label: "Order Placed", icon: Clock },
  { key: "PROCESSING", label: "Processing", icon: Package },
  { key: "SUPPLIER_SHIPPED", label: "Shipped", icon: Truck },
  { key: "DELIVERED", label: "Delivered", icon: CheckCircle },
];

export default async function TrackPage({ searchParams }: TrackPageProps) {
  const { number } = await searchParams;
  const order = number ? await getOrderByTracking(number) : null;

  const currentStep = order
    ? STATUS_STEPS.findIndex((s) => s.key === order.status)
    : -1;

  return (
    <>
      <Navbar />
      <main className="pt-24 min-h-screen bg-stone-50">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 py-16">
          <div className="text-center mb-10">
            <h1 className="font-display text-4xl font-bold text-stone-900 mb-2">
              Track Your Order
            </h1>
            <p className="text-stone-500">
              Enter your tracking number to see the latest status.
            </p>
          </div>

          {/* Search form */}
          <form className="flex gap-3 mb-10">
            <div className="relative flex-1">
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400"
              />
              <input
                name="number"
                defaultValue={number}
                placeholder="e.g. DSABC1234567890"
                className="w-full pl-9 pr-4 py-3 border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 bg-white"
              />
            </div>
            <button
              type="submit"
              className="bg-brand-600 text-white font-semibold px-5 py-3 rounded-xl hover:bg-brand-700 transition-colors text-sm"
            >
              Track
            </button>
          </form>

          {number && !order && (
            <div className="bg-red-50 border border-red-100 text-red-700 rounded-2xl p-6 text-center">
              <p className="font-semibold">Order not found</p>
              <p className="text-sm mt-1 text-red-500">
                Please check your tracking number and try again.
              </p>
            </div>
          )}

          {order && (
            <div className="space-y-6">
              {/* Status timeline */}
              <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-6">
                <h2 className="font-semibold text-stone-900 mb-6">
                  Shipment Status
                </h2>

                <div className="space-y-0">
                  {STATUS_STEPS.map((step, i) => {
                    const done = i <= currentStep;
                    const active = i === currentStep;
                    const Icon = step.icon;

                    return (
                      <div key={step.key} className="flex gap-4">
                        <div className="flex flex-col items-center">
                          <div
                            className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${
                              done
                                ? "bg-brand-600 border-brand-600"
                                : "bg-white border-stone-200"
                            }`}
                          >
                            <Icon
                              size={18}
                              className={done ? "text-white" : "text-stone-300"}
                            />
                          </div>
                          {i < STATUS_STEPS.length - 1 && (
                            <div
                              className={`w-0.5 h-10 ${
                                i < currentStep
                                  ? "bg-brand-600"
                                  : "bg-stone-100"
                              }`}
                            />
                          )}
                        </div>

                        <div className="pb-8 flex-1">
                          <p
                            className={`font-semibold text-sm ${
                              active
                                ? "text-brand-600"
                                : done
                                ? "text-stone-800"
                                : "text-stone-300"
                            }`}
                          >
                            {step.label}
                          </p>
                          {active && (
                            <p className="text-xs text-stone-400 mt-0.5">
                              {order.status === "PROCESSING"
                                ? "Your order is being prepared for shipment"
                                : order.status === "SUPPLIER_SHIPPED"
                                ? "Your order is on its way"
                                : "Current status"}
                            </p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Order details */}
              <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-6">
                <h2 className="font-semibold text-stone-900 mb-4">Order Info</h2>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-stone-500">Tracking Number</span>
                    <span className="font-mono font-bold text-brand-600">
                      {order.trackingNumber}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-500">Order Date</span>
                    <span className="text-stone-700">
                      {new Date(order.createdAt).toLocaleDateString("en-US", {
                        month: "long",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-500">Items</span>
                    <span className="text-stone-700">{order.items.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-500">Total</span>
                    <span className="font-bold text-stone-900">
                      {formatPrice(order.totalRetail)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Shipping */}
              <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-6">
                <h2 className="font-semibold text-stone-900 mb-3">
                  Shipping Address
                </h2>
                <p className="text-sm text-stone-600">
                  {order.shippingName}
                  <br />
                  {order.shippingLine1}
                  {order.shippingLine2 && `, ${order.shippingLine2}`}
                  <br />
                  {order.shippingCity}, {order.shippingState} {order.shippingZip}
                </p>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
