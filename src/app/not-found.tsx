import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-x flex min-h-[60vh] flex-col items-center justify-center text-center">
      <h1 className="text-6xl font-extrabold text-gold">۴۰۴</h1>
      <p className="mt-4 text-lg text-black/60 dark:text-white/60">صفحه مورد نظر یافت نشد.</p>
      <Link href="/" className="btn-primary mt-6">
        بازگشت به صفحه اصلی
      </Link>
    </div>
  );
}
