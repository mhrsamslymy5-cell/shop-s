import { NextRequest, NextResponse } from "next/server";
import db from "@/lib/db";
import { rowToOrder } from "@/lib/utils";
import { generateTrackingCode } from "@/lib/utils";
import { getAdminSession, getUserSession } from "@/lib/auth";

export async function GET(req: NextRequest) {
  const admin = await getAdminSession();
  if (!admin) return NextResponse.json({ error: "دسترسی غیرمجاز" }, { status: 401 });

  const rows = db.prepare("SELECT * FROM orders ORDER BY createdAt DESC").all() as any[];
  return NextResponse.json({ orders: rows.map(rowToOrder) });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const user = await getUserSession();

  const items = body.items || [];
  const subtotal = items.reduce((sum: number, it: any) => sum + it.price * it.qty, 0);
  const shippingCost = subtotal > 2000000 || subtotal === 0 ? 0 : 45000;
  const total = subtotal + shippingCost;

  let trackingCode = generateTrackingCode();
  // ensure uniqueness
  while (db.prepare("SELECT 1 FROM orders WHERE trackingCode = ?").get(trackingCode)) {
    trackingCode = generateTrackingCode();
  }

  const info = db
    .prepare(`
      INSERT INTO orders (trackingCode, firstName, lastName, phone, province, city, address, postalCode, notes, items, subtotal, shippingCost, total, userId)
      VALUES (@trackingCode, @firstName, @lastName, @phone, @province, @city, @address, @postalCode, @notes, @items, @subtotal, @shippingCost, @total, @userId)
    `)
    .run({
      trackingCode,
      firstName: body.firstName,
      lastName: body.lastName,
      phone: body.phone,
      province: body.province,
      city: body.city,
      address: body.address,
      postalCode: body.postalCode,
      notes: body.notes || "",
      items: JSON.stringify(items),
      subtotal,
      shippingCost,
      total,
      userId: user?.userId || null,
    });

  return NextResponse.json({ id: info.lastInsertRowid, trackingCode, total });
}
