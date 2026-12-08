import { savePageAction } from "@/app/actions/admin";
import { getPage } from "@/lib/db";
import { notFound, redirect } from "next/navigation";

export default async function EditPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = await getPage(slug);
  if (!page) notFound();
  const sections = page.sections.map((s) => `${s.heading}\n${s.body}`).join("\n---\n");

  return (
    <div className="max-w-3xl">
      <p className="label">CONTENT</p>
      <h1 className="display-section mb-8 mt-2">{page.title}</h1>
      <form
        className="space-y-5 bg-paper p-6"
        action={async (fd) => {
          "use server";
          await savePageAction(fd);
          redirect("/admin/pages");
        }}
      >
        <input type="hidden" name="slug" value={page.slug} />
        <label className="block">
          <span className="text-[11px] tracking-[0.16em] text-mute">TITLE</span>
          <input name="title" defaultValue={page.title} className="mt-2 w-full border border-line px-3 py-3" />
        </label>
        <label className="block">
          <span className="text-[11px] tracking-[0.16em] text-mute">EYEBROW</span>
          <input name="eyebrow" defaultValue={page.eyebrow} className="mt-2 w-full border border-line px-3 py-3" />
        </label>
        <label className="block">
          <span className="text-[11px] tracking-[0.16em] text-mute">INTRO</span>
          <textarea name="body" rows={4} defaultValue={page.body} className="mt-2 w-full border border-line px-3 py-3" />
        </label>
        <label className="block">
          <span className="text-[11px] tracking-[0.16em] text-mute">SECTIONS (heading, then body, split with ---)</span>
          <textarea name="sections" rows={12} defaultValue={sections} className="mt-2 w-full border border-line px-3 py-3" />
        </label>
        <button className="bg-ink px-8 py-3 text-[11px] tracking-[0.16em] text-white">SAVE PAGE</button>
      </form>
    </div>
  );
}
