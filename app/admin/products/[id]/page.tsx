import { ProductForm } from "@/components/admin/ProductForm";
import { getProduct } from "@/lib/db";
import { notFound } from "next/navigation";

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await getProduct(id);
  if (!product) notFound();
  return (
    <div>
      <p className="label">CATALOG</p>
      <h1 className="display-section mb-8 mt-2">EDIT PRODUCT.</h1>
      <ProductForm product={product} />
    </div>
  );
}
