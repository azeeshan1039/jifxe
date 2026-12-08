import { promises as fs } from "fs";
import path from "path";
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

async function ensureStore(): Promise<Store> {
  try {
    const raw = await fs.readFile(file, "utf8");
    return JSON.parse(raw) as Store;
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
