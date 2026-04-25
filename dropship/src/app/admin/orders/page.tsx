export const dynamic = "force-dynamic";
import { getOrders, updateOrderStatus } from "@/lib/actions/orders";
import { formatPrice } from "@/lib/utils";
import { Package } from "lucide-react";

export const metadata = { title: "Orders — Admin" };

const STATUS_OPTIONS = [
  "PENDING",
  "PROCESSING",
  "SUPPLIER_SHIPPED",
  "DELIVERED",
  "CANCELLED",
  "REFUNDED",
];

const STATUS_COLORS: Record<string, string> = {
  PENDING: "bg-yellow-50 text-yellow-700",
  PROCESSING: "bg-blue-50 text-blue-700",
  SUPPLIER_SHIPPED: "bg-indigo-50 text-indigo-700",
  DELIVERED: "bg-green-50 text-green-700",
  CANCELLED: "bg-red-50 text-red-700",
  REFUNDED: "bg-stone-100 text-stone-500",
};

export default async function AdminOrdersPage() {
  const orders = await getOrders();

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold text-stone-900">Orders</h1>
        <p className="text-stone-500 mt-1">{orders.length} total orders</p>
      </div>

      {orders.length === 0 ? (
        <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-16 text-center">
          <Package size={48} className="text-stone-200 mx-auto mb-4" />
          <p className="text-stone-400 font-medium">No orders yet</p>
          <p className="text-stone-300 text-sm mt-1">
            Orders will appear here once customers complete checkout.
          </p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-stone-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-stone-50 bg-stone-50/50">
                  {[
                    "Order",
                    "Customer",
                    "Items",
                    "Revenue",
                    "Supplier Cost",
                    "Profit",
                    "Status",
                    "Date",
                  ].map((h) => (
                    <th
                      key={h}
                      className="text-left px-5 py-3.5 text-xs font-semibold text-stone-500 uppercase tracking-wider whitespace-nowrap"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-50">
                {orders.map((order) => (
                  <tr
                    key={order.id}
                    className="hover:bg-stone-50/50 transition-colors"
                  >
                    <td className="px-5 py-4">
                      <p className="font-mono text-xs text-stone-500">
                        {order.id.slice(0, 10)}…
                      </p>
                      {order.trackingNumber && (
                        <p className="font-mono text-xs text-brand-600 font-bold">
                          {order.trackingNumber}
                        </p>
                      )}
                    </td>
                    <td className="px-5 py-4">
                      <p className="font-medium text-stone-900 whitespace-nowrap">
                        {order.customerName}
                      </p>
                      <p className="text-xs text-stone-400">{order.customerEmail}</p>
                    </td>
                    <td className="px-5 py-4 text-stone-600">
                      {order.items.length}
                    </td>
                    <td className="px-5 py-4 font-semibold text-stone-900">
                      {formatPrice(order.totalRetail)}
                    </td>
                    <td className="px-5 py-4 text-stone-600">
                      {formatPrice(order.totalSupplier)}
                    </td>
                    <td className="px-5 py-4">
                      <span className="font-bold text-green-600">
                        +{formatPrice(order.totalProfit)}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <form
                        action={async (fd) => {
                          "use server";
                          await updateOrderStatus(order.id, fd.get("status") as string);
                        }}
                        className="flex items-center gap-2"
                      >
                        <select
                          name="status"
                          defaultValue={order.status}
                          className={`text-xs font-semibold px-2 py-1 rounded-full border-0 focus:ring-2 focus:ring-brand-500 cursor-pointer ${
                            STATUS_COLORS[order.status] ??
                            "bg-stone-50 text-stone-600"
                          }`}
                        >
                          {STATUS_OPTIONS.map((s) => (
                            <option key={s} value={s}>
                              {s.replace("_", " ")}
                            </option>
                          ))}
                        </select>
                        <button
                          type="submit"
                          className="text-xs bg-stone-100 hover:bg-stone-200 text-stone-600 px-2 py-1 rounded-lg transition-colors"
                        >
                          Save
                        </button>
                      </form>
                    </td>
                    <td className="px-5 py-4 text-stone-400 text-xs whitespace-nowrap">
                      {new Date(order.createdAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
