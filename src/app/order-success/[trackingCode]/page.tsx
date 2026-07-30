import Link from "next/link";
import { notFound } from "next/navigation";
import db from "@/lib/db";
import { rowToOrder, formatToman, formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function OrderSuccessPage({ params }: { params: Promise<{ trackingCode: string }> }) {
  const { trackingCode } = await params;
  const row = db.prepare("SELECT * FROM orders WHERE trackingCode = ?").get(trackingCode) as any;
  if (!row) notFound();
  const order = rowToOrder(row);

  return (
    <div className="container-x py-14">
      <div className="mx-auto max-w-2xl text-center">
        <div className="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-full bg-green-100 text-3xl dark:bg-green-900/30">
          ✓
        </div>
        <h1 className="text-2xl font-extrabold">سفارش شما با موفقیت ثبت شد</h1>
        <p className="mt-2 text-black/60 dark:text-white/60">
          کد پیگیری خود را نزد خود نگه دارید تا از وضعیت سفارش مطلع شوید.
        </p>

        <div className="card mx-auto mt-8 max-w-md p-6 text-right">
          <div className="flex items-center justify-between border-b border-black/10 pb-3 dark:border-white/10">
            <span className="text-sm">کد پیگیری</span>
            <span className="font-mono text-lg font-extrabold text-gold">{order.trackingCode}</span>
          </div>
          <div className="flex items-center justify-between border-b border-black/10 py-3 dark:border-white/10">
            <span className="text-sm">تاریخ خرید</span>
            <span className="text-sm">{formatDate(order.createdAt)}</span>
          </div>
          <div className="flex items-center justify-between py-3">
            <span className="text-sm">مبلغ نهایی</span>
            <span className="font-bold">{formatToman(order.total)}</span>
          </div>

          <div className="mt-2 space-y-2 text-right">
            <h3 className="text-sm font-bold">محصولات خریداری‌شده</h3>
            {order.items.map((it, i) => (
              <div key={i} className="flex justify-between text-xs text-black/70 dark:text-white/70">
                <span>{it.name} ({it.color}/{it.size}) × {it.qty}</span>
                <span>{formatToman(it.price * it.qty)}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <a href={`/api/invoice/${order.trackingCode}`} className="btn-outline">
            دانلود فاکتور PDF
          </a>
          <Link href={`/payment/${order.trackingCode}`} className="btn-primary">
            پرداخت کارت به کارت
          </Link>
        </div>

        <p className="mt-6 text-sm text-black/50 dark:text-white/50">
          می‌توانید وضعیت سفارش را با کد پیگیری از{" "}
          <Link href="/account/orders" className="text-gold hover:underline">پنل کاربری</Link> پیگیری کنید.
        </p>
      </div>
    </div>
  );
}
