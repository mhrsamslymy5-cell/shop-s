import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import db from "@/lib/db";
import { signSession } from "@/lib/auth";

export async function POST(req: NextRequest) {
  const { firstName, lastName, phone, password } = await req.json();

  if (!firstName || !lastName || !phone || !password) {
    return NextResponse.json({ error: "لطفا همه فیلدها را پر کنید" }, { status: 400 });
  }

  const existing = db.prepare("SELECT id FROM users WHERE phone = ?").get(phone);
  if (existing) {
    return NextResponse.json({ error: "این شماره موبایل قبلا ثبت‌نام کرده است" }, { status: 400 });
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const info = db
    .prepare("INSERT INTO users (firstName, lastName, phone, passwordHash) VALUES (?, ?, ?, ?)")
    .run(firstName, lastName, phone, passwordHash);

  const token = signSession({ role: "user", userId: Number(info.lastInsertRowid), firstName });
  const res = NextResponse.json({ ok: true });
  res.cookies.set("user_session", token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24 * 30,
    path: "/",
  });
  return res;
}
