import { AnnouncementBar } from "@/components/store/AnnouncementBar";
import { Footer } from "@/components/store/Footer";
import { Header } from "@/components/store/Header";
import { cartCount, getCart } from "@/lib/cart";
import { getSettings } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function StoreLayout({ children }: { children: React.ReactNode }) {
  const [settings, cart] = await Promise.all([getSettings(), getCart()]);
  return (
    <div className="flex min-h-screen flex-col">
      <AnnouncementBar text={settings.announcement} />
      <Header cartCount={cartCount(cart)} />
      <main className="flex-1">{children}</main>
      <Footer settings={settings} />
    </div>
  );
}
