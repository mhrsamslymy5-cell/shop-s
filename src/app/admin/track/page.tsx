"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Order } from "@/lib/types";
import { formatToman, formatDate } from "@/lib/utils";

export default function AdminTrackPage() {
  const [code, setCode] = useState("");
  const [order, setOrder] = useState<Order | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function search(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setOrder(null);
    try {
      const res = await fetch(`/api/orders/${encodeURIComponent(code.trim())}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "یافت نشد");
      setOrder(data.order);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <h1 className="mb-6 text-2xl font-extrabold">جستجوی کد پیگیری</h1>

      <form onSubmit={search} className="card mb-6 flex gap-3 p-4">
        <input
          className="input"
          placeholder="مثال: TRX-8F29KD71"
          value={code}
          onChange={(e) => setCode(e.target.value)}
        />
        <button disabled={loading} className="btn-primary shrink-0 disabled:opacity-50">
          {loading ? "در حال جستجو..." : "جستجو"}
        </button>
      </form>

      {error && <p className="text-sm text-red-600">{error}</p>}

      {order && (
        <div className="card space-y-4 p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-mono text-lg font-bold text-gold">{order.trackingCode}</h2>
            <Link href={`/admin/orders/${order.id}`} className="text-sm text-gold hover:underline">
              مشاهده کامل و تغییر وضعیت →
            </Link>
          </div>
          <div className="grid gap-2 text-sm sm:grid-cols-2">
            <p><span className="text-black/50 dark:text-white/50">مشتری: </span>{order.firstName} {order.lastName}</p>
            <p><span className="text-black/50 dark:text-white/50">تلفن: </span>{order.phone}</p>
            <p><span className="text-black/50 dark:text-white/50">آدرس: </span>{order.province}, {order.city}, {order.address}</p>
            <p><span className="text-black/50 dark:text-white/50">تاریخ: </span>{formatDate(order.createdAt)}</p>
            <p><span className="text-black/50 dark:text-white/50">مبلغ: </span>{formatToman(order.total)}</p>
            <p><span className="text-black/50 dark:text-white/50">وضعیت پرداخت: </span>{order.paymentStatus}</p>
            <p><span className="text-black/50 dark:text-white/50">وضعیت ارسال: </span>{order.shippingStatus}</p>
          </div>
          {order.receiptImage && (
            <div className="relative h-60 w-48 overflow-hidden rounded-xl">
              <Image src={order.receiptImage} alt="رسید" fill className="object-contain" />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
