import Link from "next/link";
import { Marquee } from "@/components/Marquee";
import { Reveal } from "@/components/Reveal";
import { photoSrc } from "@/lib/photos";
import { reviews, site } from "@/lib/site";

const cards = [
  { slug: "gardening", photo: "20260819_143019", alt: "Magenta azalea border beside a lawn" },
  { slug: "landscaping", photo: "20260225_163721", alt: "Clipped hedges around a paved terrace" },
  { slug: "tree-services", photo: "20261028_142926", alt: "White blossom under a leafy canopy" },
  { slug: "waste-removal", photo: null, alt: "" },
] as const;

export default function HomePage() {
  return (
    <>
      <section className="wrap hero">
        <div>
          <p className="script gradient-text" style={{ fontSize: "clamp(2.4rem, 7vw, 4.6rem)", margin: "0 0 0.4rem", lineHeight: 1.05 }}>
            Finesse Gardens
          </p>
          <h1 style={{ fontSize: "clamp(2rem, 5vw, 3.4rem)", margin: "0 0 1rem", lineHeight: 1.15 }}>
            Local gardeners for the Wellington region
          </h1>
          <p style={{ fontSize: "1.15rem", maxWidth: "38rem" }}>
            A small garden maintenance and landscaping team working around the Hutt Valley, Kāpiti Coast, Porirua, and Wellington.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.7rem", marginTop: "1.2rem" }}>
            <a className="btn btn-pop" href={`tel:${site.phoneTel}`}>
              Call {site.phoneDisplay}
            </a>
            <Link className="btn btn-ghost" href="/contact">
              Ask for a quote
            </Link>
            <a className="btn btn-ghost" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </div>
        </div>
        <div className="hero-photo halftone">
          <img
            src="/images/hero-fern-path.webp"
            alt="Stepping-stone path through grey gravel beside tree ferns"
            width={1600}
            height={900}
          />
        </div>
      </section>

      <Marquee items={["Gardening", "Landscaping", "Tree services", "Waste removal", "Hutt Valley", "Kāpiti Coast", "Porirua", "Wellington"]} />

      <section className="wrap" style={{ padding: "2.5rem 0" }}>
        <Reveal>
          <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", marginTop: 0 }}>What we do</h2>
          <p>Builderscrack lists four services: landscaping, waste removal, tree services, and gardening.</p>
        </Reveal>
        <div className="service-grid">
          {site.services.map((service) => {
            const card = cards.find((item) => item.slug === service.slug);
            return (
              <Reveal key={service.slug}>
                <article className="panel service-card">
                  {card?.photo ? (
                    <img src={photoSrc(card.photo, "card")} alt={card.alt} width={800} height={600} />
                  ) : (
                    <div className="halftone" style={{ aspectRatio: "4 / 3", borderRadius: "1rem", background: "linear-gradient(135deg, #ff1493, #ffb347, #a8ff3e)" }} />
                  )}
                  <h3 style={{ fontSize: "1.8rem", marginBottom: "0.3rem" }}>{service.name}</h3>
                  <p>{service.summary}</p>
                  <Link href={`/services/${service.slug}`}>See {service.name.toLowerCase()}</Link>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="wrap" style={{ paddingBottom: "2.5rem" }}>
        <Reveal>
          <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>From recent gardens</h2>
        </Reveal>
        <div className="gallery-grid">
          {[
            ["20260812_131959", "Hillside garden with lawn, flax, and pink flowers"],
            ["20261013_134636", "Deck planter overlooking a coastal hillside"],
            ["20251128_130041", "Formal hedges, gravel path, and a stone urn"],
          ].map(([id, alt]) => (
            <img key={id} src={photoSrc(id, "card")} alt={alt} width={800} height={1000} style={{ width: "100%", aspectRatio: "3 / 4", objectFit: "cover", borderRadius: "1rem" }} />
          ))}
        </div>
        <p>
          <Link href="/gallery">Open the gallery</Link>
        </p>
      </section>

      <section className="wrap" style={{ paddingBottom: "2.5rem" }}>
        <Reveal>
          <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>Builderscrack reviews</h2>
          <p>
            The Builderscrack profile for Finesse Gardens Ltd showed a 5.0 overall rating from 59 reviews when it was read on 14 December 2026. Quotes below are from that profile and its review pages.
          </p>
        </Reveal>
        <div className="review-grid">
          {reviews.slice(0, 6).map((review) => (
            <blockquote key={review.quote} className="panel review-card" style={{ margin: 0 }}>
              <p style={{ marginTop: 0 }}>“{review.quote}”</p>
              <footer>
                {review.detail}. Source: {review.source}.
              </footer>
            </blockquote>
          ))}
        </div>
        <p>
          <Link href="/reviews">Read more reviews</Link>
          {" · "}
          <a href={site.builderscrack}>Builderscrack profile</a>
        </p>
      </section>

      <section className="wrap" style={{ paddingBottom: "3rem" }}>
        <div className="panel" style={{ padding: "1.4rem" }}>
          <h2 style={{ marginTop: 0, fontSize: "clamp(2rem, 4vw, 3rem)" }}>Call or send an enquiry</h2>
          <p>
            Phone <a href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a> or email{" "}
            <a href={`mailto:${site.email}`}>{site.email}</a>. Hours are not published.
          </p>
          <Link className="btn btn-pop" href="/contact">
            Enquiry form
          </Link>
        </div>
      </section>
    </>
  );
}
