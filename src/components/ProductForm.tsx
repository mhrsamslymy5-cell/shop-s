"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Product } from "@/lib/types";

const CATEGORIES = ["مردانه", "زنانه", "بچگانه", "اکسسوری"];

interface Props {
  initial?: Product;
}

export default function ProductForm({ initial }: Props) {
  const router = useRouter();
  const [name, setName] = useState(initial?.name || "");
  const [brand, setBrand] = useState(initial?.brand || "");
  const [category, setCategory] = useState(initial?.category || CATEGORIES[0]);
  const [description, setDescription] = useState(initial?.description || "");
  const [price, setPrice] = useState(initial?.price?.toString() || "");
  const [discountPrice, setDiscountPrice] = useState(initial?.discountPrice?.toString() || "");
  const [stock, setStock] = useState(initial?.stock?.toString() || "0");
  const [colors, setColors] = useState(initial?.colors.join(", ") || "");
  const [sizes, setSizes] = useState(initial?.sizes.join(", ") || "");
  const [images, setImages] = useState<string[]>(initial?.images || []);
  const [specs, setSpecs] = useState(
    initial?.specs.map((s) => `${s.label}: ${s.value}`).join("\n") || ""
  );
  const [isNew, setIsNew] = useState(initial?.isNew || false);
  const [isBestSeller, setIsBestSeller] = useState(initial?.isBestSeller || false);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    setUploading(true);
    try {
      const uploaded: string[] = [];
      for (const file of Array.from(files)) {
        const formData = new FormData();
        formData.append("file", file);
        formData.append("folder", "products");
        const res = await fetch("/api/upload", { method: "POST", body: formData });
        const data = await res.json();
        if (res.ok) uploaded.push(data.url);
      }
      setImages((prev) => [...prev, ...uploaded]);
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  function removeImage(i: number) {
    setImages((prev) => prev.filter((_, idx) => idx !== i));
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");

    const parsedSpecs = specs
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => {
        const [label, ...rest] = line.split(":");
        return { label: label.trim(), value: rest.join(":").trim() };
      });

    const payload = {
      name,
      brand,
      category,
      description,
      price: Number(price),
      discountPrice: discountPrice ? Number(discountPrice) : null,
      stock: Number(stock),
      colors: colors.split(",").map((c) => c.trim()).filter(Boolean),
      sizes: sizes.split(",").map((s) => s.trim()).filter(Boolean),
      images,
      specs: parsedSpecs,
      isNew,
      isBestSeller,
    };

    try {
      const res = initial
        ? await fetch(`/api/products/${initial.id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          })
        : await fetch("/api/products", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "خطا در ذخیره محصول");
      router.push("/admin/products");
      router.refresh();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={submit} className="card space-y-5 p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm font-medium">نام محصول</label>
          <input required className="input" value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">برند</label>
          <input className="input" value={brand} onChange={(e) => setBrand(e.target.value)} />
        </div>
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium">دسته‌بندی</label>
        <select className="input" value={category} onChange={(e) => setCategory(e.target.value)}>
          {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium">توضیحات کامل</label>
        <textarea rows={4} className="input" value={description} onChange={(e) => setDescription(e.target.value)} />
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label className="mb-1 block text-sm font-medium">قیمت (تومان)</label>
          <input required type="number" className="input" value={price} onChange={(e) => setPrice(e.target.value)} />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">قیمت تخفیف (اختیاری)</label>
          <input type="number" className="input" value={discountPrice} onChange={(e) => setDiscountPrice(e.target.value)} />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">موجودی</label>
          <input required type="number" className="input" value={stock} onChange={(e) => setStock(e.target.value)} />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm font-medium">رنگ‌ها (با کاما جدا کنید)</label>
          <input className="input" placeholder="مشکی, سفید, قرمز" value={colors} onChange={(e) => setColors(e.target.value)} />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">سایزها (با کاما جدا کنید)</label>
          <input className="input" placeholder="S, M, L, XL" value={sizes} onChange={(e) => setSizes(e.target.value)} />
        </div>
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium">
          جدول مشخصات (هر خط به شکل «عنوان: مقدار»)
        </label>
        <textarea
          rows={4}
          className="input"
          placeholder={"جنس: نخی\nکشور تولید: ایران"}
          value={specs}
          onChange={(e) => setSpecs(e.target.value)}
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium">تصاویر محصول</label>
        <input type="file" accept="image/*" multiple onChange={handleImageUpload} className="input" />
        {uploading && <p className="mt-1 text-xs text-black/50">در حال آپلود...</p>}
        {images.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-3">
            {images.map((img, i) => (
              <div key={img + i} className="relative h-20 w-16 overflow-hidden rounded-lg border border-black/10 dark:border-white/10">
                <Image src={img} alt="" fill className="object-cover" />
                <button
                  type="button"
                  onClick={() => removeImage(i)}
                  className="absolute right-0 top-0 grid h-5 w-5 place-items-center bg-red-600 text-xs text-white"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="flex gap-6">
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={isNew} onChange={(e) => setIsNew(e.target.checked)} />
          محصول جدید
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={isBestSeller} onChange={(e) => setIsBestSeller(e.target.checked)} />
          پرفروش
        </label>
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <button disabled={saving} className="btn-primary w-full disabled:opacity-50">
        {saving ? "در حال ذخیره..." : initial ? "ذخیره تغییرات" : "افزودن محصول"}
      </button>
    </form>
  );
}
