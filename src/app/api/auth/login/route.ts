import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import db from "@/lib/db";
import { signSession } from "@/lib/auth";

export async function POST(req: NextRequest) {
  const { phone, password } = await req.json();

  const user = db.prepare("SELECT * FROM users WHERE phone = ?").get(phone) as any;
  if (!user) return NextResponse.json({ error: "کاربری با این شماره یافت نشد" }, { status: 401 });

  const valid = await bcrypt.compare(password, user.passwordHash);
  if (!valid) return NextResponse.json({ error: "رمز عبور اشتباه است" }, { status: 401 });

  const token = signSession({ role: "user", userId: user.id, firstName: user.firstName });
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

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.delete("user_session");
  return res;
}
