import { NextResponse } from "next/server";
import { z } from "zod";

import { createSessionToken, SESSION_COOKIE } from "@/server/auth/session";
import { verifyPassword } from "@/server/auth/password";
import { db } from "@/server/db/client";
import { clientKey, rateLimit } from "@/server/security/rate-limit";
import { isSameOrigin } from "@/server/security/origin";

const schema = z.object({ email: z.email().transform((value) => value.toLowerCase()), password: z.string().min(8).max(128) });

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return NextResponse.json({ error: "Invalid request origin." }, { status: 403 });
  const rate = rateLimit(`login:${clientKey(request)}`);
  if (!rate.allowed) return NextResponse.json({ error: "Too many login attempts. Try again later." }, { status: 429, headers: { "retry-after": String(rate.retryAfter) } });
  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Enter a valid email and password." }, { status: 400 });

  try {
    const user = await db.user.findUnique({ where: { email: parsed.data.email } });
    const valid = user?.passwordHash ? verifyPassword(parsed.data.password, user.passwordHash) : false;
    if (!user || !valid || user.status !== "ACTIVE") return NextResponse.json({ error: "Email or password is incorrect." }, { status: 401 });
    const token = await createSessionToken({ sub: user.id, email: user.email, role: user.role });
    const response = NextResponse.json({ user: { name: user.name, email: user.email, role: user.role } });
    response.cookies.set(SESSION_COOKIE, token, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: 60 * 60 * 24 * 7 });
    return response;
  } catch {
    return NextResponse.json({ error: "Authentication is unavailable until the database is configured." }, { status: 503 });
  }
}
