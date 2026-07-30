import { NextRequest, NextResponse } from "next/server";
import db from "@/lib/db";
import { rowToOrder } from "@/lib/utils";
import { getAdminSession } from "@/lib/auth";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ trackingCode: string }> }) {
  const { trackingCode } = await params;
  const row = db.prepare("SELECT * FROM orders WHERE trackingCode = ?").get(trackingCode) as any;
  if (!row) return NextResponse.json({ error: "سفارشی با این کد پیگیری یافت نشد" }, { status: 404 });
  return NextResponse.json({ order: rowToOrder(row) });
}

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ trackingCode: string }> }) {
  const admin = await getAdminSession();
  if (!admin) return NextResponse.json({ error: "دسترسی غیرمجاز" }, { status: 401 });

  const { trackingCode } = await params;
  const body = await req.json();

  const fields: string[] = [];
  const values: any = { trackingCode };
  if (body.paymentStatus) {
    fields.push("paymentStatus = @paymentStatus");
    values.paymentStatus = body.paymentStatus;
  }
  if (body.shippingStatus) {
    fields.push("shippingStatus = @shippingStatus");
    values.shippingStatus = body.shippingStatus;
  }
  if (body.receiptImage) {
    fields.push("receiptImage = @receiptImage");
    values.receiptImage = body.receiptImage;
  }
  if (fields.length === 0) return NextResponse.json({ error: "چیزی برای بروزرسانی نیست" }, { status: 400 });

  db.prepare(`UPDATE orders SET ${fields.join(", ")} WHERE trackingCode = @trackingCode`).run(values);
  return NextResponse.json({ ok: true });
}
