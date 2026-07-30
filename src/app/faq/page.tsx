"use client";

import { useState } from "react";

const FAQS = [
  { q: "چگونه سفارش خود را پیگیری کنم؟", a: "پس از ثبت سفارش، یک کد پیگیری منحصربه‌فرد دریافت می‌کنید که می‌توانید با آن از پنل کاربری یا تماس با پشتیبانی، وضعیت سفارش را مشاهده کنید." },
  { q: "روش‌های پرداخت چیست؟", a: "در حال حاضر پرداخت از طریق کارت به کارت انجام می‌شود. پس از واریز، تصویر رسید را در همان صفحه ارسال کنید." },
  { q: "هزینه و زمان ارسال چقدر است؟", a: "برای خریدهای بالای ۲,۰۰۰,۰۰۰ تومان ارسال رایگان است. زمان تحویل معمولا ۲ تا ۴ روز کاری است." },
  { q: "آیا امکان مرجوعی کالا وجود دارد؟", a: "بله، طی ۷ روز از تاریخ دریافت و در صورت سالم بودن بسته‌بندی، امکان مرجوعی وجود دارد." },
  { q: "چطور می‌توانم سایز مناسب را انتخاب کنم؟", a: "در صفحه هر محصول، جدول مشخصات و راهنمای سایزبندی درج شده است." },
];

export default function FaqPage() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="container-x max-w-3xl py-14">
      <h1 className="mb-6 text-2xl font-extrabold">سوالات متداول</h1>
      <div className="space-y-3">
        {FAQS.map((f, i) => (
          <div key={i} className="card overflow-hidden">
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="flex w-full items-center justify-between p-4 text-right font-medium"
            >
              {f.q}
              <span>{open === i ? "−" : "+"}</span>
            </button>
            {open === i && (
              <div className="border-t border-black/5 p-4 text-sm leading-7 text-black/70 dark:border-white/10 dark:text-white/70">
                {f.a}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
