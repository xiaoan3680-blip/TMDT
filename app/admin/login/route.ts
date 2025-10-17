import { NextRequest, NextResponse } from "next/server";
import { verifyCSRF } from "@/lib/csrf";

export async function POST(req: NextRequest) {
  const formData = await req.formData();
  const csrf = (formData.get("_csrf") || "").toString();
  const url = new URL(req.url);
  if (!verifyCSRF(csrf)) return NextResponse.redirect(new URL("/admin/login?error=2", url));
  const password = (formData.get("password") || "").toString();
  const ok = password === (process.env.ADMIN_PASSWORD || "admin123");
  if (!ok) return NextResponse.redirect(new URL("/admin/login?error=1", url));
  const res = NextResponse.redirect(new URL("/admin", url));
  res.cookies.set({ name: "admin", value: "ok", httpOnly: true, sameSite: "lax", secure: true, path: "/", maxAge: 60 * 60 * 6 });
  return res;
}
