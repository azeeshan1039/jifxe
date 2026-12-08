"use client";

import Image from "next/image";
import { useState } from "react";
import type { ProductImage } from "@/lib/types";

export function ProductGallery({ images, name }: { images: ProductImage[]; name: string }) {
  const [active, setActive] = useState(0);
  const current = images[active] ?? images[0];

  return (
    <div className="gallery">
      <div className="thumbnails">
        {images.map((img, i) => (
          <button
            key={img.url + i}
            type="button"
            onClick={() => setActive(i)}
            className={i === active ? "selected" : ""}
          >
            <Image src={img.url} alt="" fill className="object-cover" sizes="90px" />
          </button>
        ))}
      </div>
      <div className="main-image">
        {current && (
          <Image
            src={current.url}
            alt={current.alt || name}
            fill
            priority
            className="object-cover"
            sizes="(max-width: 900px) 100vw, 55vw"
          />
        )}
        <span>HOVER TO ZOOM</span>
      </div>
    </div>
  );
}
