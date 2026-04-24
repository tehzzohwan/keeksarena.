import { fulfillOrder } from "@/lib/actions/orders";
import { formatPrice } from "@/lib/utils";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Link from "next/link";
import { CheckCircle, Package, ArrowRight } from "lucide-react";
import ClearCartOnSuccess from "@/components/shop/ClearCartOnSuccess";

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
          <p className="text-stone-500">No order found.</p>
        </main>
        <Footer />
      </>
    );
  }

  const order = await fulfillOrder(session_id);

  return (
    <>
      <Navbar />
      <ClearCartOnSuccess />
      <main className="pt-24 min-h-screen bg-stone-50">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 py-16 text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={40} className="text-green-600" />
          </div>

          <h1 className="font-display text-4xl font-bold text-stone-900 mb-3">
            Order Confirmed!
          </h1>
          <p className="text-stone-500 text-lg mb-8">
            Thank you, {order.customerName}. Your order has been placed and is
            being processed.
          </p>

          {/* Order Details */}
          <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-6 text-left mb-6">
            <h2 className="font-semibold text-stone-900 mb-4">Order Details</h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-stone-500">Order ID</span>
                <span className="font-mono text-stone-700 text-xs">{order.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-500">Tracking Number</span>
                <span className="font-mono font-bold text-brand-600">
                  {order.trackingNumber}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-500">Total Paid</span>
                <span className="font-bold text-stone-900">
                  {formatPrice(order.totalRetail)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-500">Status</span>
                <span className="bg-amber-50 text-amber-700 font-semibold text-xs px-2 py-0.5 rounded-full">
                  {order.status}
                </span>
              </div>
            </div>
          </div>

          {/* Shipping */}
          <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-6 text-left mb-8">
            <div className="flex items-center gap-2 mb-3">
              <Package size={18} className="text-brand-600" />
              <h2 className="font-semibold text-stone-900">Shipping To</h2>
            </div>
            <p className="text-sm text-stone-600">
              {order.shippingName}
              <br />
              {order.shippingLine1}
              {order.shippingLine2 && <>, {order.shippingLine2}</>}
              <br />
              {order.shippingCity}, {order.shippingState} {order.shippingZip}
              <br />
              {order.shippingCountry}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href={`/track?number=${order.trackingNumber}`}
              className="flex items-center justify-center gap-2 bg-brand-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-brand-700 transition-colors"
            >
              Track Your Order <ArrowRight size={16} />
            </Link>
            <Link
              href="/shop"
              className="flex items-center justify-center gap-2 bg-stone-100 text-stone-700 font-semibold px-6 py-3 rounded-xl hover:bg-stone-200 transition-colors"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
