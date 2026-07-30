import jwt from "jsonwebtoken";
import { cookies } from "next/headers";

const SECRET = process.env.JWT_SECRET || "dev-secret-change-me";

export type AdminSession = { role: "admin" };
export type UserSession = { role: "user"; userId: number; firstName: string };

export function signSession(payload: AdminSession | UserSession) {
  return jwt.sign(payload, SECRET, { expiresIn: "30d" });
}

export function verifySession<T = AdminSession | UserSession>(token: string): T | null {
  try {
    return jwt.verify(token, SECRET) as T;
  } catch {
    return null;
  }
}

export async function getAdminSession() {
  const store = await cookies();
  const token = store.get("admin_session")?.value;
  if (!token) return null;
  const session = verifySession<AdminSession>(token);
  return session?.role === "admin" ? session : null;
}

export async function getUserSession() {
  const store = await cookies();
  const token = store.get("user_session")?.value;
  if (!token) return null;
  const session = verifySession<UserSession>(token);
  return session?.role === "user" ? session : null;
}
