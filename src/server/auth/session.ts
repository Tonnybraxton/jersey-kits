import { SignJWT, jwtVerify } from "jose";

export const SESSION_COOKIE = "pk_session";
export type SessionRole = "CUSTOMER" | "STAFF" | "ADMIN" | "SUPER_ADMIN";
export interface SessionClaims { sub: string; email: string; role: SessionRole }

function secret() {
  const value = process.env.AUTH_SECRET;
  if (!value || value.length < 32) throw new Error("AUTH_SECRET must contain at least 32 characters");
  return new TextEncoder().encode(value);
}

export async function createSessionToken(claims: SessionClaims) {
  return new SignJWT({ email: claims.email, role: claims.role }).setProtectedHeader({ alg: "HS256" }).setSubject(claims.sub).setIssuedAt().setExpirationTime("7d").sign(secret());
}

export async function verifySessionToken(token: string): Promise<SessionClaims | null> {
  try {
    const { payload } = await jwtVerify(token, secret());
    if (!payload.sub || typeof payload.email !== "string" || typeof payload.role !== "string") return null;
    if (!["CUSTOMER", "STAFF", "ADMIN", "SUPER_ADMIN"].includes(payload.role)) return null;
    return { sub: payload.sub, email: payload.email, role: payload.role as SessionRole };
  } catch { return null; }
}
