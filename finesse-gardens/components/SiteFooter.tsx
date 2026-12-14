import Link from "next/link";
import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="wrap" style={{ display: "grid", gap: "1rem" }}>
        <img
          src="/brand/logo-colour-alt.png"
          alt=""
          width={96}
          height={96}
          style={{ width: 96, height: 96, objectFit: "contain" }}
        />
        <p style={{ margin: 0 }}>
          {site.name} · Wellington region · {site.areas.join(" · ")}
        </p>
        <p style={{ margin: 0 }}>
          <a href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a>
          {" · "}
          <a href={`mailto:${site.email}`}>{site.email}</a>
          {" · "}
          <a href={site.facebook}>Facebook</a>
        </p>
        <p style={{ margin: 0 }}>
          Legal name: {site.legalName}. Company number {site.companyNumber}.
        </p>
        <p style={{ margin: 0 }}>
          <Link href="/contact">Send an enquiry</Link>
        </p>
      </div>
    </footer>
  );
}
