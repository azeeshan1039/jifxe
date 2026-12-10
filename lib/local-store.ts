import { promises as fs } from "fs";
import path from "path";
import { DEFAULT_CARE, DEFAULT_QUANTITY, DEFAULT_SHIPPING_NOTE } from "@/lib/catalog-defaults";
import { seedPages, seedProducts, seedReviews, defaultSettings } from "@/lib/seed-data";
import type {
  Order,
  PageContent,
  Product,
  Review,
  SiteSettings,
  Subscriber,
} from "@/lib/types";

type Store = {
  products: Product[];
  reviews: Review[];
  pages: PageContent[];
  settings: SiteSettings;
  orders: Order[];
  subscribers: Subscriber[];
};

const file = path.join(process.cwd(), ".data", "store.json");

function normalizeStore(store: Store): Store {
  store.settings = { ...defaultSettings, ...store.settings };
  const staleContact =
    !store.settings.location ||
    store.settings.email === "care@jifxe.com" ||
    store.settings.phone.includes("123 4567") ||
    store.settings.shippingFee === 350;
  if (staleContact) {
    store.settings = {
      ...store.settings,
      email: defaultSettings.email,
      phone: defaultSettings.phone,
      location: defaultSettings.location,
      shippingFee: defaultSettings.shippingFee,
      whatsapp: defaultSettings.whatsapp,
      instagram: "",
      facebook: "",
      pinterest: "",
    };
  }
  store.products = store.products.map((p) => ({
    ...p,
    quantity: typeof p.quantity === "number" ? p.quantity : DEFAULT_QUANTITY,
    care: p.care || DEFAULT_CARE,
    shippingNote: p.shippingNote || DEFAULT_SHIPPING_NOTE,
  }));
  store.pages = store.pages.map((page) => {
    const next = seedPages.find((p) => p.slug === page.slug);
    if (!next) return page;
    const blob = JSON.stringify(page);
    if (
      blob.includes("Karachi") ||
      blob.includes("care@jifxe.com") ||
      blob.includes("PKR 350") ||
      blob.includes("Cash on Delivery") ||
      blob.includes("WhatsApp")
    ) {
      return next;
    }
    return page;
  });
  return store;
}

async function ensureStore(): Promise<Store> {
  try {
    const raw = await fs.readFile(file, "utf8");
    return normalizeStore(JSON.parse(raw) as Store);
  } catch {
    const initial: Store = {
      products: seedProducts,
      reviews: seedReviews,
      pages: seedPages,
      settings: defaultSettings,
      orders: [],
      subscribers: [],
    };
    await fs.mkdir(path.dirname(file), { recursive: true });
    await fs.writeFile(file, JSON.stringify(initial, null, 2));
    return initial;
  }
}

async function writeStore(store: Store) {
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, JSON.stringify(store, null, 2));
}

export async function localGetStore() {
  return ensureStore();
}

export async function localSetStore(store: Store) {
  await writeStore(store);
}

export async function localMutate(mutator: (store: Store) => void | Promise<void>) {
  const store = await ensureStore();
  await mutator(store);
  await writeStore(store);
  return store;
}
