import { getProfitReport, getOrders } from "@/lib/actions/orders";
import { getProducts } from "@/lib/actions/products";
import { formatPrice } from "@/lib/utils";
import { TrendingUp, ShoppingBag, Package, DollarSign, ArrowRight, Users } from "lucide-react";
import Link from "next/link";
import RevenuePeakChart from "@/components/admin/RevenuePeakChart";
import { Suspense } from "react";

export const metadata = { title: "Dashboard — keeksarena Admin" };
export const dynamic = "force-dynamic";

const STATUS_COLORS: Record<string, { bg: string; text: string }> = {
  PENDING:          { bg: "#FEF9C3", text: "#854D0E" },
  PROCESSING:       { bg: "#DBEAFE", text: "#1E40AF" },
  SUPPLIER_SHIPPED: { bg: "#EDE9FE", text: "#5B21B6" },
  DELIVERED:        { bg: "#DCFCE7", text: "#15803D" },
  CANCELLED:        { bg: "#FEE2E2", text: "#DC2626" },
  REFUNDED:         { bg: "#F3F4F6", text: "#6B7280" },
};

async function DashboardContent() {
  const [report, orders, products] = await Promise.all([
    getProfitReport(),
    getOrders(),
    getProducts({ active: undefined }),
  ]);

  const recentOrders = orders.slice(0, 6);

  // Build monthly chart data (last 6 months)
  const monthMap: Record<string, { revenue: number; profit: number; count: number }> = {};
  for (const order of orders) {
    const key = new Date(order.createdAt).toLocaleDateString("en-US", { month: "short", year: "2-digit" });
    if (!monthMap[key]) monthMap[key] = { revenue: 0, profit: 0, count: 0 };
    monthMap[key].revenue += order.totalRetail;
    monthMap[key].profit += order.totalProfit;
    monthMap[key].count++;
  }
  const chartData = Object.entries(monthMap)
    .slice(-6)
    .map(([label, d]) => ({ label, revenue: d.revenue, profit: d.profit }));

  // Category breakdown
  const catMap: Record<string, number> = {};
  for (const order of orders) {
    for (const item of order.items) {
      const cat = item.product?.category ?? "Unknown";
      catMap[cat] = (catMap[cat] ?? 0) + item.retailPrice * item.quantity;
    }
  }
  const topCats = Object.entries(catMap).sort((a, b) => b[1] - a[1]).slice(0, 5);
  const maxCatVal = Math.max(...topCats.map(([, v]) => v), 1);

  const stats = [
    {
      label: "Total Revenue",
      value: formatPrice(report.totalRevenue),
      icon: DollarSign,
      gradient: "linear-gradient(135deg, #3B82F6 0%, #1D4ED8 100%)",
      sub: `${report.orderCount} paid orders`,
    },
    {
      label: "Net Profit",
      value: formatPrice(report.totalProfit),
      icon: TrendingUp,
      gradient: "linear-gradient(135deg, #22C55E 0%, #15803D 100%)",
      sub: `${report.profitMargin}% margin`,
    },
    {
      label: "Supplier Cost",
      value: formatPrice(report.totalSupplierCost),
      icon: Package,
      gradient: "linear-gradient(135deg, #F97316 0%, #C2410C 100%)",
      sub: `Avg order: ${formatPrice(report.avgOrderValue)}`,
    },
    {
      label: "Active Products",
      value: products.filter((p) => p.isActive).length.toString(),
      icon: ShoppingBag,
      gradient: "linear-gradient(135deg, #A855F7 0%, #7C3AED 100%)",
      sub: `${products.length} total`,
    },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-black text-3xl text-gray-900" style={{ fontFamily: "var(--font-display)" }}>
          Dashboard
        </h1>
        <p className="text-gray-500 mt-1 text-sm">Welcome back! Here's your keeksarena overview.</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-6">
        {stats.map((stat, i) => (
          <div key={stat.label} className="rounded-3xl p-6 text-white"
            style={{
              background: stat.gradient,
              boxShadow: "0 8px 32px rgba(0,0,0,0.12)",
              animation: `fadeUp 0.5s ease-out ${i * 80}ms both`,
            }}>
            <div className="w-11 h-11 rounded-2xl flex items-center justify-center bg-white/20 mb-4">
              <stat.icon size={20} className="text-white" />
            </div>
            <p className="text-3xl font-black mb-1" style={{ fontFamily: "var(--font-display)" }}>
              {stat.value}
            </p>
            <p className="font-semibold text-sm text-white/90">{stat.label}</p>
            <p className="text-xs text-white/60 mt-0.5">{stat.sub}</p>
          </div>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Revenue peak chart */}
        <div className="lg:col-span-2 bg-white rounded-3xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-black text-lg text-gray-900" style={{ fontFamily: "var(--font-display)" }}>
              Revenue & Profit
            </h2>
            <Link href="/admin/reports"
              className="text-xs font-bold flex items-center gap-1 transition-all hover:gap-2"
              style={{ color: "var(--vibrant-orange)", fontFamily: "var(--font-display)" }}>
              Full report <ArrowRight size={12} />
            </Link>
          </div>
          <RevenuePeakChart data={chartData} />
        </div>

        {/* Top categories */}
        <div className="bg-white rounded-3xl shadow-sm p-6">
          <h2 className="font-black text-lg text-gray-900 mb-5" style={{ fontFamily: "var(--font-display)" }}>
            Top Categories
          </h2>
          {topCats.length === 0 ? (
            <div className="text-center py-8 text-gray-400 text-sm">No sales yet</div>
          ) : (
            <div className="space-y-4">
              {topCats.map(([cat, val]) => (
                <div key={cat}>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="font-semibold text-gray-700" style={{ fontFamily: "var(--font-display)" }}>
                      {cat}
                    </span>
                    <span className="font-bold" style={{ color: "var(--forest-green)", fontFamily: "var(--font-display)" }}>
                      {formatPrice(val)}
                    </span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full rounded-full transition-all duration-700"
                      style={{
                        width: `${(val / maxCatVal) * 100}%`,
                        background: "linear-gradient(90deg, var(--forest-green), var(--vibrant-orange))",
                      }} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Recent Orders */}
      <div className="bg-white rounded-3xl shadow-sm overflow-hidden">
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-50">
          <h2 className="font-black text-lg text-gray-900" style={{ fontFamily: "var(--font-display)" }}>
            Recent Orders
          </h2>
          <Link href="/admin/orders"
            className="flex items-center gap-1.5 text-sm font-bold transition-all hover:gap-2.5"
            style={{ color: "var(--vibrant-orange)", fontFamily: "var(--font-display)" }}>
            View all <ArrowRight size={14} />
          </Link>
        </div>

        <div className="divide-y divide-gray-50">
          {recentOrders.length === 0 && (
            <div className="text-center py-16">
              <div className="text-5xl mb-3">📭</div>
              <p className="text-gray-400 text-sm">No orders yet. Share your store!</p>
            </div>
          )}
          {recentOrders.map((order) => {
            const colors = STATUS_COLORS[order.status] ?? { bg: "#F3F4F6", text: "#6B7280" };
            return (
              <div key={order.id}
                className="flex items-center gap-4 px-6 py-4 hover:bg-gray-50/50 transition-colors">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: "rgba(12,81,63,0.08)" }}>
                  <Users size={16} style={{ color: "var(--forest-green)" }} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-gray-900 truncate"
                    style={{ fontFamily: "var(--font-display)" }}>
                    {order.customerName}
                  </p>
                  <p className="text-xs text-gray-400 font-mono">{order.id.slice(0, 14)}…</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-sm font-black"
                    style={{ fontFamily: "var(--font-display)", color: "var(--forest-green)" }}>
                    {formatPrice(order.totalRetail)}
                  </p>
                  <p className="text-xs text-green-600 font-semibold">
                    +{formatPrice(order.totalProfit)} profit
                  </p>
                </div>
                <span className="text-xs font-bold px-3 py-1.5 rounded-full shrink-0"
                  style={{ background: colors.bg, color: colors.text, fontFamily: "var(--font-display)" }}>
                  {order.status.replace("_", " ")}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

import DashboardSkeleton from "@/components/admin/DashboardSkeleton";

export default function AdminDashboard() {
  return (
    <Suspense fallback={<DashboardSkeleton />}>
      <DashboardContent />
    </Suspense>
  );
}
