import Image from "next/image";
import Link from "next/link";
import { deleteProductAction } from "@/app/actions/admin";
import { getProducts } from "@/lib/db";
import { formatPkr } from "@/lib/format";

export default async function AdminProducts() {
  const products = await getProducts({ includeUnpublished: true });
  return (
    <div>
      <div className="mb-8 flex items-end justify-between">
        <div>
          <p className="label">CATALOG</p>
          <h1 className="display-section mt-2">PRODUCTS.</h1>
        </div>
        <Link href="/admin/products/new" className="bg-ink px-5 py-3 text-[11px] tracking-[0.16em] text-white">
          ADD PRODUCT
        </Link>
      </div>
      <div className="overflow-x-auto bg-paper">
        <table className="w-full text-left text-sm">
          <thead className="text-[11px] tracking-[0.14em] text-mute">
            <tr className="border-b border-line">
              <th className="p-4">Piece</th>
              <th className="p-4">Price</th>
              <th className="p-4">Qty</th>
              <th className="p-4">Badge</th>
              <th className="p-4">Status</th>
              <th className="p-4" />
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} className="border-b border-line">
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="relative h-14 w-11 bg-mist">
                      {p.images[0] && (
                        <Image src={p.images[0].url} alt="" fill className="object-cover" sizes="44px" />
                      )}
                    </div>
                    <div>
                      <Link href={`/admin/products/${p.id}`} className="font-medium hover:underline">
                        {p.name}
                      </Link>
                      <p className="text-[11px] text-mute">{p.slug}</p>
                    </div>
                  </div>
                </td>
                <td className="p-4">{formatPkr(p.price)}</td>
                <td className="p-4">{p.quantity}</td>
                <td className="p-4">{p.badge || "—"}</td>
                <td className="p-4">{p.published ? "Live" : "Draft"}</td>
                <td className="p-4 text-right">
                  <div className="flex justify-end gap-3">
                    <Link href={`/admin/products/${p.id}`} className="text-[11px] tracking-[0.12em]">
                      EDIT
                    </Link>
                    <form action={deleteProductAction}>
                      <input type="hidden" name="id" value={p.id} />
                      <button className="text-[11px] tracking-[0.12em] text-mute">DELETE</button>
                    </form>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
