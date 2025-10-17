import { cookies } from "next/headers";
import crypto from "crypto";

const CSRF_COOKIE = "csrf";

export function ensureCSRF() {
  const jar = cookies();
  const current = jar.get(CSRF_COOKIE)?.value;
  if (current) return current;
  const token = crypto.randomBytes(20).toString("hex");
  jar.set(CSRF_COOKIE, token, { httpOnly: true, sameSite: "lax", secure: true, path: "/" });
  return token;
}

export function verifyCSRF(tokenFromForm: string | null | undefined) {
  const tokenCookie = cookies().get(CSRF_COOKIE)?.value;
  return tokenCookie && tokenFromForm && tokenCookie === tokenFromForm;
}

export function CSRFInput() {
  const token = ensureCSRF();
  return <input type="hidden" name="_csrf" value={token} />;
}
