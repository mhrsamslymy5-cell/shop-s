"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({ firstName: "", lastName: "", phone: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function update(key: string, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "خطا در ثبت‌نام");
      router.push("/account");
      router.refresh();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container-x max-w-md py-14">
      <h1 className="mb-6 text-center text-2xl font-extrabold">ثبت‌نام</h1>
      <form onSubmit={submit} className="card space-y-4 p-6">
        <div className="grid grid-cols-2 gap-4">
          <input required placeholder="نام" className="input" value={form.firstName} onChange={(e) => update("firstName", e.target.value)} />
          <input required placeholder="نام خانوادگی" className="input" value={form.lastName} onChange={(e) => update("lastName", e.target.value)} />
        </div>
        <input required placeholder="شماره موبایل" className="input" value={form.phone} onChange={(e) => update("phone", e.target.value)} />
        <input required type="password" placeholder="رمز عبور" className="input" value={form.password} onChange={(e) => update("password", e.target.value)} />
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button disabled={loading} className="btn-primary w-full disabled:opacity-50">
          {loading ? "در حال ثبت‌نام..." : "ثبت‌نام"}
        </button>
        <p className="text-center text-sm text-black/60 dark:text-white/60">
          قبلا ثبت‌نام کرده‌اید؟ <Link href="/account/login" className="text-gold hover:underline">ورود</Link>
        </p>
      </form>
    </div>
  );
}
