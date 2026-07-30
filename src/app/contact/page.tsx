"use client";

import { useState } from "react";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <div className="container-x max-w-2xl py-14">
      <h1 className="mb-6 text-2xl font-extrabold">تماس با ما</h1>

      <div className="mb-8 grid gap-4 sm:grid-cols-3">
        <div className="card p-4 text-center text-sm">📞 ۰۲۱-۱۲۳۴۵۶۷۸</div>
        <div className="card p-4 text-center text-sm">✉️ support@example.com</div>
        <div className="card p-4 text-center text-sm">🕘 ۹ صبح تا ۹ شب</div>
      </div>

      {sent ? (
        <div className="card p-6 text-center">
          <div className="mb-2 text-3xl">✓</div>
          <p>پیام شما با موفقیت ارسال شد. به زودی با شما تماس خواهیم گرفت.</p>
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
          className="card space-y-4 p-6"
        >
          <input required placeholder="نام و نام خانوادگی" className="input" />
          <input required placeholder="شماره موبایل یا ایمیل" className="input" />
          <textarea required placeholder="پیام شما" rows={5} className="input" />
          <button className="btn-primary w-full">ارسال پیام</button>
        </form>
      )}
    </div>
  );
}
