import { site, siteUrl } from "@/lib/site";

export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: site.name,
    legalName: site.legalName,
    url: siteUrl(),
    telephone: "+64 210 242 0337",
    email: site.email,
    image: `${siteUrl()}/images/og-fern-path.jpg`,
    logo: `${siteUrl()}/brand/logo-colour-alt.png`,
    description:
      "Finesse Gardens Ltd provides gardening, landscaping, tree services, and waste removal across the Wellington region, including the Hutt Valley, Kāpiti Coast, Porirua, and Wellington.",
    areaServed: site.areas.map((name) => ({ "@type": "AdministrativeArea", name })),
    sameAs: [site.facebook, site.builderscrack],
    knowsAbout: site.services.map((service) => service.name),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
