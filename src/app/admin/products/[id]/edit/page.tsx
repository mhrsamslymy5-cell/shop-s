import { notFound } from "next/navigation";
import db from "@/lib/db";
import { rowToProduct } from "@/lib/utils";
import ProductForm from "@/components/ProductForm";

export const dynamic = "force-dynamic";

export default async function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const row = db.prepare("SELECT * FROM products WHERE id = ?").get(Number(id)) as any;
  if (!row) notFound();
  const product = rowToProduct(row);

  return (
    <div>
      <h1 className="mb-6 text-2xl font-extrabold">ویرایش محصول</h1>
      <ProductForm initial={product} />
    </div>
  );
}
