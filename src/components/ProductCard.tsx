import Link from "next/link";
import Image from "next/image";
import { Product } from "@/lib/types";
import { formatToman } from "@/lib/utils";

export default function ProductCard({ product }: { product: Product }) {
  const discountPercent =
    product.discountPrice != null
      ? Math.round(100 - (product.discountPrice / product.price) * 100)
      : null;

  return (
    <Link href={`/products/${product.slug}`} className="card group overflow-hidden">
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-neutral-100 dark:bg-neutral-800">
        {product.images[0] && (
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(max-width:768px) 50vw, 25vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        )}
        <div className="absolute top-2 right-2 flex flex-col gap-1">
          {product.isNew && (
            <span className="rounded-full bg-ink px-2 py-1 text-[10px] font-bold text-white dark:bg-white dark:text-ink">
              جدید
            </span>
          )}
          {discountPercent && (
            <span className="rounded-full bg-red-600 px-2 py-1 text-[10px] font-bold text-white">
              ٪{discountPercent}-
            </span>
          )}
          {product.stock === 0 && (
            <span className="rounded-full bg-neutral-500 px-2 py-1 text-[10px] font-bold text-white">
              ناموجود
            </span>
          )}
        </div>
      </div>

      <div className="p-3">
        {product.brand && <div className="text-xs text-black/50 dark:text-white/50">{product.brand}</div>}
        <h3 className="line-clamp-2 text-sm font-semibold">{product.name}</h3>
        <div className="mt-2 flex items-center gap-2">
          {product.discountPrice ? (
            <>
              <span className="text-sm font-bold text-gold">{formatToman(product.discountPrice)}</span>
              <span className="text-xs text-black/40 line-through dark:text-white/40">
                {formatToman(product.price)}
              </span>
            </>
          ) : (
            <span className="text-sm font-bold">{formatToman(product.price)}</span>
          )}
        </div>
      </div>
    </Link>
  );
}
