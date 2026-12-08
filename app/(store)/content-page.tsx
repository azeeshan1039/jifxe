import { getPage } from "@/lib/db";
import { notFound } from "next/navigation";

export async function ContentPage({ slug }: { slug: string }) {
  const page = await getPage(slug);
  if (!page) notFound();

  return (
    <div className="px-[5vw] py-[90px] pb-[130px]">
      <p className="label text-ink">{page.eyebrow}</p>
      <h1 className="display-page my-[25px]">{page.title}</h1>
      <p className="mt-2 max-w-2xl whitespace-pre-line text-[13px] leading-[1.8] text-soft">{page.body}</p>
      <div className="mt-16 max-w-2xl space-y-10">
        {page.sections.map((s) => (
          <section key={s.heading} className="border-t border-line pt-8">
            <h2 className="font-display text-[22px] font-light tracking-[-0.03em]">{s.heading}</h2>
            <p className="mt-3 whitespace-pre-line text-[13px] leading-[1.8] text-soft">{s.body}</p>
          </section>
        ))}
      </div>
    </div>
  );
}
