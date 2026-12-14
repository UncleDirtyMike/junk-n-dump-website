import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Wellington region service areas",
  description:
    "Finesse Gardens Ltd works in the Wellington region. Builderscrack lists Hutt Valley, Kāpiti Coast, Porirua, and Wellington.",
  alternates: { canonical: "/areas" },
  openGraph: {
    title: "Service areas | Finesse Gardens Ltd",
    description: "Hutt Valley, Kāpiti Coast, Porirua, and Wellington.",
    url: "/areas",
  },
};

const notes: Record<(typeof site.areas)[number], string> = {
  "Hutt Valley":
    "Listed on the Builderscrack service area. Reviews on that site include work in Lower Hutt and Belmont.",
  "Kāpiti Coast":
    "Listed on the Builderscrack service area. The live profile names Kapiti Coast among the areas served.",
  Porirua: "Listed on the Builderscrack service area. Reviews include work in Porirua, Camborne, and Whitby.",
  Wellington:
    "Listed on the Builderscrack service area. Reviews include Tawa, Churton Park, Khandallah, Ngaio, Paparangi, Grenada North, and Crofton Downs.",
};

export default function AreasPage() {
  return (
    <div className="wrap" style={{ padding: "2rem 0 3rem" }}>
      <h1 style={{ fontSize: "clamp(2.2rem, 5vw, 3.6rem)" }}>Across the Wellington region</h1>
      <p>
        Builderscrack says Finesse Gardens Ltd serves the Hutt Valley, Kapiti Coast, Porirua, and Wellington, and the profile describes a team working all around the Wellington region. Suburb names below are places named on published reviews. They are not a promise that every street in those areas is covered.
      </p>
      <div className="area-grid">
        {site.areas.map((area) => (
          <article key={area} className="panel area-card">
            <h2 style={{ marginTop: 0, fontSize: "2rem" }}>{area}</h2>
            <p>{notes[area]}</p>
          </article>
        ))}
      </div>
      <p>
        A street address is not published on this site. Call <a href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a> to ask about a suburb.
      </p>
    </div>
  );
}
