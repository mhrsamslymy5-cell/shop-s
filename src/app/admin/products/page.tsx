"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Product } from "@/lib/types";
import { formatToman } from "@/lib/utils";

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  function load() {
    setLoading(true);
    fetch("/api/products")
      .then((r) => r.json())
      .then((d) => setProducts(d.products || []))
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    load();
  }, []);

  async function handleDelete(id: number) {
    if (!confirm("آیا از حذف این محصول مطمئن هستید؟")) return;
    await fetch(`/api/products/${id}`, { method: "DELETE" });
    load();
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-extrabold">محصولات ({products.length})</h1>
        <Link href="/admin/products/new" className="btn-primary">+ محصول جدید</Link>
      </div>

      {loading ? (
        <p>در حال بارگذاری...</p>
      ) : (
        <div className="card overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-neutral-50 dark:bg-neutral-900">
              <tr>
                <th className="p-3 text-right">تصویر</th>
                <th className="p-3 text-right">نام</th>
                <th className="p-3 text-right">دسته</th>
                <th className="p-3 text-right">قیمت</th>
                <th className="p-3 text-right">موجودی</th>
                <th className="p-3 text-right">عملیات</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id} className="border-t border-black/5 dark:border-white/10">
                  <td className="p-3">
                    <div className="relative h-14 w-12 overflow-hidden rounded-lg bg-neutral-100 dark:bg-neutral-800">
                      {p.images[0] && <Image src={p.images[0]} alt={p.name} fill className="object-cover" />}
                    </div>
                  </td>
                  <td className="p-3">{p.name}</td>
                  <td className="p-3">{p.category}</td>
                  <td className="p-3">{formatToman(p.discountPrice ?? p.price)}</td>
                  <td className="p-3">{p.stock}</td>
                  <td className="p-3">
                    <div className="flex gap-3">
                      <Link href={`/admin/products/${p.id}/edit`} className="text-gold hover:underline">
                        ویرایش
                      </Link>
                      <button onClick={() => handleDelete(p.id)} className="text-red-600 hover:underline">
                        حذف
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {products.length === 0 && (
                <tr><td colSpan={6} className="p-6 text-center text-black/50 dark:text-white/50">محصولی ثبت نشده</td></tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
