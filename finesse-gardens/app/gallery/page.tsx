import type { Metadata } from "next";
import { GalleryGrid } from "@/components/GalleryGrid";

export const metadata: Metadata = {
  title: "Garden gallery",
  description:
    "Photos of gardens, planting, hedges, paths, and outdoor spaces from Finesse Gardens Ltd work in the Wellington region.",
  alternates: { canonical: "/gallery" },
  openGraph: {
    title: "Garden gallery | Finesse Gardens Ltd",
    description: "Garden photos from Finesse Gardens Ltd in the Wellington region.",
    url: "/gallery",
  },
};

export default function GalleryPage() {
  return (
    <div className="wrap" style={{ padding: "2rem 0 3rem" }}>
      <h1 style={{ fontSize: "clamp(2.2rem, 5vw, 3.6rem)" }}>Garden gallery</h1>
      <p>
        Photos from local gardens. Images with a visible face, a mailbox number, or a house number are left out. Select a photo to open it. Use the arrow keys to move between photos, and Escape to close.
      </p>
      <GalleryGrid />
    </div>
  );
}
