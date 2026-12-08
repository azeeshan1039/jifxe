"use client";

import { useRef, useState } from "react";
import { uploadImagesAction } from "@/app/actions/admin";

export function ImageUpload({
  name = "images",
  defaultUrls = [],
}: {
  name?: string;
  defaultUrls?: string[];
}) {
  const [urls, setUrls] = useState(defaultUrls);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const busyRef = useRef(false);

  async function addFiles(list: FileList | File[]) {
    const files = Array.from(list).filter((f) => f.type.startsWith("image/"));
    if (!files.length || busyRef.current) return;
    busyRef.current = true;
    setBusy(true);
    setError("");
    const fd = new FormData();
    files.forEach((f) => fd.append("files", f));
    const res = await uploadImagesAction(fd);
    busyRef.current = false;
    setBusy(false);
    if (res.ok) setUrls((current) => [...current, ...res.urls]);
    else setError(res.error);
  }

  function move(index: number, dir: -1 | 1) {
    setUrls((current) => {
      const next = index + dir;
      if (next < 0 || next >= current.length) return current;
      const copy = [...current];
      [copy[index], copy[next]] = [copy[next], copy[index]];
      return copy;
    });
  }

  return (
    <div>
      <span className="text-[11px] tracking-[0.16em] text-mute">PRODUCT IMAGES</span>
      <p className="mt-1 text-[12px] text-mute">
        Select several files at once. First image is the main photo, second is the hover image on shop cards.
      </p>
      <input type="hidden" name={name} value={urls.join("\n")} />

      <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
        {urls.map((url, i) => (
          <div key={`${url}-${i}`} className="relative aspect-[0.73/1] overflow-hidden bg-[#eee]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={url} alt="" className="h-full w-full object-cover" />
            {i === 0 && <Badge>MAIN</Badge>}
            {i === 1 && <Badge>HOVER</Badge>}
            <div className="absolute inset-x-0 bottom-0 flex justify-between bg-black/55 px-1 py-1 text-[9px] tracking-[0.12em] text-white">
              <button type="button" disabled={i === 0} onClick={() => move(i, -1)} className="px-1 disabled:opacity-30">
                ←
              </button>
              <button type="button" onClick={() => setUrls((current) => current.filter((_, idx) => idx !== i))}>
                REMOVE
              </button>
              <button
                type="button"
                disabled={i === urls.length - 1}
                onClick={() => move(i, 1)}
                className="px-1 disabled:opacity-30"
              >
                →
              </button>
            </div>
          </div>
        ))}

        <label
          className="flex aspect-[0.73/1] cursor-pointer flex-col items-center justify-center border border-dashed border-[#bbb] bg-[#f7f7f5] px-3 text-center text-[10px] tracking-[0.14em]"
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            if (e.dataTransfer.files.length) void addFiles(e.dataTransfer.files);
          }}
        >
          <input
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            disabled={busy}
            onChange={(e) => {
              if (e.target.files) void addFiles(e.target.files);
              e.target.value = "";
            }}
          />
          {busy ? "UPLOADING…" : "ADD IMAGES"}
          <span className="mt-2 text-[8px] tracking-[0.12em] text-mute">CLICK OR DROP · MULTIPLE</span>
        </label>
      </div>
      {error && <p className="mt-2 text-sm text-red-700">{error}</p>}
    </div>
  );
}

function Badge({ children }: { children: string }) {
  return (
    <span className="absolute left-2 top-2 bg-ink px-1.5 py-0.5 text-[7px] tracking-[0.14em] text-white">
      {children}
    </span>
  );
}
