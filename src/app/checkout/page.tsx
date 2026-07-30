"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/components/CartContext";
import { formatToman } from "@/lib/utils";

const PROVINCES = [
  "تهران", "اصفهان", "فارس", "خراسان رضوی", "آذربایجان شرقی", "آذربایجان غربی",
  "خوزستان", "مازندران", "گیلان", "کرمان", "البرز", "قم", "یزد", "هرمزگان",
];

export default function CheckoutPage() {
  const { items, subtotal, clear } = useCart();
  const router = useRouter();
  const shippingCost = subtotal > 2000000 || subtotal === 0 ? 0 : 45000;
  const total = subtotal + shippingCost;

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    province: PROVINCES[0],
    city: "",
    address: "",
    postalCode: "",
    notes: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  function update(key: string, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (items.length === 0) return;
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          items: items.map((i) => ({
            productId: i.productId,
            name: i.name,
            image: i.image,
            price: i.price,
            color: i.color,
            size: i.size,
            qty: i.qty,
          })),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "خطا در ثبت سفارش");
      clear();
      router.push(`/order-success/${data.trackingCode}`);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  if (items.length === 0) {
    return (
      <div className="container-x py-20 text-center text-black/60 dark:text-white/60">
        سبد خرید شما خالی است. ابتدا محصولی به سبد اضافه کنید.
      </div>
    );
  }

  return (
    <div className="container-x py-10">
      <h1 className="mb-6 text-2xl font-extrabold">ثبت سفارش</h1>
      <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
        <form onSubmit={submit} className="card space-y-4 p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <input required placeholder="نام" className="input" value={form.firstName} onChange={(e) => update("firstName", e.target.value)} />
            <input required placeholder="نام خانوادگی" className="input" value={form.lastName} onChange={(e) => update("lastName", e.target.value)} />
          </div>
          <input required placeholder="شماره موبایل" className="input" value={form.phone} onChange={(e) => update("phone", e.target.value)} />
          <div className="grid gap-4 sm:grid-cols-2">
            <select className="input" value={form.province} onChange={(e) => update("province", e.target.value)}>
              {PROVINCES.map((p) => <option key={p} value={p}>{p}</option>)}
            </select>
            <input required placeholder="شهر" className="input" value={form.city} onChange={(e) => update("city", e.target.value)} />
          </div>
          <textarea required placeholder="آدرس کامل" rows={3} className="input" value={form.address} onChange={(e) => update("address", e.target.value)} />
          <input required placeholder="کد پستی" className="input" value={form.postalCode} onChange={(e) => update("postalCode", e.target.value)} />
          <textarea placeholder="توضیحات سفارش (اختیاری)" rows={2} className="input" value={form.notes} onChange={(e) => update("notes", e.target.value)} />

          {error && <p className="text-sm text-red-600">{error}</p>}

          <button disabled={submitting} className="btn-primary w-full disabled:opacity-50">
            {submitting ? "در حال ثبت..." : "ثبت نهایی سفارش"}
          </button>
        </form>

        <div className="card h-fit space-y-3 p-6">
          <h2 className="font-bold">خلاصه سفارش</h2>
          {items.map((it, i) => (
            <div key={i} className="flex justify-between text-sm">
              <span>{it.name} × {it.qty}</span>
              <span>{formatToman(it.price * it.qty)}</span>
            </div>
          ))}
          <div className="flex justify-between border-t border-black/10 pt-3 text-sm dark:border-white/10">
            <span>هزینه ارسال</span>
            <span>{shippingCost === 0 ? "رایگان" : formatToman(shippingCost)}</span>
          </div>
          <div className="flex justify-between text-base font-extrabold">
            <span>مبلغ نهایی</span>
            <span>{formatToman(total)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
