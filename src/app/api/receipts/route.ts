import { NextRequest, NextResponse } from "next/server";
import db from "@/lib/db";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { trackingCode, imageUrl } = body;

  const order = db.prepare("SELECT * FROM orders WHERE trackingCode = ?").get(trackingCode);
  if (!order) return NextResponse.json({ error: "کد پیگیری نامعتبر است" }, { status: 404 });

  db.prepare(
    "UPDATE orders SET receiptImage = ?, paymentStatus = 'در انتظار تایید' WHERE trackingCode = ?"
  ).run(imageUrl, trackingCode);

  return NextResponse.json({ ok: true });
}
