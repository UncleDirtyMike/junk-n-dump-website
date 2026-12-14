import type { Metadata } from "next";
import { EnquiryForm } from "@/components/EnquiryForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact and enquiry form",
  description:
    "Call Finesse Gardens Ltd on 0210 242 0337, email steph.finessegardens@gmail.com, or send an enquiry about garden work in the Wellington region.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact | Finesse Gardens Ltd",
    description: "Phone 0210 242 0337 or email steph.finessegardens@gmail.com.",
    url: "/contact",
  },
};

export default function ContactPage() {
  return (
    <div className="wrap" style={{ padding: "2rem 0 3rem", display: "grid", gap: "1.2rem" }}>
      <h1 style={{ fontSize: "clamp(2.2rem, 5vw, 3.6rem)", margin: 0 }}>Contact Finesse Gardens Ltd</h1>
      <div className="panel" style={{ padding: "1.2rem", display: "grid", gap: "0.6rem" }}>
        <p style={{ margin: 0, fontSize: "1.3rem" }}>
          Call <a href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a>
        </p>
        <p style={{ margin: 0 }}>
          Email <a href={`mailto:${site.email}`}>{site.email}</a>
        </p>
        <p style={{ margin: 0 }}>
          <a className="btn btn-pop" href={`tel:${site.phoneTel}`}>
            Call now
          </a>
        </p>
        <p style={{ margin: 0 }}>
          Wellington region: Hutt Valley, Kāpiti Coast, Porirua, and Wellington. A street address is not published here. Opening hours are not published.
        </p>
        <p style={{ margin: 0 }}>
          <a href={site.facebook}>Facebook</a>
        </p>
      </div>
      <h2>Enquiry form</h2>
      <p>Name, phone, email, suburb, service, and a short message. If the form cannot send, call or email instead.</p>
      <EnquiryForm />
    </div>
  );
}
