"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "خطا در ورود");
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
      <h1 className="mb-6 text-center text-2xl font-extrabold">ورود به حساب کاربری</h1>
      <form onSubmit={submit} className="card space-y-4 p-6">
        <input required placeholder="شماره موبایل" className="input" value={phone} onChange={(e) => setPhone(e.target.value)} />
        <input required type="password" placeholder="رمز عبور" className="input" value={password} onChange={(e) => setPassword(e.target.value)} />
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button disabled={loading} className="btn-primary w-full disabled:opacity-50">
          {loading ? "در حال ورود..." : "ورود"}
        </button>
        <p className="text-center text-sm text-black/60 dark:text-white/60">
          حساب کاربری ندارید؟ <Link href="/account/register" className="text-gold hover:underline">ثبت‌نام</Link>
        </p>
      </form>
    </div>
  );
}
