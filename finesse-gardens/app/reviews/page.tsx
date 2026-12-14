import type { Metadata } from "next";
import { reviews, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Builderscrack reviews",
  description:
    "Customer review quotes for Finesse Gardens Ltd, attributed to Builderscrack. The profile showed a 5.0 rating from 59 reviews on 14 December 2026.",
  alternates: { canonical: "/reviews" },
  openGraph: {
    title: "Reviews | Finesse Gardens Ltd",
    description: "Builderscrack review quotes for Finesse Gardens Ltd.",
    url: "/reviews",
  },
};

export default function ReviewsPage() {
  return (
    <div className="wrap" style={{ padding: "2rem 0 3rem" }}>
      <h1 style={{ fontSize: "clamp(2.2rem, 5vw, 3.6rem)" }}>Reviews on Builderscrack</h1>
      <p>
        These quotes are copied from the Builderscrack profile and review pages read on 14 December 2026. The profile showed an overall rating of 5.0 from 59 reviews, with quality of work 5.0, cost 4.6, schedule 5.0, and communications 4.9. That rating is Builderscrack’s, not a Google rating. Google review text was not readable in the research for this site.
      </p>
      <div className="review-grid">
        {reviews.map((review) => (
          <blockquote key={review.quote} className="panel review-card" style={{ margin: 0 }}>
            <p style={{ marginTop: 0 }}>“{review.quote}”</p>
            <footer>
              {review.detail}. Source: <a href={site.builderscrack}>{review.source}</a>.
            </footer>
          </blockquote>
        ))}
      </div>
    </div>
  );
}
