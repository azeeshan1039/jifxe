export function formatPkr(amount: number) {
  return `PKR ${Math.round(amount).toLocaleString("en-US")}`;
}

export function formatDate(iso: string) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, "0");
  const day = String(d.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function shippingCost(
  subtotal: number,
  fee: number,
  threshold: number,
) {
  if (subtotal <= 0) return 0;
  return subtotal >= threshold ? 0 : fee;
}

export function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function orderNumberFrom(date: Date, seq: number) {
  const y = date.getFullYear();
  return `JX-${y}-${String(seq).padStart(4, "0")}`;
}
