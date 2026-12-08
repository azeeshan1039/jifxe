import { reviewAction } from "@/app/actions/admin";
import { getReviews } from "@/lib/db";

export default async function AdminReviews() {
  const reviews = await getReviews({ includeUnpublished: true });
  return (
    <div>
      <p className="label">SOCIAL PROOF</p>
      <h1 className="display-section mb-8 mt-2">REVIEWS.</h1>
      <div className="space-y-4">
        {reviews.map((r) => (
          <article key={r.id} className="bg-paper p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-sm font-medium">
                  {r.author} · {r.city} · {r.rating}★
                </p>
                <p className="mt-2 max-w-2xl text-[15px] font-light">“{r.body}”</p>
                <p className="mt-2 text-[11px] tracking-[0.12em] text-mute">
                  {r.published ? "PUBLISHED" : "PENDING"} {r.productId ? `· ${r.productId}` : "· HOMEPAGE"}
                </p>
              </div>
              <div className="flex gap-2">
                <form action={reviewAction}>
                  <input type="hidden" name="id" value={r.id} />
                  <input type="hidden" name="op" value={r.published ? "unpublish" : "publish"} />
                  <button className="border border-ink px-3 py-2 text-[11px] tracking-[0.12em]">
                    {r.published ? "UNPUBLISH" : "PUBLISH"}
                  </button>
                </form>
                <form action={reviewAction}>
                  <input type="hidden" name="id" value={r.id} />
                  <input type="hidden" name="op" value="delete" />
                  <button className="px-3 py-2 text-[11px] tracking-[0.12em] text-mute">DELETE</button>
                </form>
              </div>
            </div>
          </article>
        ))}
        {reviews.length === 0 && <p className="text-mute">No reviews.</p>}
      </div>
    </div>
  );
}
