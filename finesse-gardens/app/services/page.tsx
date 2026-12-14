import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Gardening, landscaping, trees and waste removal",
  description:
    "Finesse Gardens Ltd services in the Wellington region: gardening, landscaping, tree services, and waste removal.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Services | Finesse Gardens Ltd",
    description: "Gardening, landscaping, tree services, and waste removal across the Wellington region.",
    url: "/services",
  },
};

export default function ServicesPage() {
  return (
    <div className="wrap" style={{ padding: "2rem 0 3rem" }}>
      <h1 style={{ fontSize: "clamp(2.2rem, 5vw, 3.6rem)" }}>Garden services in the Wellington region</h1>
      <p>
        The current Builderscrack profile lists landscaping, waste removal, tree services, and gardening. This site uses that list.
      </p>
      <div className="service-grid">
        {site.services.map((service) => (
          <article key={service.slug} className="panel service-card">
            <h2 style={{ fontSize: "2rem", marginTop: 0 }}>{service.name}</h2>
            <p>{service.summary}</p>
            <Link href={`/services/${service.slug}`}>Read about {service.name.toLowerCase()}</Link>
          </article>
        ))}
      </div>
    </div>
  );
}
