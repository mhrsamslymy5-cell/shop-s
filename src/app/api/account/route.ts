import { NextRequest, NextResponse } from "next/server";
import db from "@/lib/db";
import { rowToOrder } from "@/lib/utils";
import { getUserSession } from "@/lib/auth";

export async function GET() {
  const session = await getUserSession();
  if (!session) return NextResponse.json({ error: "وارد نشده‌اید" }, { status: 401 });

  const user = db.prepare("SELECT id, firstName, lastName, phone, address FROM users WHERE id = ?").get(session.userId);
  const orders = db
    .prepare("SELECT * FROM orders WHERE userId = ? ORDER BY createdAt DESC")
    .all(session.userId) as any[];

  return NextResponse.json({ user, orders: orders.map(rowToOrder) });
}

export async function PUT(req: NextRequest) {
  const session = await getUserSession();
  if (!session) return NextResponse.json({ error: "وارد نشده‌اید" }, { status: 401 });

  const { address } = await req.json();
  db.prepare("UPDATE users SET address = ? WHERE id = ?").run(address, session.userId);
  return NextResponse.json({ ok: true });
}
