import { saveProductAction } from "@/app/actions/admin";
import { ImageUpload } from "@/components/admin/ImageUpload";
import { DEFAULT_CARE, DEFAULT_SHIPPING_NOTE } from "@/lib/catalog-defaults";
import type { Product } from "@/lib/types";
import { redirect } from "next/navigation";

export function ProductForm({ product }: { product?: Product }) {
  return (
    <form
      className="max-w-3xl space-y-6 bg-paper p-6 md:p-8"
      action={async (fd) => {
        "use server";
        await saveProductAction(fd);
        redirect("/admin/products");
      }}
    >
      <input type="hidden" name="id" defaultValue={product?.id} />
      <input type="hidden" name="createdAt" defaultValue={product?.createdAt} />
      <Field name="name" label="NAME" defaultValue={product?.name} required />
      <Field name="slug" label="SLUG" defaultValue={product?.slug} />
      <Field name="price" label="PRICE (PKR)" type="number" defaultValue={product?.price ?? 0} required />
      <Field name="quantity" label="QUANTITY" type="number" min={0} defaultValue={product?.quantity ?? 0} required />
      <label className="block">
        <span className="text-[11px] tracking-[0.16em] text-mute">BADGE</span>
        <select name="badge" defaultValue={product?.badge ?? ""} className="mt-2 w-full border border-line px-3 py-3">
          <option value="">None</option>
          <option>Bestseller</option>
          <option>New</option>
          <option>Limited</option>
        </select>
      </label>
      <Field name="category" label="CATEGORY" defaultValue={product?.category ?? "Coats & Cardigans"} />
      <label className="block">
        <span className="text-[11px] tracking-[0.16em] text-mute">DESCRIPTION</span>
        <textarea name="description" rows={3} defaultValue={product?.description} className="mt-2 w-full border border-line px-3 py-3" />
      </label>
      <Field name="material" label="MATERIAL" defaultValue={product?.material} />
      <Field name="fit" label="SIZE & FIT" defaultValue={product?.fit} />
      <Field name="care" label="CARE" defaultValue={product?.care || DEFAULT_CARE} />
      <Field name="shippingNote" label="SHIPPING & RETURNS" defaultValue={product?.shippingNote || DEFAULT_SHIPPING_NOTE} />
      <Field
        name="colors"
        label="COLORS (Name:#hex, comma separated)"
        defaultValue={product?.colors.map((c) => `${c.name}:${c.hex}`).join(", ")}
      />
      <Field name="sizes" label="SIZES (comma separated)" defaultValue={product?.sizes.join(", ")} />
      <ImageUpload defaultUrls={product?.images.map((i) => i.url) ?? []} />
      <div className="flex flex-wrap gap-6 text-sm">
        <label className="flex items-center gap-2">
          <input type="checkbox" name="featured" defaultChecked={product?.featured} /> Featured
        </label>
        <label className="flex items-center gap-2">
          <input type="checkbox" name="isNew" defaultChecked={product?.isNew} /> New arrival
        </label>
        <label className="flex items-center gap-2">
          <input type="checkbox" name="published" defaultChecked={product?.published ?? true} /> Published
        </label>
      </div>
      <button className="bg-ink px-8 py-3 text-[11px] tracking-[0.18em] text-white">SAVE PRODUCT</button>
    </form>
  );
}

function Field({
  name,
  label,
  defaultValue,
  type = "text",
  required,
  min,
}: {
  name: string;
  label: string;
  defaultValue?: string | number;
  type?: string;
  required?: boolean;
  min?: number;
}) {
  return (
    <label className="block">
      <span className="text-[11px] tracking-[0.16em] text-mute">{label}</span>
      <input
        name={name}
        type={type}
        required={required}
        min={min}
        defaultValue={defaultValue}
        className="mt-2 w-full border border-line px-3 py-3"
      />
    </label>
  );
}
