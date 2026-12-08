import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const COOKIE = "jifxe_admin";

async function expectedToken() {
  const secret = process.env.AUTH_SECRET || "jifxe-dev-secret-change-me-please-use-32chars";
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode("jifxe-admin-ok"));
  return Array.from(new Uint8Array(sig), (b) => b.toString(16).padStart(2, "0")).join("");
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (!pathname.startsWith("/admin") || pathname.startsWith("/admin/login")) {
    return NextResponse.next();
  }
  const cookie = request.cookies.get(COOKIE)?.value;
  if (!cookie || cookie !== (await expectedToken())) {
    const url = request.nextUrl.clone();
    url.pathname = "/admin/login";
    url.searchParams.set("from", pathname);
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
