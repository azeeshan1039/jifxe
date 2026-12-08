import Link from "next/link";
import { getOrders, getProducts, getReviews, getSubscribers } from "@/lib/db";
import { formatPkr } from "@/lib/format";

export default async function AdminHome() {
  const [products, orders, reviews, subscribers] = await Promise.all([
    getProducts({ includeUnpublished: true }),
    getOrders(),
    getReviews({ includeUnpublished: true }),
    getSubscribers(),
  ]);
  const revenue = orders.reduce((n, o) => n + (o.status === "cancelled" ? 0 : o.total), 0);
  const pending = orders.filter((o) => o.status === "pending").length;

  const cards = [
    { label: "Products", value: products.length, href: "/admin/products" },
    { label: "Orders", value: orders.length, href: "/admin/orders" },
    { label: "Pending", value: pending, href: "/admin/orders" },
    { label: "Revenue", value: formatPkr(revenue), href: "/admin/orders" },
    { label: "Reviews", value: reviews.length, href: "/admin/reviews" },
    { label: "Subscribers", value: subscribers.length, href: "/admin/subscribers" },
  ];

  return (
    <div>
      <div className="mb-8 flex items-end justify-between">
        <div>
          <p className="label">DASHBOARD</p>
          <h1 className="display-section mt-2">OVERVIEW.</h1>
        </div>
        <Link href="/" className="hidden text-[11px] tracking-[0.16em] md:inline">
          VIEW SITE →
        </Link>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((c) => (
          <Link key={c.label} href={c.href} className="bg-paper p-6">
            <p className="text-[11px] tracking-[0.16em] text-mute">{c.label.toUpperCase()}</p>
            <p className="mt-3 font-display text-3xl font-light">{c.value}</p>
          </Link>
        ))}
      </div>
      <div className="mt-10 bg-paper p-6">
        <h2 className="text-[12px] tracking-[0.16em]">RECENT ORDERS</h2>
        <ul className="mt-4 divide-y divide-line">
          {orders.slice(0, 6).map((o) => (
            <li key={o.id} className="flex items-center justify-between py-3 text-sm">
              <Link href={`/admin/orders/${o.id}`} className="hover:underline">
                {o.orderNumber} · {o.fullName}
              </Link>
              <span className="text-mute">
                {o.status} · {formatPkr(o.total)}
              </span>
            </li>
          ))}
          {orders.length === 0 && <li className="py-6 text-sm text-mute">No orders yet.</li>}
        </ul>
      </div>
    </div>
  );
}
