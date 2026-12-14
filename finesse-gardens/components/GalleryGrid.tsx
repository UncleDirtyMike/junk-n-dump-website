"use client";

import { useEffect, useState } from "react";
import { photos, photoSrc } from "@/lib/photos";

export function GalleryGrid() {
  const [active, setActive] = useState<number | null>(null);
  const photo = active === null ? null : photos[active];

  useEffect(() => {
    if (active === null) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setActive(null);
      if (event.key === "ArrowRight") setActive((value) => (value === null ? value : (value + 1) % photos.length));
      if (event.key === "ArrowLeft") {
        setActive((value) => (value === null ? value : (value + photos.length - 1) % photos.length));
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  return (
    <>
      <div className="gallery-grid">
        {photos.map((item, index) => (
          <figure key={item.id} className={item.width > item.height ? "wide" : undefined} style={{ margin: 0 }}>
            <button type="button" onClick={() => setActive(index)} aria-label={`Open photo: ${item.caption}`}>
              <img
                src={photoSrc(item.id, "card")}
                alt={item.alt}
                width={item.width}
                height={item.height}
                loading="lazy"
              />
            </button>
            <figcaption style={{ marginTop: "0.45rem" }}>{item.caption}</figcaption>
          </figure>
        ))}
      </div>
      {photo ? (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={photo.caption} onClick={() => setActive(null)}>
          <img src={photoSrc(photo.id)} alt={photo.alt} onClick={(event) => event.stopPropagation()} />
          <button className="btn btn-ghost" type="button" style={{ position: "absolute", top: 16, right: 16 }} onClick={() => setActive(null)}>
            Close
          </button>
        </div>
      ) : null}
    </>
  );
}
