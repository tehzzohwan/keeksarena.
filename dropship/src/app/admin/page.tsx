import { getProfitReport, getOrders } from "@/lib/actions/orders";
import { getProducts } from "@/lib/actions/products";
import { formatPrice } from "@/lib/utils";
import { TrendingUp, ShoppingBag, Package, DollarSign, ArrowRight } from "lucide-react";
import Link from "next/link";

export const metadata = { title: "Dashboard — keeksrena Admin" };

const STATUS_COLORS: Record<string, { bg: string; text: string }> = {
  PENDING:          { bg: "#FEF9C3", text: "#854D0E" },
  PROCESSING:       { bg: "#DBEAFE", text: "#1E40AF" },
  SUPPLIER_SHIPPED: { bg: "#EDE9FE", text: "#5B21B6" },
  DELIVERED:        { bg: "#DCFCE7", text: "#15803D" },
  CANCELLED:        { bg: "#FEE2E2", text: "#DC2626" },
  REFUNDED:         { bg: "#F3F4F6", text: "#6B7280" },
};

export default async function AdminDashboard() {
  const [report, orders, products] = await Promise.all([
    getProfitReport(),
    getOrders(),
    getProducts({ active: undefined }),
  ]);

  const recentOrders = orders.slice(0, 6);

  const stats = [
    {
      label: "Total Revenue",
      value: formatPrice(report.totalRevenue),
      icon: DollarSign,
      gradient: "linear-gradient(135deg, #3B82F6 0%, #1D4ED8 100%)",
      sub: `${report.orderCount} orders`,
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
        <p className="text-gray-500 mt-1 text-sm">Welcome back! Here's your keeksrena overview.</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
        {stats.map((stat, i) => (
          <div key={stat.label}
            className="rounded-3xl p-6 text-white animate-fade-up opacity-0-init"
            style={{
              background: stat.gradient,
              animationDelay: `${i * 80}ms`,
              animationFillMode: "forwards",
              boxShadow: "0 8px 32px rgba(0,0,0,0.12)",
            }}>
            <div className="flex items-start justify-between mb-4">
              <div className="w-11 h-11 rounded-2xl flex items-center justify-center bg-white/20">
                <stat.icon size={20} className="text-white" />
              </div>
            </div>
            <p className="text-3xl font-black mb-1" style={{ fontFamily: "var(--font-display)" }}>
              {stat.value}
            </p>
            <p className="font-semibold text-sm text-white/90">{stat.label}</p>
            <p className="text-xs text-white/60 mt-0.5">{stat.sub}</p>
          </div>
        ))}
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
              <div key={order.id} className="flex items-center gap-4 px-6 py-4 hover:bg-gray-50/50 transition-colors">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-gray-900 truncate" style={{ fontFamily: "var(--font-display)" }}>
                    {order.customerName}
                  </p>
                  <p className="text-xs text-gray-400 font-mono">{order.id.slice(0, 14)}…</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-sm font-black" style={{ fontFamily: "var(--font-display)", color: "var(--forest-green)" }}>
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
