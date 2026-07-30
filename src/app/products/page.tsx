"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Filters from "@/components/Filters";
import ProductCard from "@/components/ProductCard";
import { Product } from "@/lib/types";

function ProductsInner() {
  const searchParams = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch(`/api/products?${searchParams.toString()}`)
      .then((r) => r.json())
      .then((data) => setProducts(data.products || []))
      .finally(() => setLoading(false));
  }, [searchParams]);

  const q = searchParams.get("q");

  return (
    <div className="container-x py-10">
      <h1 className="mb-6 text-2xl font-extrabold">
        {q ? `نتایج جستجو برای «${q}»` : "همه محصولات"}
      </h1>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[260px_1fr]">
        <Filters />
        <div>
          {loading ? (
            <p className="text-center text-black/50 dark:text-white/50">در حال بارگذاری...</p>
          ) : products.length === 0 ? (
            <p className="text-center text-black/50 dark:text-white/50">محصولی یافت نشد.</p>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4">
              {products.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="container-x py-10">در حال بارگذاری...</div>}>
      <ProductsInner />
    </Suspense>
  );
}
