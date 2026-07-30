import { notFound } from "next/navigation";
import db from "@/lib/db";
import PaymentForm from "@/components/PaymentForm";

export const dynamic = "force-dynamic";

export default async function PaymentPage({ params }: { params: Promise<{ trackingCode: string }> }) {
  const { trackingCode } = await params;
  const order = db.prepare("SELECT id FROM orders WHERE trackingCode = ?").get(trackingCode);
  if (!order) notFound();

  const cardNumber = process.env.STORE_CARD_NUMBER || "6037-9917-0000-0000";
  const cardOwner = process.env.STORE_CARD_OWNER || "نام صاحب فروشگاه";

  return (
    <div className="container-x max-w-lg py-14">
      <h1 className="mb-6 text-center text-2xl font-extrabold">پرداخت کارت به کارت</h1>
      <PaymentForm trackingCode={trackingCode} cardNumber={cardNumber} cardOwner={cardOwner} />
    </div>
  );
}
