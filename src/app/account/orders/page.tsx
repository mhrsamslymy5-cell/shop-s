import { redirect } from "next/navigation";
import Link from "next/link";
import { getUserSession } from "@/lib/auth";
import db from "@/lib/db";
import { rowToOrder, formatToman, formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function OrdersHistoryPage() {
  const session = await getUserSession();
  if (!session) redirect("/account/login");

  const rows = db
    .prepare("SELECT * FROM orders WHERE userId = ? ORDER BY createdAt DESC")
    .all(session.userId) as any[];
  const orders = rows.map(rowToOrder);

  return (
    <div className="container-x max-w-3xl py-14">
      <h1 className="mb-6 text-2xl font-extrabold">سفارش‌های من</h1>

      {orders.length === 0 ? (
        <div className="card p-8 text-center text-black/60 dark:text-white/60">
          هنوز سفارشی ثبت نکرده‌اید.
          <div className="mt-4">
            <Link href="/products" className="btn-primary inline-flex">مشاهده محصولات</Link>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order.id} className="card p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="font-mono font-bold text-gold">{order.trackingCode}</span>
                  <span className="mr-3 text-sm text-black/50 dark:text-white/50">
                    {formatDate(order.createdAt)}
                  </span>
                </div>
                <span className="rounded-full bg-neutral-100 px-3 py-1 text-xs dark:bg-neutral-800">
                  {order.shippingStatus}
                </span>
              </div>

              <div className="mt-3 space-y-1">
                {order.items.map((it, i) => (
                  <div key={i} className="flex justify-between text-sm text-black/70 dark:text-white/70">
                    <span>{it.name} ({it.color}/{it.size}) × {it.qty}</span>
                    <span>{formatToman(it.price * it.qty)}</span>
                  </div>
                ))}
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-black/10 pt-3 dark:border-white/10">
                <span className="font-bold">{formatToman(order.total)}</span>
                <div className="flex gap-3 text-sm">
                  <a href={`/api/invoice/${order.trackingCode}`} className="text-gold hover:underline">
                    دانلود فاکتور
                  </a>
                  {order.paymentStatus === "در انتظار پرداخت" && (
                    <Link href={`/payment/${order.trackingCode}`} className="text-gold hover:underline">
                      پرداخت
                    </Link>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
