import { NextResponse } from "next/server";
import { cookieName, expectedAdminToken, loginAdmin } from "@/lib/admin-auth";

export async function POST(request: Request) {
  const form = await request.formData();
  const token = await loginAdmin(
    String(form.get("email") ?? ""),
    String(form.get("password") ?? ""),
  );
  const url = new URL(request.url);
  if (!token) {
    return NextResponse.redirect(new URL("/admin/login?error=1", url.origin), 303);
  }
  const res = NextResponse.redirect(new URL("/admin", url.origin), 303);
  res.cookies.set(cookieName(), typeof token === "string" ? token : await expectedAdminToken(), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
  return res;
}
