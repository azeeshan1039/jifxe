import { cookies } from "next/headers";

const COOKIE = "jifxe_admin";

async function hmac(value: string) {
  const secret = process.env.AUTH_SECRET || "jifxe-dev-secret-change-me-please-use-32chars";
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(value));
  return Array.from(new Uint8Array(sig), (b) => b.toString(16).padStart(2, "0")).join("");
}

export async function expectedAdminToken() {
  return hmac("jifxe-admin-ok");
}

export function cookieName() {
  return COOKIE;
}

export async function loginAdmin(email: string, password: string) {
  const adminEmail = process.env.ADMIN_EMAIL ?? "admin@jifxe.com";
  const adminPassword = process.env.ADMIN_PASSWORD ?? "jifxe-admin";
  if (email !== adminEmail || password !== adminPassword) return false;
  const token = await expectedAdminToken();
  (await cookies()).set(COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
  return token;
}

export async function logoutAdmin() {
  (await cookies()).delete(COOKIE);
}

export async function isAdmin() {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return false;
  return token === (await expectedAdminToken());
}
