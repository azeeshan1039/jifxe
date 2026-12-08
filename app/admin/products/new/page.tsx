import { ProductForm } from "@/components/admin/ProductForm";

export default function NewProductPage() {
  return (
    <div>
      <p className="label">CATALOG</p>
      <h1 className="display-section mb-8 mt-2">NEW PRODUCT.</h1>
      <ProductForm />
    </div>
  );
}
