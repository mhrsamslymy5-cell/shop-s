"use client";

import { useState } from "react";

export default function PaymentForm({
  trackingCode,
  cardNumber,
  cardOwner,
}: {
  trackingCode: string;
  cardNumber: string;
  cardOwner: string;
}) {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  function copy() {
    navigator.clipboard.writeText(cardNumber.replace(/\s|-/g, ""));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!file) {
      setError("لطفا تصویر رسید را انتخاب کنید");
      return;
    }
    setSubmitting(true);
    setError("");
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("folder", "receipts");
      const uploadRes = await fetch("/api/upload", { method: "POST", body: formData });
      const uploadData = await uploadRes.json();
      if (!uploadRes.ok) throw new Error(uploadData.error || "خطا در آپلود تصویر");

      const res = await fetch("/api/receipts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ trackingCode, name, imageUrl: uploadData.url }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "خطا در ثبت رسید");
      setDone(true);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  if (done) {
    return (
      <div className="card p-6 text-center">
        <div className="mb-2 text-3xl">✓</div>
        <h3 className="font-bold">رسید شما با موفقیت ارسال شد</h3>
        <p className="mt-2 text-sm text-black/60 dark:text-white/60">
          پرداخت شما پس از بررسی توسط تیم پشتیبانی تایید خواهد شد.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="card space-y-3 p-6 text-center">
        <p className="text-sm text-black/60 dark:text-white/60">لطفا مبلغ سفارش را به شماره کارت زیر واریز کنید</p>
        <div className="rounded-xl border border-dashed border-gold bg-gold/5 p-4 font-mono text-xl tracking-widest">
          {cardNumber}
        </div>
        <p className="text-sm">به نام: {cardOwner}</p>
        <button onClick={copy} className="btn-outline">
          {copied ? "✓ کپی شد" : "کپی شماره کارت"}
        </button>
      </div>

      <form onSubmit={submit} className="card space-y-4 p-6">
        <h3 className="font-bold">ارسال رسید پرداخت</h3>
        <input
          required
          placeholder="نام و نام خانوادگی"
          className="input"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input value={trackingCode} disabled className="input opacity-60" />
        <input
          required
          type="file"
          accept="image/*"
          onChange={(e) => setFile(e.target.files?.[0] || null)}
          className="input"
        />
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button disabled={submitting} className="btn-primary w-full disabled:opacity-50">
          {submitting ? "در حال ارسال..." : "ارسال رسید"}
        </button>
      </form>
    </div>
  );
}
