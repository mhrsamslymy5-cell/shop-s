"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import ThemeToggle from "./ThemeToggle";
import { useCart } from "./CartContext";

const NAV_LINKS = [
  { href: "/", label: "خانه" },
  { href: "/products", label: "محصولات" },
  { href: "/about", label: "درباره ما" },
  { href: "/faq", label: "سوالات متداول" },
  { href: "/contact", label: "تماس با ما" },
];

export default function Header() {
  const router = useRouter();
  const { count } = useCart();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);

  function onSearch(e: React.FormEvent) {
    e.preventDefault();
    router.push(`/products?q=${encodeURIComponent(query)}`);
  }

  return (
    <header className="sticky top-0 z-40 border-b border-black/5 bg-white/90 backdrop-blur dark:border-white/10 dark:bg-neutral-950/90">
      <div className="container-x flex h-16 items-center gap-4">
        <button className="lg:hidden" onClick={() => setOpen((o) => !o)} aria-label="منو">
          ☰
        </button>

        <Link href="/" className="text-xl font-extrabold tracking-tight text-ink dark:text-white">
          <span className="text-gold">فروشگاه</span> لباس شیک
        </Link>

        <nav className="hidden gap-6 lg:flex">
          {NAV_LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="text-sm font-medium hover:text-gold">
              {l.label}
            </Link>
          ))}
        </nav>

        <form onSubmit={onSearch} className="mx-auto hidden max-w-md flex-1 md:flex">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="جستجوی محصول..."
            className="input rounded-l-none"
          />
          <button className="rounded-xl rounded-r-none bg-ink px-4 text-white dark:bg-gold dark:text-ink">
            جستجو
          </button>
        </form>

        <div className="mr-auto flex items-center gap-3">
          <ThemeToggle />
          <Link href="/account" className="hidden text-sm sm:block hover:text-gold">
            حساب کاربری
          </Link>
          <Link href="/cart" className="relative">
            🛒
            {count > 0 && (
              <span className="absolute -top-2 -left-2 grid h-5 w-5 place-items-center rounded-full bg-gold text-[10px] font-bold text-ink">
                {count}
              </span>
            )}
          </Link>
        </div>
      </div>

      {open && (
        <div className="container-x flex flex-col gap-3 border-t border-black/5 pb-4 pt-3 lg:hidden dark:border-white/10">
          <form onSubmit={onSearch} className="flex">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="جستجوی محصول..."
              className="input"
            />
          </form>
          {NAV_LINKS.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="text-sm font-medium">
              {l.label}
            </Link>
          ))}
          <Link href="/account" onClick={() => setOpen(false)} className="text-sm font-medium">
            حساب کاربری
          </Link>
        </div>
      )}
    </header>
  );
}
