import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";
import { isAdmin } from "@/lib/admin-auth";

const links = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/products", label: "Products" },
  { href: "/admin/orders", label: "Orders" },
  { href: "/admin/reviews", label: "Reviews" },
  { href: "/admin/pages", label: "Pages" },
  { href: "/admin/subscribers", label: "Subscribers" },
  { href: "/admin/settings", label: "Settings" },
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const ok = await isAdmin();
  if (!ok) return children;

  return (
    <div className="min-h-screen bg-mist">
      <aside className="fixed inset-y-0 left-0 hidden w-56 border-r border-line bg-paper md:block">
        <div className="px-6 py-6">
          <BrandLogo href="/admin" size="sm" />
        </div>
        <nav className="flex flex-col px-3 text-[13px]">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="px-3 py-2 hover:bg-mist">
              {l.label}
            </Link>
          ))}
        </nav>
        <form className="absolute bottom-6 left-0 w-full px-6" action="/api/admin/logout" method="post">
          <button className="text-[11px] tracking-[0.16em] text-mute">SIGN OUT</button>
        </form>
      </aside>
      <div className="md:pl-56">
        <header className="flex items-center justify-between border-b border-line bg-paper px-4 py-4 md:hidden">
          <span className="font-display tracking-[0.2em]">JIFXE ADMIN</span>
          <div className="flex items-center gap-4">
            <Link href="/" className="text-[11px] tracking-[0.14em]">
              VIEW SITE
            </Link>
            <form action="/api/admin/logout" method="post">
              <button className="text-[11px] tracking-[0.14em] text-mute">SIGN OUT</button>
            </form>
          </div>
        </header>
        <div className="flex gap-3 overflow-x-auto border-b border-line bg-paper px-4 py-3 text-[12px] md:hidden">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="whitespace-nowrap">
              {l.label}
            </Link>
          ))}
        </div>
        <div className="p-4 md:p-10">{children}</div>
      </div>
    </div>
  );
}
