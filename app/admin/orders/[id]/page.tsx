import { deleteOrderAction, updateOrderAction } from "@/app/actions/admin";
import { StockError } from "@/components/admin/StockError";
import { getOrder } from "@/lib/db";
import { formatPkr } from "@/lib/format";
import { notFound, redirect } from "next/navigation";

export default async function OrderDetail({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  const [{ id }, { error }] = await Promise.all([params, searchParams]);
  const order = await getOrder(id);
  if (!order) notFound();

  return (
    <div className="max-w-3xl">
      <p className="label">ORDER</p>
      <h1 className="display-section mt-2">{order.orderNumber}</h1>
      {error === "stock" && (
        <div className="mt-6">
          <StockError />
        </div>
      )}
      <div className="mt-8 space-y-2 bg-paper p-6 text-sm">
        <p>
          <strong>{order.fullName}</strong> · {order.phone}
        </p>
        <p>{order.email}</p>
        <p>
          {order.address}, {order.city} {order.postalCode}
        </p>
        {order.instructions && <p className="text-mute">{order.instructions}</p>}
        <p className="pt-2 uppercase">
          {order.paymentMethod} · {order.status}
        </p>
      </div>
      <ul className="mt-6 bg-paper p-6 text-sm">
        {order.items.map((i) => (
          <li key={`${i.productId}-${i.size}`} className="flex justify-between border-b border-line py-3">
            <span>
              {i.name} · {i.color}/{i.size} × {i.quantity}
            </span>
            <span>{formatPkr(i.price * i.quantity)}</span>
          </li>
        ))}
        <li className="flex justify-between pt-4 font-medium">
          <span>Total</span>
          <span>{formatPkr(order.total)}</span>
        </li>
      </ul>
      <form action={updateOrderAction} className="mt-6 flex gap-3">
        <input type="hidden" name="id" value={order.id} />
        <input type="hidden" name="returnTo" value={`/admin/orders/${order.id}`} />
        <select name="status" defaultValue={order.status} className="border border-line bg-paper px-3 py-2">
          {["pending", "confirmed", "shipped", "delivered", "cancelled"].map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
        <button className="bg-ink px-5 py-2 text-[11px] tracking-[0.16em] text-white">UPDATE</button>
      </form>
      <form
        className="mt-4"
        action={async (fd) => {
          "use server";
          await deleteOrderAction(fd);
          redirect("/admin/orders");
        }}
      >
        <input type="hidden" name="id" value={order.id} />
        <button className="text-[11px] tracking-[0.16em] text-mute">DELETE ORDER</button>
      </form>
    </div>
  );
}
