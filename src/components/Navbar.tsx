"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/residential",    label: "Residential" },
  { href: "/commercial",     label: "Commercial" },
  { href: "/specialty",      label: "Specialty" },
  { href: "/service-areas",  label: "Service Areas" },
  { href: "/about",          label: "About" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen]         = useState(false);
  const pathname                = usePathname();
  const isHome                  = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = scrolled || !isHome;

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      padding: solid ? "1rem 0" : "1.75rem 0",
      background: solid ? "rgba(10,22,40,0.97)" : "transparent",
      backdropFilter: solid ? "blur(16px)" : "none",
      borderBottom: solid ? "1px solid rgba(184,150,90,0.15)" : "none",
      transition: "all 0.4s ease",
    }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 2rem", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <Link href="/" style={{ textDecoration: "none" }}>
          <div style={{ lineHeight: 1 }}>
            <div style={{ fontFamily: "var(--font-display)", fontSize: "1.3rem", fontWeight: 900, color: "#fff", letterSpacing: "-0.01em" }}>
              Premier Shine
            </div>
            <div style={{ fontSize: "0.55rem", fontWeight: 600, letterSpacing: "0.28em", textTransform: "uppercase", color: "var(--gold)", marginTop: 3 }}>
              Cleaning Services
            </div>
          </div>
        </Link>

        {/* Desktop */}
        <ul style={{ gap: "2.5rem", alignItems: "center", listStyle: "none", margin: 0, padding: 0 }}
          className="hidden md:flex">
          {links.map((l) => {
            const active = pathname === l.href;
            return (
              <li key={l.href}>
                <Link href={l.href} style={{
                  fontSize: "0.75rem", fontWeight: active ? 700 : 500,
                  letterSpacing: "0.08em", textTransform: "uppercase",
                  color: active ? "var(--gold)" : "rgba(255,255,255,0.6)",
                  textDecoration: "none", transition: "color 0.2s",
                }}>
                  {l.label}
                </Link>
              </li>
            );
          })}
          <li>
            <Link href="/contact" style={{
              background: "var(--gold)", color: "var(--navy)",
              padding: "0.65rem 1.5rem", borderRadius: 6,
              fontWeight: 700, fontSize: "0.72rem",
              letterSpacing: "0.1em", textTransform: "uppercase",
              textDecoration: "none", display: "inline-block",
              transition: "background 0.2s",
            }}>
              Consultation
            </Link>
          </li>
        </ul>

        {/* Mobile toggle */}
        <button onClick={() => setOpen(!open)} aria-label="Menu"
          style={{ background: "none", border: "none", cursor: "pointer", padding: 4, flexDirection: "column", gap: 5 }}
          className="flex md:hidden">
          {[0, 1, 2].map(i => (
            <span key={i} style={{
              display: "block", width: 22, height: 1.5, background: "#fff", borderRadius: 6,
              transform: open && i === 0 ? "rotate(45deg) translate(4px,4px)" : open && i === 2 ? "rotate(-45deg) translate(4px,-4px)" : "none",
              opacity: open && i === 1 ? 0 : 1, transition: "all 0.3s",
            }} />
          ))}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div style={{ background: "var(--navy)", padding: "2rem", borderTop: "1px solid rgba(184,150,90,0.15)", display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          {links.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)}
              style={{ fontSize: "0.8rem", fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(255,255,255,0.7)", textDecoration: "none" }}>
              {l.label}
            </Link>
          ))}
          <Link href="/contact"
            style={{ background: "var(--gold)", color: "var(--navy)", padding: "0.9rem 1.5rem", borderRadius: 6, fontWeight: 700, fontSize: "0.75rem", letterSpacing: "0.1em", textTransform: "uppercase", textDecoration: "none", textAlign: "center" }}>
            Schedule a Consultation
          </Link>
        </div>
      )}
    </nav>
  );
}
