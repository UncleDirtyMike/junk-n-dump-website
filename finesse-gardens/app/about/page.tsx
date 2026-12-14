import type { Metadata } from "next";
import { photoSrc } from "@/lib/photos";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About the garden team",
  description:
    "Finesse Gardens Ltd is a small garden maintenance and landscaping team working around the Wellington region.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About | Finesse Gardens Ltd",
    description: "A small garden maintenance and landscaping team in the Wellington region.",
    url: "/about",
  },
};

export default function AboutPage() {
  return (
    <div className="wrap" style={{ padding: "2rem 0 3rem", display: "grid", gap: "1rem" }}>
      <h1 style={{ fontSize: "clamp(2.2rem, 5vw, 3.6rem)", marginBottom: 0 }}>About Finesse Gardens Ltd</h1>
      <p style={{ fontSize: "1.1rem", maxWidth: "46rem" }}>
        Builderscrack describes the business in its own words: “We are a small garden maintenance and landscaping team working all around the wellington region.” Facebook uses the line “Your local gardeners!”
      </p>
      <p style={{ maxWidth: "46rem" }}>
        The public name on Facebook and Builderscrack is Finesse Gardens Ltd. The Companies Register name is {site.legalName}, company number {site.companyNumber}. Customer reviews on Builderscrack often thank Steph by name. Those reviews are quoted on the reviews page, with Builderscrack named as the source.
      </p>
      <p style={{ maxWidth: "46rem" }}>
        No awards, public prices, opening hours, or insurance details were found in the research used for this site, so none are claimed here.
      </p>
      <img
        src={photoSrc("20260812_131959")}
        alt="Hillside garden with lawn, flax, clipped shrubs, and pink flowers"
        width={1050}
        height={1400}
        style={{ width: "min(100%, 420px)", borderRadius: "1.2rem", aspectRatio: "3 / 4", objectFit: "cover" }}
      />
      <p>
        <a href={site.facebook}>Facebook page</a>
        {" · "}
        <a href={site.builderscrack}>Builderscrack profile</a>
      </p>
    </div>
  );
}
