import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { photoSrc } from "@/lib/photos";
import { site } from "@/lib/site";

const pages = {
  gardening: {
    title: "Gardening in the Wellington region",
    description:
      "Gardening from Finesse Gardens Ltd across the Hutt Valley, Kāpiti Coast, Porirua, and Wellington. Customer reviews mention lawn mowing, weeding, hedge trimming, and section tidies.",
    intro:
      "Gardening is one of the four services listed for Finesse Gardens Ltd on Builderscrack. Customer reviews on that site describe lawn mowing, weeding, hedge trimming, mulching, weedeating, lawn fertilising, and one-off section tidies.",
    photo: "20260819_143019",
    alt: "Flowering border of white rhododendron and magenta azaleas beside a lawn",
    points: [
      "Lawn mowing reviewed in Tawa and Churton Park",
      "Weeding reviewed in Tawa, Ngaio, and Porirua",
      "Hedge trimming reviewed in Churton Park",
      "Mulching and weedeating reviewed in Porirua",
      "One-off lawn and section tidy reviewed in Grenada North",
    ],
  },
  landscaping: {
    title: "Landscaping in the Wellington region",
    description:
      "Landscaping from Finesse Gardens Ltd in the Wellington region. A Builderscrack review describes garden design work in Khandallah.",
    intro:
      "Landscaping is listed as a service on the Builderscrack profile. A Khandallah review on Builderscrack is for garden design. Photos on this site show finished planting, paths, hedges, patios, and slope work. They are examples of gardens, not a fixed package list.",
    photo: "20260225_163721",
    alt: "Tiered clipped hedges around a grey paver terrace",
    points: [
      "Garden design reviewed in Khandallah",
      "Backyard overhaul reviewed in Churton Park, including shrubs cleared and a pond cleaned",
      "Patio garden maintenance reviewed in Paparangi: weeds, weed barrier, mulch, and replanting",
    ],
  },
  "tree-services": {
    title: "Tree services in the Wellington region",
    description:
      "Tree services from Finesse Gardens Ltd across the Wellington region. A Builderscrack review describes flax removal in Belmont.",
    intro:
      "Tree services are listed on the Builderscrack profile. A Belmont review is titled around flax removal. A Crofton Downs review describes cut-back of shrubs and gorse. No separate tree-work price list is published.",
    photo: "20261028_142926",
    alt: "Clusters of small white flowers under a leafy canopy",
    points: [
      "Flax removal reviewed in Belmont, with the comment “Great comms. Great workmanship.”",
      "Section clearing and cut-back of shrubs and gorse reviewed in Crofton Downs",
    ],
  },
  "waste-removal": {
    title: "Garden waste removal in the Wellington region",
    description:
      "Waste removal is a listed service of Finesse Gardens Ltd in the Wellington region. Ask for a quote by phone or email.",
    intro:
      "Waste removal is one of the four services on the current Builderscrack profile. A Paparangi review says garden cuttings were cleared as well. This site does not publish a price, a skip size, or a waste-type list, because none of those details were confirmed.",
    photo: null,
    alt: "",
    points: [
      "Listed service: waste removal",
      "Paparangi review: “Steph and the team even cleared up some of our garden cuttings too”",
    ],
  },
} as const;

type Slug = keyof typeof pages;

export function generateStaticParams() {
  return Object.keys(pages).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = pages[slug as Slug];
  if (!page) return {};
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: `/services/${slug}` },
    openGraph: { title: `${page.title} | Finesse Gardens Ltd`, description: page.description, url: `/services/${slug}` },
  };
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = pages[slug as Slug];
  if (!page) notFound();

  return (
    <div className="wrap" style={{ padding: "2rem 0 3rem", display: "grid", gap: "1.2rem" }}>
      <p>
        <Link href="/services">All services</Link>
      </p>
      <h1 style={{ fontSize: "clamp(2.2rem, 5vw, 3.6rem)", margin: 0 }}>{page.title}</h1>
      <p style={{ fontSize: "1.1rem", maxWidth: "46rem" }}>{page.intro}</p>
      {page.photo ? (
        <img
          src={photoSrc(page.photo)}
          alt={page.alt}
          width={1050}
          height={1400}
          style={{ width: "min(100%, 420px)", borderRadius: "1.2rem", objectFit: "cover", aspectRatio: "3 / 4" }}
        />
      ) : (
        <div className="panel halftone" style={{ padding: "1.2rem", maxWidth: 420 }}>
          <p style={{ margin: 0 }}>Ask what needs clearing. No public photo in this set shows a waste-removal job, so this page does not use a garden photo as if it did.</p>
        </div>
      )}
      <h2>What customers have reviewed</h2>
      <ul>
        {page.points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
      <p>
        These lines describe reviewed jobs. They are not a full menu and they are not prices. Call{" "}
        <a href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a> or use the <Link href="/contact">enquiry form</Link>.
      </p>
    </div>
  );
}
