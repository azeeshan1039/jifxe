import Link from "next/link";
import { getPages } from "@/lib/db";

export default async function AdminPages() {
  const pages = await getPages();
  return (
    <div>
      <p className="label">CONTENT</p>
      <h1 className="display-section mb-8 mt-2">PAGES.</h1>
      <div className="bg-paper">
        {pages.map((p) => (
          <Link
            key={p.slug}
            href={`/admin/pages/${p.slug}`}
            className="flex items-center justify-between border-b border-line px-6 py-5 hover:bg-mist"
          >
            <span>
              <span className="block font-medium">{p.title}</span>
              <span className="text-[12px] text-mute">/{p.slug}</span>
            </span>
            <span className="text-[11px] tracking-[0.14em]">EDIT</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
