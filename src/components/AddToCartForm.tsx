"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "./CartContext";
import { Product } from "@/lib/types";

export default function AddToCartForm({ product }: { product: Product }) {
  const { addItem } = useCart();
  const router = useRouter();
  const [color, setColor] = useState(product.colors[0] || "");
  const [size, setSize] = useState(product.sizes[0] || "");
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const price = product.discountPrice ?? product.price;
  const outOfStock = product.stock <= 0;

  function handleAdd() {
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.images[0] || "",
      price,
      color,
      size,
      qty,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  function handleBuyNow() {
    handleAdd();
    router.push("/cart");
  }

  return (
    <div className="space-y-5">
      {product.colors.length > 0 && (
        <div>
          <h4 className="mb-2 text-sm font-bold">رنگ</h4>
          <div className="flex flex-wrap gap-2">
            {product.colors.map((c) => (
              <button
                key={c}
                onClick={() => setColor(c)}
                className={`rounded-full border px-3 py-1.5 text-xs transition ${
                  color === c ? "border-gold bg-gold text-ink" : "border-black/10 dark:border-white/10"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      )}

      {product.sizes.length > 0 && (
        <div>
          <h4 className="mb-2 text-sm font-bold">سایز</h4>
          <div className="flex flex-wrap gap-2">
            {product.sizes.map((s) => (
              <button
                key={s}
                onClick={() => setSize(s)}
                className={`h-9 w-9 rounded-lg border text-xs transition ${
                  size === s ? "border-gold bg-gold text-ink" : "border-black/10 dark:border-white/10"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      <div>
        <h4 className="mb-2 text-sm font-bold">تعداد</h4>
        <div className="flex w-fit items-center rounded-xl border border-black/10 dark:border-white/10">
          <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="px-3 py-2">−</button>
          <span className="w-10 text-center">{qty}</span>
          <button onClick={() => setQty((q) => q + 1)} className="px-3 py-2">+</button>
        </div>
      </div>

      <div className="flex gap-3">
        <button disabled={outOfStock} onClick={handleAdd} className="btn-outline flex-1 disabled:opacity-40">
          {added ? "✓ افزوده شد" : "افزودن به سبد"}
        </button>
        <button disabled={outOfStock} onClick={handleBuyNow} className="btn-primary flex-1 disabled:opacity-40">
          خرید سریع
        </button>
      </div>

      {outOfStock ? (
        <p className="text-sm text-red-600">این محصول در حال حاضر ناموجود است.</p>
      ) : (
        <p className="text-sm text-black/50 dark:text-white/50">موجودی: {product.stock} عدد</p>
      )}
    </div>
  );
}
