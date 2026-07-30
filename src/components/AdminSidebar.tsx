"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const LINKS = [
  { href: "/admin", label: "داشبورد", icon: "📊" },
  { href: "/admin/products", label: "محصولات", icon: "👕" },
  { href: "/admin/orders", label: "سفارش‌ها", icon: "📦" },
  { href: "/admin/track", label: "پیگیری سفارش", icon: "🔍" },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  async function logout() {
    await fetch("/api/auth/admin", { method: "DELETE" });
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <aside className="w-full shrink-0 border-l border-black/5 bg-neutral-50 p-4 dark:border-white/10 dark:bg-neutral-900 lg:w-60">
      <div className="mb-6 px-2 text-lg font-extrabold">
        <span className="text-gold">پنل</span> مدیریت
      </div>
      <nav className="flex flex-row gap-2 overflow-x-auto lg:flex-col lg:overflow-visible">
        {LINKS.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className={`whitespace-nowrap rounded-xl px-3 py-2 text-sm transition ${
              pathname === l.href ? "bg-gold text-ink font-bold" : "hover:bg-black/5 dark:hover:bg-white/10"
            }`}
          >
            {l.icon} {l.label}
          </Link>
        ))}
        <button
          onClick={logout}
          className="whitespace-nowrap rounded-xl px-3 py-2 text-right text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30"
        >
          🚪 خروج
        </button>
      </nav>
    </aside>
  );
}
