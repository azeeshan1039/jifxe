import { redirect } from "next/navigation";
import { BrandLogo } from "@/components/BrandLogo";
import { isAdmin } from "@/lib/admin-auth";

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ from?: string; error?: string }>;
}) {
  if (await isAdmin()) redirect("/admin");
  const { error } = await searchParams;

  return (
    <div className="flex min-h-screen items-center justify-center bg-mist px-6">
      <div className="w-full max-w-md bg-paper p-10">
        <div className="flex justify-center">
          <BrandLogo href="/" />
        </div>
        <h1 className="display-section mt-8">ADMIN.</h1>
        <p className="mt-2 text-sm text-mute">Sign in to manage the store.</p>
        {error && <p className="mt-4 text-sm text-red-700">Invalid credentials.</p>}
        <form action="/api/admin/login" method="post" className="mt-8 space-y-5">
          <label className="block">
            <span className="text-[11px] tracking-[0.16em] text-mute">EMAIL</span>
            <input
              name="email"
              type="email"
              required
              defaultValue="admin@jifxe.com"
              className="mt-2 w-full border border-line px-3 py-3"
            />
          </label>
          <label className="block">
            <span className="text-[11px] tracking-[0.16em] text-mute">PASSWORD</span>
            <input name="password" type="password" required className="mt-2 w-full border border-line px-3 py-3" />
          </label>
          <button type="submit" className="h-12 w-full bg-ink text-[11px] tracking-[0.2em] text-white">
            SIGN IN
          </button>
        </form>
      </div>
    </div>
  );
}
