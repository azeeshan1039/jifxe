import { deleteSubscriberAction } from "@/app/actions/admin";
import { formatDate } from "@/lib/format";
import { getSubscribers } from "@/lib/db";

export default async function AdminSubscribers() {
  const subscribers = await getSubscribers();
  return (
    <div>
      <p className="label">AUDIENCE</p>
      <h1 className="display-section mb-8 mt-2">SUBSCRIBERS.</h1>
      <div className="bg-paper">
        {subscribers.map((s) => (
          <div key={s.id} className="flex items-center justify-between border-b border-line px-6 py-4 text-sm">
            <div>
              <p>{s.email}</p>
              <p className="text-[11px] text-mute">{formatDate(s.createdAt)}</p>
            </div>
            <form action={deleteSubscriberAction}>
              <input type="hidden" name="id" value={s.id} />
              <button className="text-[11px] tracking-[0.12em] text-mute">DELETE</button>
            </form>
          </div>
        ))}
        {subscribers.length === 0 && <p className="p-8 text-mute">No subscribers yet.</p>}
      </div>
    </div>
  );
}
