import { getProfitReport, getOrders } from "@/lib/actions/orders";
import { getProducts } from "@/lib/actions/products";
import { formatPrice } from "@/lib/utils";
import { TrendingUp, ShoppingBag, Package, DollarSign, ArrowRight } from "lucide-react";
import Link from "next/link";

export const metadata = { title: "Admin Dashboard" };

export default async function AdminDashboard() {
  const [report, orders, products] = await Promise.all([
    getProfitReport(),
    getOrders(),
    getProducts({ active: undefined }),
  ]);

  const recentOrders = orders.slice(0, 5);

  const stats = [
    {
      label: "Total Revenue",
      value: formatPrice(report.totalRevenue),
      icon: DollarSign,
      color: "text-blue-600",
      bg: "bg-blue-50",
      sub: `${report.orderCount} orders`,
    },
    {
      label: "Total Profit",
      value: formatPrice(report.totalProfit),
      icon: TrendingUp,
      color: "text-green-600",
      bg: "bg-green-50",
      sub: `${report.profitMargin}% margin`,
    },
    {
      label: "Supplier Cost",
      value: formatPrice(report.totalSupplierCost),
      icon: Package,
      color: "text-amber-600",
      bg: "bg-amber-50",
      sub: `Avg order: ${formatPrice(report.avgOrderValue)}`,
    },
    {
      label: "Active Products",
      value: products.filter((p) => p.isActive).length.toString(),
      icon: ShoppingBag,
      color: "text-purple-600",
      bg: "bg-purple-50",
      sub: `${products.length} total`,
    },
  ];

  const STATUS_COLORS: Record<string, string> = {
    PENDING: "bg-yellow-50 text-yellow-700",
    PROCESSING: "bg-blue-50 text-blue-700",
    SUPPLIER_SHIPPED: "bg-indigo-50 text-indigo-700",
    DELIVERED: "bg-green-50 text-green-700",
    CANCELLED: "bg-red-50 text-red-700",
    REFUNDED: "bg-stone-50 text-stone-600",
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold text-stone-900">Dashboard</h1>
        <p className="text-stone-500 mt-1">Your drop-shipping overview.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="bg-white rounded-2xl border border-stone-100 shadow-sm p-5"
          >
            <div className="flex items-start justify-between mb-3">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${stat.bg}`}>
                <stat.icon size={20} className={stat.color} />
              </div>
            </div>
            <p className="text-2xl font-bold text-stone-900">{stat.value}</p>
            <p className="text-sm font-medium text-stone-600 mt-0.5">{stat.label}</p>
            <p className="text-xs text-stone-400 mt-1">{stat.sub}</p>
          </div>
        ))}
      </div>

      {/* Recent Orders */}
      <div className="bg-white rounded-2xl border border-stone-100 shadow-sm">
        <div className="flex items-center justify-between px-6 py-4 border-b border-stone-50">
          <h2 className="font-semibold text-stone-900">Recent Orders</h2>
          <Link
            href="/admin/orders"
            className="text-brand-600 text-sm font-medium hover:underline flex items-center gap-1"
          >
            View all <ArrowRight size={14} />
          </Link>
        </div>

        <div className="divide-y divide-stone-50">
          {recentOrders.length === 0 && (
            <p className="text-stone-400 text-sm text-center py-10">
              No orders yet.
            </p>
          )}
          {recentOrders.map((order) => (
            <div key={order.id} className="flex items-center gap-4 px-6 py-4">
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-stone-900 truncate">
                  {order.customerName}
                </p>
                <p className="text-xs text-stone-400 font-mono">
                  {order.id.slice(0, 16)}…
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold text-stone-900">
                  {formatPrice(order.totalRetail)}
                </p>
                <p className="text-xs text-green-600 font-medium">
                  +{formatPrice(order.totalProfit)} profit
                </p>
              </div>
              <span
                className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                  STATUS_COLORS[order.status] ?? "bg-stone-50 text-stone-600"
                }`}
              >
                {order.status.replace("_", " ")}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
