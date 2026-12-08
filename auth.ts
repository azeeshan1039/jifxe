import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";

export const { handlers, signIn, signOut, auth } = NextAuth({
  trustHost: true,
  secret: process.env.AUTH_SECRET,
  pages: {
    signIn: "/admin/login",
  },
  session: { strategy: "jwt" },
  providers: [
    Credentials({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      authorize: async (credentials) => {
        const email = String(credentials?.email ?? "");
        const password = String(credentials?.password ?? "");
        const adminEmail = process.env.ADMIN_EMAIL ?? "admin@jifxe.com";
        const adminPassword = process.env.ADMIN_PASSWORD ?? "jifxe-admin";
        if (email === adminEmail && password === adminPassword) {
          return { id: "admin", email, name: "JIFXE Admin" };
        }
        return null;
      },
    }),
  ],
});
