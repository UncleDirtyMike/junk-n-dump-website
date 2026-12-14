"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { site } from "@/lib/site";

const links = [
  ["/", "Home"],
  ["/services", "Services"],
  ["/gallery", "Gallery"],
  ["/areas", "Areas"],
  ["/reviews", "Reviews"],
  ["/about", "About"],
  ["/contact", "Contact"],
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="wrap" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "1rem", minHeight: 88 }}>
        <Link href="/" className="logo-link" aria-label="Finesse Gardens Ltd home">
          <img src="/brand/logo-colour-alt.png" alt="Finesse Gardens Ltd" width={84} height={84} />
        </Link>
        <nav className="nav-desktop" aria-label="Primary">
          {links.map(([href, label]) => (
            <Link key={href} href={href}>
              {label}
            </Link>
          ))}
          <a className="btn btn-pop" href={`tel:${site.phoneTel}`}>
            <Phone size={18} aria-hidden />
            Call {site.phoneDisplay}
          </a>
        </nav>
        <button
          className="btn btn-ghost nav-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={18} aria-hidden /> : <Menu size={18} aria-hidden />}
          Menu
        </button>
      </div>
      {open ? (
        <nav id="mobile-nav" className="mobile-nav wrap" aria-label="Mobile">
          {links.map(([href, label]) => (
            <Link key={href} href={href} onClick={() => setOpen(false)}>
              {label}
            </Link>
          ))}
          <a className="btn btn-pop" href={`tel:${site.phoneTel}`}>
            Call {site.phoneDisplay}
          </a>
        </nav>
      ) : null}
    </header>
  );
}
