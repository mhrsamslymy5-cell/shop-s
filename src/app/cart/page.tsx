"use client";

import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/components/CartContext";
import { formatToman } from "@/lib/utils";

export default function CartPage() {
  const { items, removeItem, updateQty, subtotal } = useCart();
  const shippingCost = subtotal > 2000000 || subtotal === 0 ? 0 : 45000;
  const total = subtotal + shippingCost;

  if (items.length === 0) {
    return (
      <div className="container-x py-20 text-center">
        <p className="text-lg text-black/60 dark:text-white/60">سبد خرید شما خالی است.</p>
        <Link href="/products" className="btn-primary mt-6 inline-flex">
          مشاهده محصولات
        </Link>
      </div>
    );
  }

  return (
    <div className="container-x py-10">
      <h1 className="mb-6 text-2xl font-extrabold">سبد خرید</h1>
      <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
        <div className="space-y-4">
          {items.map((item, i) => (
            <div key={i} className="card flex gap-4 p-4">
              <div className="relative h-24 w-20 shrink-0 overflow-hidden rounded-xl bg-neutral-100 dark:bg-neutral-800">
                {item.image && <Image src={item.image} alt={item.name} fill className="object-cover" />}
              </div>
              <div className="flex flex-1 flex-col justify-between">
                <div>
                  <Link href={`/products/${item.slug}`} className="font-semibold hover:text-gold">
                    {item.name}
                  </Link>
                  <p className="text-xs text-black/50 dark:text-white/50">
                    رنگ: {item.color || "—"} | سایز: {item.size || "—"}
                  </p>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center rounded-xl border border-black/10 dark:border-white/10">
                    <button onClick={() => updateQty(i, item.qty - 1)} className="px-3 py-1">−</button>
                    <span className="w-8 text-center text-sm">{item.qty}</span>
                    <button onClick={() => updateQty(i, item.qty + 1)} className="px-3 py-1">+</button>
                  </div>
                  <span className="font-bold">{formatToman(item.price * item.qty)}</span>
                </div>
              </div>
              <button onClick={() => removeItem(i)} className="self-start text-black/40 hover:text-red-600">
                ✕
              </button>
            </div>
          ))}
        </div>

        <div className="card h-fit space-y-4 p-6">
          <h2 className="font-bold">خلاصه سفارش</h2>
          <div className="flex justify-between text-sm">
            <span>جمع کل</span>
            <span>{formatToman(subtotal)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span>هزینه ارسال</span>
            <span>{shippingCost === 0 ? "رایگان" : formatToman(shippingCost)}</span>
          </div>
          <div className="flex justify-between border-t border-black/10 pt-4 text-base font-extrabold dark:border-white/10">
            <span>مبلغ نهایی</span>
            <span>{formatToman(total)}</span>
          </div>
          <Link href="/checkout" className="btn-primary block text-center">
            ادامه فرآیند خرید
          </Link>
        </div>
      </div>
    </div>
  );
}
