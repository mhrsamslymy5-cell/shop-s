import { redirect } from "next/navigation";
import Link from "next/link";
import { getUserSession } from "@/lib/auth";
import db from "@/lib/db";
import LogoutButton from "@/components/LogoutButton";
import AddressForm from "@/components/AddressForm";

export const dynamic = "force-dynamic";

export default async function AccountPage() {
  const session = await getUserSession();
  if (!session) redirect("/account/login");

  const user = db
    .prepare("SELECT id, firstName, lastName, phone, address FROM users WHERE id = ?")
    .get(session.userId) as any;

  const orderCount = (
    db.prepare("SELECT COUNT(*) as c FROM orders WHERE userId = ?").get(session.userId) as any
  ).c;

  return (
    <div className="container-x max-w-3xl py-14">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold">
            سلام {user.firstName} {user.lastName} 👋
          </h1>
          <p className="text-sm text-black/60 dark:text-white/60">{user.phone}</p>
        </div>
        <LogoutButton />
      </div>

      <div className="mb-8 grid gap-4 sm:grid-cols-2">
        <Link href="/account/orders" className="card p-6 hover:border-gold">
          <div className="text-3xl">📦</div>
          <h3 className="mt-2 font-bold">سفارش‌های من</h3>
          <p className="text-sm text-black/60 dark:text-white/60">{orderCount} سفارش ثبت‌شده</p>
        </Link>
        <Link href="/products" className="card p-6 hover:border-gold">
          <div className="text-3xl">🛍️</div>
          <h3 className="mt-2 font-bold">ادامه خرید</h3>
          <p className="text-sm text-black/60 dark:text-white/60">مشاهده محصولات جدید</p>
        </Link>
      </div>

      <AddressForm initialAddress={user.address || ""} />
    </div>
  );
}
