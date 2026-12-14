import { Phone } from "lucide-react";
import { site } from "@/lib/site";

export function StickyCall() {
  return (
    <div className="sticky-call">
      <a className="btn btn-pop" href={`tel:${site.phoneTel}`}>
        <Phone size={18} aria-hidden />
        Call {site.phoneDisplay}
      </a>
    </div>
  );
}
