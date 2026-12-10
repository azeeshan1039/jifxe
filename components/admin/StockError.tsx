export function StockError() {
  return (
    <p className="mb-6 bg-paper p-4 text-sm text-red-700">
      This order can&apos;t be restored — there isn&apos;t enough stock left for its items. Increase the
      product quantity first, then change the status again.
    </p>
  );
}
