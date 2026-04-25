export const dynamic = "force-dynamic";
import { getProfitReport, getOrders } from "@/lib/actions/orders";
import { formatPrice } from "@/lib/utils";
import { TrendingUp, DollarSign, ShoppingBag, Package, BarChart3 } from "lucide-react";

export const metadata = { title: "Reports — Admin" };

export default async function AdminReportsPage() {
  const [report, orders] = await Promise.all([getProfitReport(), getOrders()]);

  // Group by month
  const monthlyData: Record<
    string,
    { revenue: number; cost: number; profit: number; count: number }
  > = {};
  for (const order of orders) {
    const key = new Date(order.createdAt).toLocaleDateString("en-US", {
      month: "short",
      year: "numeric",
    });
    if (!monthlyData[key]) monthlyData[key] = { revenue: 0, cost: 0, profit: 0, count: 0 };
    monthlyData[key].revenue += order.totalRetail;
    monthlyData[key].cost += order.totalSupplier;
    monthlyData[key].profit += order.totalProfit;
    monthlyData[key].count++;
  }

  const months = Object.entries(monthlyData).slice(-6);

  const cards = [
    {
      label: "Total Revenue",
      value: formatPrice(report.totalRevenue),
      icon: DollarSign,
      color: "text-blue-600",
      bg: "bg-blue-50",
      note: `${report.orderCount} paid orders`,
    },
    {
      label: "Total Profit",
      value: formatPrice(report.totalProfit),
      icon: TrendingUp,
      color: "text-green-600",
      bg: "bg-green-50",
      note: `${report.profitMargin}% avg margin`,
    },
    {
      label: "Supplier Cost",
      value: formatPrice(report.totalSupplierCost),
      icon: Package,
      color: "text-amber-600",
      bg: "bg-amber-50",
      note: "Total paid to suppliers",
    },
    {
      label: "Avg Order Value",
      value: formatPrice(report.avgOrderValue),
      icon: ShoppingBag,
      color: "text-purple-600",
      bg: "bg-purple-50",
      note: "Per paid order",
    },
  ];

  const maxRevenue = Math.max(...months.map(([, d]) => d.revenue), 1);

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold text-stone-900">
          Profit Reports
        </h1>
        <p className="text-stone-500 mt-1">Your drop-shipping financial overview.</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
        {cards.map((card) => (
          <div
            key={card.label}
            className="bg-white rounded-2xl border border-stone-100 shadow-sm p-6"
          >
            <div className={`w-11 h-11 rounded-2xl flex items-center justify-center mb-4 ${card.bg}`}>
              <card.icon size={22} className={card.color} />
            </div>
            <p className="text-2xl font-bold text-stone-900">{card.value}</p>
            <p className="text-sm font-medium text-stone-600 mt-0.5">{card.label}</p>
            <p className="text-xs text-stone-400 mt-1">{card.note}</p>
          </div>
        ))}
      </div>

      {/* Profit Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-6">
          <div className="flex items-center gap-2 mb-4">
            <BarChart3 size={18} className="text-brand-600" />
            <h2 className="font-semibold text-stone-900">Revenue Breakdown</h2>
          </div>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-1.5">
                <span className="text-stone-600">Revenue</span>
                <span className="font-bold text-stone-900">
                  {formatPrice(report.totalRevenue)}
                </span>
              </div>
              <div className="h-2 bg-stone-100 rounded-full overflow-hidden">
                <div className="h-full bg-blue-500 rounded-full" style={{ width: "100%" }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1.5">
                <span className="text-stone-600">Supplier Cost</span>
                <span className="font-bold text-red-600">
                  −{formatPrice(report.totalSupplierCost)}
                </span>
              </div>
              <div className="h-2 bg-stone-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-red-400 rounded-full"
                  style={{
                    width: report.totalRevenue
                      ? `${(report.totalSupplierCost / report.totalRevenue) * 100}%`
                      : "0%",
                  }}
                />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1.5">
                <span className="text-stone-600">Net Profit</span>
                <span className="font-bold text-green-600">
                  {formatPrice(report.totalProfit)}
                </span>
              </div>
              <div className="h-2 bg-stone-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-green-500 rounded-full"
                  style={{
                    width: report.totalRevenue
                      ? `${(report.totalProfit / report.totalRevenue) * 100}%`
                      : "0%",
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Monthly chart (visual bar chart) */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-stone-100 shadow-sm p-6">
          <h2 className="font-semibold text-stone-900 mb-6">Monthly Revenue</h2>
          {months.length === 0 ? (
            <p className="text-stone-400 text-sm text-center py-8">
              No data yet.
            </p>
          ) : (
            <div className="flex items-end gap-3 h-40">
              {months.map(([month, data]) => (
                <div key={month} className="flex-1 flex flex-col items-center gap-1">
                  <span className="text-xs font-bold text-green-600">
                    +{formatPrice(data.profit)}
                  </span>
                  <div className="w-full flex gap-0.5 items-end">
                    <div
                      className="flex-1 bg-blue-100 rounded-t-lg transition-all"
                      style={{
                        height: `${(data.revenue / maxRevenue) * 120}px`,
                        minHeight: "4px",
                      }}
                      title={`Revenue: ${formatPrice(data.revenue)}`}
                    />
                    <div
                      className="flex-1 bg-green-400 rounded-t-lg transition-all"
                      style={{
                        height: `${(data.profit / maxRevenue) * 120}px`,
                        minHeight: "4px",
                      }}
                      title={`Profit: ${formatPrice(data.profit)}`}
                    />
                  </div>
                  <span className="text-xs text-stone-400">{month}</span>
                </div>
              ))}
            </div>
          )}

          <div className="flex gap-4 mt-4">
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-sm bg-blue-100" />
              <span className="text-xs text-stone-500">Revenue</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-sm bg-green-400" />
              <span className="text-xs text-stone-500">Profit</span>
            </div>
          </div>
        </div>
      </div>

      {/* Per-Order Breakdown */}
      <div className="bg-white rounded-2xl border border-stone-100 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-stone-50">
          <h2 className="font-semibold text-stone-900">Order Profitability</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-stone-50/50 border-b border-stone-50">
                {["Date", "Customer", "Revenue", "Supplier Cost", "Profit", "Margin"].map(
                  (h) => (
                    <th
                      key={h}
                      className="text-left px-5 py-3 text-xs font-semibold text-stone-500 uppercase tracking-wider"
                    >
                      {h}
                    </th>
                  )
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-50">
              {orders.slice(0, 20).map((order) => {
                const margin = order.totalRetail
                  ? Math.round((order.totalProfit / order.totalRetail) * 100)
                  : 0;
                return (
                  <tr key={order.id} className="hover:bg-stone-50/30 transition-colors">
                    <td className="px-5 py-3 text-stone-400 text-xs">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-5 py-3 font-medium text-stone-800">
                      {order.customerName}
                    </td>
                    <td className="px-5 py-3 font-semibold text-stone-900">
                      {formatPrice(order.totalRetail)}
                    </td>
                    <td className="px-5 py-3 text-stone-500">
                      {formatPrice(order.totalSupplier)}
                    </td>
                    <td className="px-5 py-3 font-bold text-green-600">
                      +{formatPrice(order.totalProfit)}
                    </td>
                    <td className="px-5 py-3">
                      <span className="bg-green-50 text-green-700 text-xs font-semibold px-2 py-0.5 rounded-full">
                        {margin}%
                      </span>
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
