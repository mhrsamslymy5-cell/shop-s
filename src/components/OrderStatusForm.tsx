"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { SHIPPING_STATUSES, PAYMENT_STATUSES } from "@/lib/types";

export default function OrderStatusForm({
  trackingCode,
  paymentStatus,
  shippingStatus,
}: {
  trackingCode: string;
  paymentStatus: string;
  shippingStatus: string;
}) {
  const router = useRouter();
  const [payment, setPayment] = useState(paymentStatus);
  const [shipping, setShipping] = useState(shippingStatus);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  async function save() {
    setSaving(true);
    setSaved(false);
    try {
      await fetch(`/api/orders/${trackingCode}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ paymentStatus: payment, shippingStatus: shipping }),
      });
      setSaved(true);
      router.refresh();
      setTimeout(() => setSaved(false), 2000);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="card space-y-4 p-6">
      <h3 className="font-bold">تغییر وضعیت سفارش</h3>
      <div>
        <label className="mb-1 block text-sm font-medium">وضعیت پرداخت</label>
        <select className="input" value={payment} onChange={(e) => setPayment(e.target.value)}>
          {PAYMENT_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium">وضعیت ارسال</label>
        <select className="input" value={shipping} onChange={(e) => setShipping(e.target.value)}>
          {SHIPPING_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>
      <button onClick={save} disabled={saving} className="btn-primary w-full disabled:opacity-50">
        {saving ? "در حال ذخیره..." : saved ? "✓ ذخیره شد" : "ذخیره وضعیت"}
      </button>
    </div>
  );
}
