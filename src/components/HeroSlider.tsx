"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const SLIDES = [
  {
    title: "کالکشن پاییزه ۱۴۰۴",
    subtitle: "استایل‌های جدید با تخفیف ویژه راه‌اندازی",
    cta: "مشاهده محصولات",
    href: "/products",
    image: "https://picsum.photos/seed/fashion1/1600/700",
  },
  {
    title: "تا ۴۰٪ تخفیف پاییزی",
    subtitle: "روی منتخبی از پرفروش‌ترین محصولات",
    cta: "مشاهده تخفیف‌ها",
    href: "/products?tag=discount",
    image: "https://picsum.photos/seed/fashion2/1600/700",
  },
  {
    title: "ارسال رایگان",
    subtitle: "برای خریدهای بالای ۲,۰۰۰,۰۰۰ تومان",
    cta: "شروع خرید",
    href: "/products",
    image: "https://picsum.photos/seed/fashion3/1600/700",
  },
];

export default function HeroSlider() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % SLIDES.length), 5000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="relative h-[60vh] min-h-[380px] w-full overflow-hidden rounded-b-3xl sm:rounded-3xl">
      {SLIDES.map((slide, i) => (
        <div
          key={slide.title}
          className={`absolute inset-0 transition-opacity duration-700 ${i === index ? "opacity-100" : "opacity-0"}`}
          style={{
            backgroundImage: `linear-gradient(to top, rgba(0,0,0,.55), rgba(0,0,0,.15)), url(${slide.image})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="container-x flex h-full flex-col items-start justify-end pb-16 text-white">
            <h1 className="animate-slideUp text-3xl font-extrabold sm:text-5xl">{slide.title}</h1>
            <p className="mt-3 animate-slideUp text-base opacity-90 sm:text-lg">{slide.subtitle}</p>
            <Link href={slide.href} className="btn-primary mt-6">
              {slide.cta}
            </Link>
          </div>
        </div>
      ))}

      <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 gap-2">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`h-2 rounded-full transition-all ${i === index ? "w-6 bg-gold" : "w-2 bg-white/60"}`}
            aria-label={`اسلاید ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
