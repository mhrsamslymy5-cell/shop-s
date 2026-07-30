import { notFound } from "next/navigation";
import db from "@/lib/db";
import { rowToProduct, formatToman } from "@/lib/utils";
import ProductGallery from "@/components/ProductGallery";
import AddToCartForm from "@/components/AddToCartForm";
import ProductCard from "@/components/ProductCard";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

function getProduct(slug: string) {
  let decodedSlug = slug;

  try {
    decodedSlug = decodeURIComponent(slug);
  } catch {
    decodedSlug = slug;
  }

  const row = db
    .prepare("SELECT * FROM products WHERE slug = ?")
    .get(decodedSlug) as any;

  return row ? rowToProduct(row) : null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);

  if (!product) return {};

  return {
    title: product.name,
    description: product.description?.slice(0, 150) || product.name,
    openGraph: {
      images: product.images?.slice(0, 1) || [],
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);

  if (!product) {
    notFound();
  }

  const related = (
    db
      .prepare(
        "SELECT * FROM products WHERE category = ? AND id != ? LIMIT 4"
      )
      .all(product.category, product.id) as any[]
  ).map(rowToProduct);

  const discountPercent =
    product.discountPrice != null
      ? Math.round(
          100 - (product.discountPrice / product.price) * 100
        )
      : null;

  return (
    <div className="container-x py-10">
      <div className="grid gap-10 lg:grid-cols-2">
        <ProductGallery
          images={product.images}
          name={product.name}
        />

        <div>
          {product.brand && (
            <div className="text-sm text-gold">{product.brand}</div>
          )}

          <h1 className="mt-1 text-2xl font-extrabold">
            {product.name}
          </h1>

          <div className="mt-4 flex items-center gap-3">
            {product.discountPrice != null ? (
              <>
                <span className="text-2xl font-extrabold text-gold">
                  {formatToman(product.discountPrice)}
                </span>

                <span className="text-base text-black/40 line-through dark:text-white/40">
                  {formatToman(product.price)}
                </span>

                {discountPercent != null && (
                  <span className="rounded-full bg-red-600 px-2 py-1 text-xs font-bold text-white">
                    {discountPercent}٪ تخفیف
                  </span>
                )}
              </>
            ) : (
              <span className="text-2xl font-extrabold">
                {formatToman(product.price)}
              </span>
            )}
          </div>

          {product.description && (
            <p className="mt-4 text-sm leading-7 text-black/70 dark:text-white/70">
              {product.description}
            </p>
          )}

          <div className="mt-6">
            <AddToCartForm product={product} />
          </div>

          {product.specs.length > 0 && (
            <div className="mt-8">
              <h3 className="mb-3 font-bold">جدول مشخصات</h3>

              <table className="w-full overflow-hidden rounded-xl border border-black/10 text-sm dark:border-white/10">
                <tbody>
                  {product.specs.map((s, i) => (
                    <tr
                      key={i}
                      className="border-t border-black/5 first:border-t-0 dark:border-white/10"
                    >
                      <td className="w-1/3 bg-neutral-50 p-3 font-medium dark:bg-neutral-900">
                        {s.label}
                      </td>
                      <td className="p-3">{s.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-6 text-xl font-extrabold">
            محصولات مشابه
          </h2>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}