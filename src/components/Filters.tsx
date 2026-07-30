"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useState } from "react";

const CATEGORIES = ["مردانه", "زنانه", "بچگانه", "اکسسوری"];
const COLORS = [
  { name: "مشکی", hex: "#111111" },
  { name: "سفید", hex: "#f5f5f5" },
  { name: "قرمز", hex: "#dc2626" },
  { name: "آبی", hex: "#2563eb" },
  { name: "بژ", hex: "#d8c7a1" },
  { name: "سبز", hex: "#16a34a" },
];
const SIZES = ["XS", "S", "M", "L", "XL", "XXL"];

export default function Filters() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [minPrice, setMinPrice] = useState(searchParams.get("minPrice") || "");
  const [maxPrice, setMaxPrice] = useState(searchParams.get("maxPrice") || "");

  function updateParam(key: string, value: string | null) {
    const params = new URLSearchParams(searchParams.toString());
    if (value) params.set(key, value);
    else params.delete(key);
    router.push(`${pathname}?${params.toString()}`);
  }

  function applyPrice() {
    const params = new URLSearchParams(searchParams.toString());
    if (minPrice) params.set("minPrice", minPrice); else params.delete("minPrice");
    if (maxPrice) params.set("maxPrice", maxPrice); else params.delete("maxPrice");
    router.push(`${pathname}?${params.toString()}`);
  }

  const activeCategory = searchParams.get("category");
  const activeColor = searchParams.get("color");
  const activeSize = searchParams.get("size");

  return (
    <aside className="card h-fit space-y-6 p-4">
      <div>
        <h4 className="mb-3 font-bold">دسته‌بندی</h4>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => updateParam("category", activeCategory === c ? null : c)}
              className={`rounded-full border px-3 py-1 text-xs transition ${
                activeCategory === c ? "border-gold bg-gold text-ink" : "border-black/10 dark:border-white/10"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h4 className="mb-3 font-bold">محدوده قیمت (تومان)</h4>
        <div className="flex items-center gap-2">
          <input
            type="number"
            placeholder="حداقل"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            className="input px-2 py-1.5 text-xs"
          />
          <span>تا</span>
          <input
            type="number"
            placeholder="حداکثر"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="input px-2 py-1.5 text-xs"
          />
        </div>
        <button onClick={applyPrice} className="btn-outline mt-2 w-full py-1.5 text-xs">
          اعمال فیلتر قیمت
        </button>
      </div>

      <div>
        <h4 className="mb-3 font-bold">سایز</h4>
        <div className="flex flex-wrap gap-2">
          {SIZES.map((s) => (
            <button
              key={s}
              onClick={() => updateParam("size", activeSize === s ? null : s)}
              className={`h-8 w-8 rounded-lg border text-xs transition ${
                activeSize === s ? "border-gold bg-gold text-ink" : "border-black/10 dark:border-white/10"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h4 className="mb-3 font-bold">رنگ</h4>
        <div className="flex flex-wrap gap-2">
          {COLORS.map((c) => (
            <button
              key={c.name}
              onClick={() => updateParam("color", activeColor === c.name ? null : c.name)}
              title={c.name}
              style={{ backgroundColor: c.hex }}
              className={`h-8 w-8 rounded-full border-2 transition ${
                activeColor === c.name ? "border-gold" : "border-black/10 dark:border-white/20"
              }`}
            />
          ))}
        </div>
      </div>

      <button
        onClick={() => router.push(pathname)}
        className="w-full text-center text-xs text-black/50 underline dark:text-white/50"
      >
        حذف همه فیلترها
      </button>
    </aside>
  );
}
