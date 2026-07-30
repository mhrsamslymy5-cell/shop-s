import { notFound } from "next/navigation";
import Image from "next/image";
import db from "@/lib/db";
import { rowToOrder, formatToman, formatDate } from "@/lib/utils";
import OrderStatusForm from "@/components/OrderStatusForm";

export const dynamic = "force-dynamic";

export default async function AdminOrderDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const row = db.prepare("SELECT * FROM orders WHERE id = ?").get(Number(id)) as any;
  if (!row) notFound();
  const order = rowToOrder(row);

  return (
    <div>
      <h1 className="mb-6 text-2xl font-extrabold">
        سفارش <span className="font-mono text-gold">{order.trackingCode}</span>
      </h1>

      <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
        <div className="space-y-6">
          <div className="card p-6">
            <h3 className="mb-3 font-bold">اطلاعات مشتری</h3>
            <div className="grid gap-2 text-sm sm:grid-cols-2">
              <p><span className="text-black/50 dark:text-white/50">نام: </span>{order.firstName} {order.lastName}</p>
              <p><span className="text-black/50 dark:text-white/50">تلفن: </span>{order.phone}</p>
              <p><span className="text-black/50 dark:text-white/50">استان: </span>{order.province}</p>
              <p><span className="text-black/50 dark:text-white/50">شهر: </span>{order.city}</p>
              <p className="sm:col-span-2"><span className="text-black/50 dark:text-white/50">آدرس: </span>{order.address}</p>
              <p><span className="text-black/50 dark:text-white/50">کد پستی: </span>{order.postalCode}</p>
              <p><span className="text-black/50 dark:text-white/50">تاریخ: </span>{formatDate(order.createdAt)}</p>
              {order.notes && <p className="sm:col-span-2"><span className="text-black/50 dark:text-white/50">توضیحات: </span>{order.notes}</p>}
            </div>
          </div>

          <div className="card p-6">
            <h3 className="mb-3 font-bold">محصولات خریداری‌شده</h3>
            <div className="space-y-3">
              {order.items.map((it, i) => (
                <div key={i} className="flex items-center justify-between border-b border-black/5 pb-3 text-sm last:border-0 dark:border-white/10">
                  <span>{it.name} ({it.color}/{it.size}) × {it.qty}</span>
                  <span className="font-medium">{formatToman(it.price * it.qty)}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 space-y-1 border-t border-black/10 pt-4 text-sm dark:border-white/10">
              <div className="flex justify-between"><span>جمع کل</span><span>{formatToman(order.subtotal)}</span></div>
              <div className="flex justify-between"><span>هزینه ارسال</span><span>{formatToman(order.shippingCost)}</span></div>
              <div className="flex justify-between text-base font-extrabold"><span>مبلغ نهایی</span><span>{formatToman(order.total)}</span></div>
            </div>
          </div>

          {order.receiptImage && (
            <div className="card p-6">
              <h3 className="mb-3 font-bold">تصویر رسید پرداخت</h3>
              <div className="relative h-80 w-full max-w-sm overflow-hidden rounded-xl">
                <Image src={order.receiptImage} alt="رسید پرداخت" fill className="object-contain" />
              </div>
            </div>
          )}
        </div>

        <OrderStatusForm
          trackingCode={order.trackingCode}
          paymentStatus={order.paymentStatus}
          shippingStatus={order.shippingStatus}
        />
      </div>
    </div>
  );
}
