import { deleteOrderAction, updateOrderAction } from "@/app/actions/admin";
import { OrderDetailsModal } from "@/components/admin/OrderDetailsModal";
import { StockError } from "@/components/admin/StockError";
import { getOrders } from "@/lib/db";
import { formatDate, formatPkr } from "@/lib/format";

const statuses = ["pending", "confirmed", "shipped", "delivered", "cancelled"] as const;

export default async function AdminOrders({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const [{ error }, orders] = await Promise.all([searchParams, getOrders()]);
  return (
    <div>
      <p className="label">SALES</p>
      <h1 className="display-section mb-8 mt-2">ORDERS.</h1>
      {error === "stock" && <StockError />}
      <div className="overflow-x-auto bg-paper">
        <table className="w-full text-left text-sm">
          <thead className="text-[11px] tracking-[0.14em] text-mute">
            <tr className="border-b border-line">
              <th className="p-4">Order</th>
              <th className="p-4">Customer</th>
              <th className="p-4">Total</th>
              <th className="p-4">Pay</th>
              <th className="p-4">Status</th>
              <th className="p-4" />
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id} className="border-b border-line">
                <td className="p-4">
                  <p>{o.orderNumber}</p>
                  <p className="text-[11px] text-mute">{formatDate(o.createdAt)}</p>
                </td>
                <td className="p-4">
                  {o.fullName}
                  <p className="text-[11px] text-mute">{o.phone}</p>
                </td>
                <td className="p-4">{formatPkr(o.total)}</td>
                <td className="p-4 uppercase">{o.paymentMethod === "cod" ? "COD" : "Online"}</td>
                <td className="p-4">
                  <form action={updateOrderAction} className="flex items-center gap-2">
                    <input type="hidden" name="id" value={o.id} />
                    <input type="hidden" name="returnTo" value="/admin/orders" />
                    <select
                      name="status"
                      defaultValue={o.status}
                      className="border border-line bg-transparent px-2 py-1 text-sm"
                    >
                      {statuses.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                    <button className="text-[10px] tracking-[0.12em]">SAVE</button>
                  </form>
                </td>
                <td className="p-4 text-right">
                  <div className="flex items-center justify-end gap-3">
                    <OrderDetailsModal order={o} />
                    <form action={deleteOrderAction}>
                      <input type="hidden" name="id" value={o.id} />
                      <button className="text-[11px] tracking-[0.12em] text-mute">DELETE</button>
                    </form>
                  </div>
                </td>
              </tr>
            ))}
            {orders.length === 0 && (
              <tr>
                <td className="p-8 text-mute" colSpan={6}>
                  No orders yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
