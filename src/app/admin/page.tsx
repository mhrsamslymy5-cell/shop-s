import { redirect } from "next/navigation";
import Link from "next/link";
import { getAdminSession } from "@/lib/auth";
import db from "@/lib/db";
import { formatToman } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");

  const productCount = (db.prepare("SELECT COUNT(*) as c FROM products").get() as any).c;
  const orderCount = (db.prepare("SELECT COUNT(*) as c FROM orders").get() as any).c;
  const pendingOrders = (
    db.prepare("SELECT COUNT(*) as c FROM orders WHERE paymentStatus = 'در انتظار تایید'").get() as any
  ).c;
  const totalRevenue = (
    db.prepare("SELECT COALESCE(SUM(total), 0) as s FROM orders WHERE paymentStatus = 'پرداخت تایید شد'").get() as any
  ).s;

  const recentOrders = db.prepare("SELECT * FROM orders ORDER BY createdAt DESC LIMIT 5").all() as any[];

  return (
    <div>
      <h1 className="mb-6 text-2xl font-extrabold">داشبورد</h1>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="card p-5">
          <div className="text-2xl">👕</div>
          <div className="mt-2 text-2xl font-extrabold">{productCount}</div>
          <div className="text-sm text-black/60 dark:text-white/60">تعداد محصولات</div>
        </div>
        <div className="card p-5">
          <div className="text-2xl">📦</div>
          <div className="mt-2 text-2xl font-extrabold">{orderCount}</div>
          <div className="text-sm text-black/60 dark:text-white/60">کل سفارش‌ها</div>
        </div>
        <div className="card p-5">
          <div className="text-2xl">⏳</div>
          <div className="mt-2 text-2xl font-extrabold">{pendingOrders}</div>
          <div className="text-sm text-black/60 dark:text-white/60">در انتظار تایید پرداخت</div>
        </div>
        <div className="card p-5">
          <div className="text-2xl">💰</div>
          <div className="mt-2 text-xl font-extrabold">{formatToman(totalRevenue)}</div>
          <div className="text-sm text-black/60 dark:text-white/60">درآمد تایید شده</div>
        </div>
      </div>

      <div className="mt-8 flex gap-3">
        <Link href="/admin/products/new" className="btn-primary">+ افزودن محصول جدید</Link>
        <Link href="/admin/orders" className="btn-outline">مشاهده سفارش‌ها</Link>
      </div>

      <div className="mt-8">
        <h2 className="mb-4 text-lg font-bold">آخرین سفارش‌ها</h2>
        <div className="card overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-neutral-50 dark:bg-neutral-900">
              <tr>
                <th className="p-3 text-right">کد پیگیری</th>
                <th className="p-3 text-right">مشتری</th>
                <th className="p-3 text-right">مبلغ</th>
                <th className="p-3 text-right">وضعیت</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((o) => (
                <tr key={o.id} className="border-t border-black/5 dark:border-white/10">
                  <td className="p-3">
                    <Link href={`/admin/orders/${o.id}`} className="font-mono text-gold hover:underline">
                      {o.trackingCode}
                    </Link>
                  </td>
                  <td className="p-3">{o.firstName} {o.lastName}</td>
                  <td className="p-3">{formatToman(o.total)}</td>
                  <td className="p-3">{o.shippingStatus}</td>
                </tr>
              ))}
              {recentOrders.length === 0 && (
                <tr><td colSpan={4} className="p-6 text-center text-black/50 dark:text-white/50">سفارشی ثبت نشده</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
