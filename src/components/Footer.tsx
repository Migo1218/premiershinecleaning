import Link from "next/link";

const serviceLinks = [
  { label: "Estate & Residential", href: "/residential" },
  { label: "Luxury Commercial",    href: "/commercial" },
  { label: "Bespoke Specialty",    href: "/specialty" },
  { label: "Move-In / Move-Out",   href: "/residential" },
  { label: "Vacation Home Care",   href: "/residential" },
  { label: "Post-Construction",    href: "/specialty" },
];

const companyLinks = [
  { label: "About Us",   href: "/about" },
  { label: "Blog",       href: "/blog" },
  { label: "FAQ",        href: "/faq" },
  { label: "Contact",    href: "/contact" },
];

const footerAreas = ["Toronto","Forest Hill","Rosedale","Yorkville","Oakville","Vaughan","Mississauga","Markham","Richmond Hill","Burlington"];

export default function Footer() {
  return (
    <footer style={{ background: "#060F1A", padding: "5rem 0 2rem", color: "rgba(255,255,255,0.45)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 2rem" }}>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-12 mb-10 md:mb-16">
          {/* Brand */}
          <div>
            <Link href="/" style={{ textDecoration: "none" }}>
              <div style={{ fontFamily: "var(--font-display)", fontSize: "1.3rem", fontWeight: 900, color: "#fff", marginBottom: 4 }}>Premier Shine</div>
              <div style={{ fontSize: "0.55rem", fontWeight: 600, letterSpacing: "0.28em", textTransform: "uppercase", color: "var(--gold)", marginBottom: "1.5rem" }}>Cleaning Services</div>
            </Link>
            <p style={{ fontSize: "0.82rem", lineHeight: 1.8, maxWidth: 260, fontWeight: 300 }}>
              White-glove cleaning for luxury residences and estates across the Greater Toronto Area.
            </p>
            <div style={{ marginTop: "2rem", display: "flex", flexDirection: "column", gap: "0.6rem" }}>
              <a href="tel:6479858848" style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.45)", textDecoration: "none" }}>
                (647) 985-8848
              </a>
              <a href="mailto:info@premiershinecleaningservices.ca" style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.45)", textDecoration: "none" }}>
                info@premiershinecleaningservices.ca
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 style={{ fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(255,255,255,0.7)", marginBottom: "1.5rem" }}>Services</h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              {serviceLinks.map(l => (
                <li key={l.label}>
                  <Link href={l.href} style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.4)", textDecoration: "none", fontWeight: 300 }}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 style={{ fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(255,255,255,0.7)", marginBottom: "1.5rem" }}>Company</h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              {companyLinks.map(l => (
                <li key={l.label}>
                  <Link href={l.href} style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.4)", textDecoration: "none", fontWeight: 300 }}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Areas */}
          <div>
            <h4 style={{ fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(255,255,255,0.7)", marginBottom: "1.5rem" }}>Service Areas</h4>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.6rem 1rem" }}>
              {footerAreas.map(a => (
                <Link key={a} href="/service-areas" style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.35)", fontWeight: 300, textDecoration: "none" }}>{a}</Link>
              ))}
            </div>
          </div>
        </div>

        <div style={{ height: 1, background: "rgba(184,150,90,0.15)", marginBottom: "2rem" }} />

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "1rem" }}>
          <p style={{ fontSize: "0.72rem", color: "rgba(255,255,255,0.25)", fontWeight: 300 }}>
            © 2026 Premier Shine Cleaning Services. All rights reserved.
          </p>
          <div style={{ display: "flex", gap: "1.5rem" }}>
            <Link href="/contact" style={{ fontSize: "0.7rem", color: "rgba(255,255,255,0.25)", textDecoration: "none" }}>Privacy Policy</Link>
            <Link href="/contact" style={{ fontSize: "0.7rem", color: "rgba(255,255,255,0.25)", textDecoration: "none" }}>Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
