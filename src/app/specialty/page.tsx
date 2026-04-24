import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ScrollReveal from "@/components/ScrollReveal";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Specialty & Add-On Services",
  description: "Bespoke specialty cleaning services for luxury properties in the GTA — interior appliance detailing, window cleaning, power washing, cabinet care, and more.",
};

function IconFridge() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="5" y="2" width="14" height="20" rx="2" />
      <line x1="5" y1="9" x2="19" y2="9" />
      <line x1="10" y1="5" x2="10" y2="7" />
      <line x1="10" y1="13" x2="10" y2="17" />
    </svg>
  );
}

function IconOven() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <rect x="7" y="11" width="10" height="7" rx="1" />
      <circle cx="8.5" cy="7" r="1" />
      <circle cx="15.5" cy="7" r="1" />
      <line x1="12" y1="6" x2="12" y2="8" />
    </svg>
  );
}

function IconWindow() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <line x1="12" y1="3" x2="12" y2="21" />
      <line x1="3" y1="12" x2="21" y2="12" />
    </svg>
  );
}

function IconCabinet() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="7" rx="1" />
      <rect x="3" y="12" width="18" height="4" rx="1" />
      <rect x="3" y="18" width="18" height="3" rx="1" />
      <circle cx="12" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
      <circle cx="12" cy="14" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

function IconPowerWash() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 8c3-3 5 3 8 0s5-3 8 0" />
      <path d="M3 13c3-3 5 3 8 0s5-3 8 0" />
      <path d="M3 18c3-3 5 3 8 0s5-3 8 0" />
    </svg>
  );
}

function IconBin() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="3 6 5 6 21 6" />
      <path d="M19 6l-1 14H6L5 6" />
      <path d="M10 6V4h4v2" />
      <line x1="10" y1="11" x2="10" y2="17" />
      <line x1="14" y1="11" x2="14" y2="17" />
    </svg>
  );
}

function IconLaundry() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <circle cx="12" cy="13" r="5" />
      <circle cx="8" cy="6" r="1" fill="currentColor" stroke="none" />
      <circle cx="11" cy="6" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function IconConstruction() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 20h20" />
      <path d="M5 20V8l7-5 7 5v12" />
      <rect x="9" y="13" width="6" height="7" />
      <line x1="9" y1="13" x2="15" y2="13" />
    </svg>
  );
}

const specialties = [
  {
    Icon: IconFridge,
    category: "Kitchen",
    title: "Interior Fridge & Freezer Detail",
    desc: "Every shelf, drawer, and seal — meticulously cleaned, deodourised, and sanitised. Your refrigerator restored to the condition it left the showroom.",
    items: ["Full shelf & drawer removal", "Seal & gasket scrubbing", "Odour elimination treatment", "Interior polish & sanitisation"],
  },
  {
    Icon: IconOven,
    category: "Appliances",
    title: "Interior Oven & Range Detail",
    desc: "Professional degreasing of your oven, racks, glass door, and range top — no residue, no shortcuts, no chemical smell left behind.",
    items: ["Rack & tray deep soak", "Interior oven degreasing", "Glass door restoration", "Range top & burner detailing"],
  },
  {
    Icon: IconWindow,
    category: "Windows",
    title: "Interior Window Cleaning",
    desc: "Crystal-clear results on every pane, frame, sill, and track — streak-free using professional-grade tools and eco-certified solutions.",
    items: ["Streak-free glass cleaning", "Frame & sill detailing", "Window track deep clean", "Screen wipe-down"],
  },
  {
    Icon: IconCabinet,
    category: "Storage",
    title: "Cabinet & Cupboard Deep Clean",
    desc: "Every shelf, hinge, and drawer front thoroughly wiped and restored. The standard for a move, a seasonal refresh, or an estate that demands perfection.",
    items: ["Cabinet interior wipe-out", "Drawer & shelf lining removal", "Door & hinge detailing", "Pantry & linen cupboards"],
  },
  {
    Icon: IconPowerWash,
    category: "Exterior",
    title: "Power Washing",
    desc: "High-pressure exterior cleaning for driveways, patios, and walkways — removing years of grime and restoring the kerb appeal your property deserves.",
    items: ["Driveway & pathway cleaning", "Patio & deck washing", "Exterior wall surface wash", "Stair & entrance detailing"],
  },
  {
    Icon: IconBin,
    category: "Exterior",
    title: "Garbage Bin Sanitisation",
    desc: "Interior and exterior bin cleaning with hot water, eco-certified disinfectants, and odour-neutralising treatment — because every detail of your property matters.",
    items: ["Hot water power rinse", "Interior scrub & disinfection", "Odour neutralisation", "Exterior wipe-down"],
  },
  {
    Icon: IconLaundry,
    category: "Household",
    title: "Dishwashing & Laundry Assistance",
    desc: "Discreet assistance with dishwashing and laundry seamlessly integrated into your scheduled clean — so nothing is left unfinished.",
    items: ["Dish washing & drying", "Laundry loading & folding", "Linen changes on request", "Available as recurring add-on"],
  },
  {
    Icon: IconConstruction,
    category: "Finishing",
    title: "Post-Construction Clean",
    desc: "A comprehensive clean after renovation or construction — dust, adhesive residue, and marks fully removed so your newly finished space is truly move-in ready.",
    items: ["Fine dust removal from all surfaces", "Adhesive & grout haze removal", "Vent & fixture clean", "Floor & baseboard detailing"],
  },
];

export default function SpecialtyPage() {
  return (
    <>
      <PageHero
        eyebrow="Specialty Services"
        title="The Details That"
        titleEm="Define Excellence"
        subtitle="Beyond the standard clean — meticulous add-on services for clients who demand perfection in every corner of their home."
      />

      {/* Intro */}
      <section style={{ padding: "5rem 0 0", background: "#fff" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 2rem" }}>
          <ScrollReveal>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-20 items-center" style={{ paddingBottom: "5rem", borderBottom: "1px solid rgba(0,0,0,0.06)" }}>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1rem" }}>
                  <div style={{ width: 40, height: 1, background: "var(--gold)" }} />
                  <span style={{ fontSize: "0.65rem", fontWeight: 600, letterSpacing: "0.28em", textTransform: "uppercase", color: "var(--gold)" }}>What Sets Us Apart</span>
                </div>
                <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.8rem, 3vw, 2.4rem)", fontWeight: 900, color: "var(--navy)", lineHeight: 1.2, marginBottom: "1.25rem" }}>
                  Beyond the Surface — <em style={{ fontStyle: "italic" }}>Into the Detail</em>
                </h2>
                <p style={{ fontSize: "0.92rem", color: "var(--muted)", lineHeight: 1.9, fontWeight: 300 }}>
                  Specialty services address the areas that standard cleaning doesn&apos;t reach — the interior of your appliances, the tracks of your windows, the hidden corners of your cabinetry. These are the details that separate a maintained home from a truly immaculate one.
                </p>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                {[
                  { num: "8", label: "Specialty Services Available" },
                  { num: "100%", label: "Available as standalone or add-on" },
                  { num: "24h", label: "Response for custom packages" },
                ].map(s => (
                  <div key={s.label} style={{ display: "flex", alignItems: "center", gap: "1.5rem", padding: "1.25rem 1.5rem", background: "var(--cream)", borderRadius: 8, border: "1px solid rgba(184,150,90,0.12)" }}>
                    <div style={{ fontFamily: "var(--font-display)", fontSize: "1.8rem", fontWeight: 900, color: "var(--gold)", lineHeight: 1, flexShrink: 0, minWidth: 60 }}>{s.num}</div>
                    <div style={{ fontSize: "0.8rem", color: "var(--navy)", fontWeight: 500, letterSpacing: "0.02em" }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Cards grid */}
      <section style={{ padding: "5rem 0", background: "#fff" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 2rem" }}>
          <ScrollReveal>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.5rem, 2.5vw, 2rem)", fontWeight: 900, color: "var(--navy)", marginBottom: "3rem" }}>
              All Specialty Services
            </h2>
          </ScrollReveal>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.5rem" }}>
            {specialties.map(({ Icon, category, title, desc, items }, i) => (
              <ScrollReveal key={title} delay={i * 0.05}>
                <div className="specialty-card">

                  {/* Visual top */}
                  <div style={{ background: "var(--navy)", padding: "2rem 2rem 1.75rem", position: "relative", overflow: "hidden", borderRadius: "10px 10px 0 0" }}>
                    <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.03) 1px, transparent 1px)", backgroundSize: "28px 28px" }} />
                    <div style={{ position: "absolute", top: -50, right: -50, width: 140, height: 140, borderRadius: "50%", background: "radial-gradient(circle, rgba(184,150,90,0.1) 0%, transparent 70%)" }} />
                    <div style={{ position: "relative", zIndex: 1 }}>
                      <span style={{ fontSize: "0.6rem", fontWeight: 700, letterSpacing: "0.22em", textTransform: "uppercase", color: "var(--gold)", display: "block", marginBottom: "1rem" }}>
                        {category}
                      </span>
                      <div style={{ color: "var(--gold-light)" }}>
                        <Icon />
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div style={{ padding: "1.75rem 2rem", display: "flex", flexDirection: "column", flex: 1 }}>
                    <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.05rem", fontWeight: 700, color: "var(--navy)", marginBottom: "0.65rem", lineHeight: 1.3 }}>
                      {title}
                    </h3>
                    <p style={{ fontSize: "0.83rem", color: "var(--muted)", lineHeight: 1.8, marginBottom: "1.25rem", fontWeight: 300, flex: 1 }}>
                      {desc}
                    </p>

                    <ul style={{ listStyle: "none", padding: 0, margin: "0 0 1.5rem", display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                      {items.map(item => (
                        <li key={item} style={{ fontSize: "0.75rem", color: "var(--ink)", display: "flex", alignItems: "center", gap: "0.6rem", fontWeight: 400 }}>
                          <span style={{ width: 3, height: 3, borderRadius: "50%", background: "var(--gold)", flexShrink: 0, display: "inline-block" }} />
                          {item}
                        </li>
                      ))}
                    </ul>

                    <Link href="/contact" style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", fontSize: "0.72rem", fontWeight: 700, color: "var(--gold)", textDecoration: "none", letterSpacing: "0.1em", textTransform: "uppercase", borderTop: "1px solid rgba(184,150,90,0.15)", paddingTop: "1rem" }}>
                      Enquire About This Service <span>→</span>
                    </Link>
                  </div>

                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Transparency note */}
      <section style={{ padding: "4rem 0", background: "var(--cream)" }}>
        <div style={{ maxWidth: 860, margin: "0 auto", padding: "0 2rem" }}>
          <ScrollReveal>
            <div style={{ display: "flex", gap: "2rem", alignItems: "flex-start" }}>
              <div style={{ flexShrink: 0, width: 40, height: 40, borderRadius: "50%", background: "var(--navy)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <span style={{ color: "var(--gold)", fontSize: "0.7rem" }}>◆</span>
              </div>
              <div>
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.1rem", fontWeight: 700, color: "var(--navy)", marginBottom: "0.65rem" }}>A Note on Scope</h3>
                <p style={{ fontSize: "0.85rem", color: "var(--muted)", lineHeight: 1.9, fontWeight: 300 }}>
                  In the interest of full transparency, the following fall outside of what we provide: rust removal, animal waste and litter box cleaning, mold or hazardous material removal, ceiling cleaning, heavy furniture or appliance moving, and fragile item handling. If you have a specific requirement not listed, we&apos;re always happy to discuss.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "6rem 0", background: "var(--navy)", textAlign: "center" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 2rem" }}>
          <ScrollReveal>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.8rem, 3vw, 2.5rem)", fontWeight: 900, color: "#fff", marginBottom: "1rem" }}>
              Build Your <em style={{ fontStyle: "italic", color: "var(--gold-light)" }}>Custom Package</em>
            </h2>
            <p style={{ fontSize: "0.95rem", color: "rgba(255,255,255,0.5)", marginBottom: "2.5rem", fontWeight: 300 }}>
              Mix and match any specialty service with your standard booking — we&apos;ll design a plan that fits your property perfectly.
            </p>
            <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
              <Link href="/contact" style={{ display: "inline-flex", alignItems: "center", padding: "1rem 2.25rem", background: "var(--gold)", color: "var(--navy)", fontWeight: 700, fontSize: "0.78rem", letterSpacing: "0.1em", textTransform: "uppercase", borderRadius: 6, textDecoration: "none" }}>
                Schedule a Consultation
              </Link>
              <a href="tel:6479858848" style={{ display: "inline-flex", alignItems: "center", padding: "1rem 2.25rem", background: "transparent", color: "#fff", fontWeight: 500, fontSize: "0.78rem", letterSpacing: "0.1em", textTransform: "uppercase", borderRadius: 6, textDecoration: "none", border: "1px solid rgba(255,255,255,0.2)" }}>
                (647) 985-8848
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
