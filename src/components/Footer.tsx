import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-black/5 bg-neutral-50 dark:border-white/10 dark:bg-neutral-950">
      <div className="container-x grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="text-lg font-extrabold">
            <span className="text-gold">فروشگاه</span> لباس شیک
          </div>
          <p className="mt-3 text-sm text-black/60 dark:text-white/60">
            پوشاکی با کیفیت، طراحی مدرن و ارسال سریع به سراسر کشور.
          </p>
        </div>

        <div>
          <h4 className="mb-3 font-bold">دسترسی سریع</h4>
          <ul className="space-y-2 text-sm text-black/70 dark:text-white/70">
            <li><Link href="/products" className="hover:text-gold">محصولات</Link></li>
            <li><Link href="/about" className="hover:text-gold">درباره فروشگاه</Link></li>
            <li><Link href="/rules" className="hover:text-gold">قوانین و مقررات</Link></li>
            <li><Link href="/faq" className="hover:text-gold">سوالات متداول</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 font-bold">حساب کاربری</h4>
          <ul className="space-y-2 text-sm text-black/70 dark:text-white/70">
            <li><Link href="/account/login" className="hover:text-gold">ورود</Link></li>
            <li><Link href="/account/register" className="hover:text-gold">ثبت‌نام</Link></li>
            <li><Link href="/account/orders" className="hover:text-gold">سفارش‌های من</Link></li>
            <li><Link href="/contact" className="hover:text-gold">تماس با ما</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 font-bold">تماس با ما</h4>
          <ul className="space-y-2 text-sm text-black/70 dark:text-white/70">
            <li>تلفن پشتیبانی: ۰۲۱-۱۲۳۴۵۶۷۸</li>
            <li>ایمیل: support@example.com</li>
            <li>ساعت پاسخگویی: ۹ صبح تا ۹ شب</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-black/5 py-4 text-center text-xs text-black/50 dark:border-white/10 dark:text-white/50">
        © {new Date().getFullYear()} فروشگاه لباس شیک — تمامی حقوق محفوظ است.
      </div>
    </footer>
  );
}
