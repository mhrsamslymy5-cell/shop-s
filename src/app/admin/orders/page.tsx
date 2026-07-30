"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Order } from "@/lib/types";
import { formatToman, formatDate } from "@/lib/utils";

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/orders")
      .then((r) => r.json())
      .then((d) => setOrders(d.orders || []))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <h1 className="mb-6 text-2xl font-extrabold">سفارش‌ها ({orders.length})</h1>

      {loading ? (
        <p>در حال بارگذاری...</p>
      ) : (
        <div className="card overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-neutral-50 dark:bg-neutral-900">
              <tr>
                <th className="p-3 text-right">کد پیگیری</th>
                <th className="p-3 text-right">مشتری</th>
                <th className="p-3 text-right">تماس</th>
                <th className="p-3 text-right">تاریخ</th>
                <th className="p-3 text-right">مبلغ</th>
                <th className="p-3 text-right">پرداخت</th>
                <th className="p-3 text-right">ارسال</th>
                <th className="p-3 text-right"></th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id} className="border-t border-black/5 dark:border-white/10">
                  <td className="p-3 font-mono text-gold">{o.trackingCode}</td>
                  <td className="p-3">{o.firstName} {o.lastName}</td>
                  <td className="p-3">{o.phone}</td>
                  <td className="p-3 whitespace-nowrap">{formatDate(o.createdAt)}</td>
                  <td className="p-3">{formatToman(o.total)}</td>
                  <td className="p-3">{o.paymentStatus}</td>
                  <td className="p-3">{o.shippingStatus}</td>
                  <td className="p-3">
                    <Link href={`/admin/orders/${o.id}`} className="text-gold hover:underline">
                      جزئیات
                    </Link>
                  </td>
                </tr>
              ))}
              {orders.length === 0 && (
                <tr><td colSpan={8} className="p-6 text-center text-black/50 dark:text-white/50">سفارشی ثبت نشده</td></tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
