import { cookies } from "next/headers";

import { SESSION_COOKIE, verifySessionToken } from "./session";

export async function currentSession() {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  return token ? verifySessionToken(token) : null;
}

export async function currentStaffSession() {
  const session = await currentSession();
  return session && ["STAFF", "ADMIN", "SUPER_ADMIN"].includes(session.role) ? session : null;
}
