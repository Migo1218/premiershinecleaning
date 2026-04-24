import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import ScrollReveal from "@/components/ScrollReveal";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Luxury Residential Cleaning",
  description: "White-glove residential cleaning for luxury homes, estates, and high-end properties across the Greater Toronto Area. Vetted professionals, eco-certified products, bespoke service plans.",
};

const services = [
  {
    title: "Recurring Estate Maintenance",
    desc: "A standing schedule tailored to your home's size, materials, and lifestyle. Our team arrives prepared, performs to the same exacting standard every visit, and leaves no trace but immaculate results.",
    items: ["Weekly, bi-weekly or monthly cadence", "Dedicated team familiar with your property", "Comprehensive room-by-room cleaning", "Premium eco-certified products throughout"],
  },
  {
    title: "Deep & Seasonal Clean",
    desc: "A total reset for your home — ideal at the change of season, before hosting, or when you simply want every surface restored to its finest.",
    items: ["Baseboard & trim scrubbing", "Appliance interiors (oven, fridge)", "Grout, tile & high-touch disinfection", "Wall spot-cleaning & surface detailing"],
  },
  {
    title: "Move-In / Move-Out",
    desc: "Whether you're arriving to a new property or departing one, we ensure the space meets the highest standard — floor to ceiling, cabinet to closet.",
    items: ["Full kitchen & appliance deep clean", "Cabinet & drawer wipe-out", "Floor detailing & surface disinfection", "Window tracks, vents & baseboards"],
  },
  {
    title: "Airbnb & Vacation Home",
    desc: "Consistent, reliable turnovers that maintain your property's five-star reputation — every checkout, every time.",
    items: ["Same-day turnaround available", "Linen management & restocking", "Inspection-ready presentation", "Flexible scheduling around bookings"],
  },
  {
    title: "Post-Construction Finishing",
    desc: "New builds and renovations leave behind dust, residue, and debris that require specialized care. We bring your finished space to livable — and luxurious.",
    items: ["Fine dust & debris removal", "Window & glass polishing", "Surface & fixture detailing", "Floor cleaning & protection"],
  },
  {
    title: "Kitchen & Bathroom Detail",
    desc: "Targeted deep cleaning of your home's most demanding rooms — sanitized to a standard that goes far beyond surface-level.",
    items: ["Hospital-grade disinfection", "Countertop & fixture polishing", "Grout restoration", "Appliance exterior detailing"],
  },
];

const notProvided = [
  "Rust removal", "Animal waste / litter box cleaning", "Mold or hazardous materials",
  "Ceiling cleaning", "Heavy furniture or appliance moving", "Fragile item handling",
];

export default function ResidentialPage() {
  return (
    <>
      <PageHero
        eyebrow="Residential Services"
        title="Cleaning Crafted for"
        titleEm="Exceptional Homes"
        subtitle="Every property is unique. Every service we deliver is built around yours — your schedule, your materials, your standards."
      />

      {/* Services grid */}
      <section style={{ padding: "7rem 0", background: "#fff" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 2rem" }}>
          <ScrollReveal>
            <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1rem" }}>
              <div style={{ width: 40, height: 1, background: "var(--gold)" }} />
              <span style={{ fontSize: "0.65rem", fontWeight: 600, letterSpacing: "0.28em", textTransform: "uppercase", color: "var(--gold)" }}>What We Offer</span>
            </div>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.8rem, 3vw, 2.5rem)", fontWeight: 900, color: "var(--navy)", marginBottom: "4rem" }}>
              Our Residential Services
            </h2>
          </ScrollReveal>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "1.5rem" }}>
            {services.map((s, i) => (
              <ScrollReveal key={s.title} delay={i * 0.07}>
                <div className="service-card">
                  <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.2rem", fontWeight: 700, color: "var(--navy)", marginBottom: "0.75rem" }}>
                    {s.title}
                  </h3>
                  <p style={{ fontSize: "0.85rem", color: "var(--muted)", lineHeight: 1.8, marginBottom: "1.5rem", fontWeight: 300 }}>
                    {s.desc}
                  </p>
                  <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                    {s.items.map(item => (
                      <li key={item} style={{ fontSize: "0.78rem", color: "var(--ink)", display: "flex", alignItems: "center", gap: "0.75rem" }}>
                        <span style={{ width: 4, height: 4, borderRadius: "50%", background: "var(--gold)", flexShrink: 0, display: "inline-block" }} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* What we don't do */}
      <section style={{ padding: "5rem 0", background: "var(--cream)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 2rem" }}>
          <ScrollReveal>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-20 items-start">
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1rem" }}>
                  <div style={{ width: 40, height: 1, background: "var(--gold)" }} />
                  <span style={{ fontSize: "0.65rem", fontWeight: 600, letterSpacing: "0.28em", textTransform: "uppercase", color: "var(--gold)" }}>Transparency</span>
                </div>
                <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.5rem, 2.5vw, 2rem)", fontWeight: 900, color: "var(--navy)", marginBottom: "1rem" }}>
                  What We Don&apos;t Provide
                </h2>
                <p style={{ fontSize: "0.88rem", color: "var(--muted)", lineHeight: 1.8, fontWeight: 300 }}>
                  We believe in complete honesty with our clients. The following fall outside our scope of service — if you have specific needs, contact us and we&apos;ll recommend trusted specialists.
                </p>
              </div>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.75rem", paddingTop: "0.5rem" }}>
                {notProvided.map(item => (
                  <li key={item} style={{ fontSize: "0.82rem", color: "var(--muted)", display: "flex", alignItems: "center", gap: "0.75rem", padding: "0.75rem 1rem", background: "#fff", borderRadius: 6, border: "1px solid rgba(0,0,0,0.05)" }}>
                    <span style={{ color: "var(--gold)", fontSize: "0.6rem" }}>✕</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "6rem 0", background: "var(--navy)", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <Image
          src="/livingroom.jpg"
          alt=""
          fill
          style={{ objectFit: "cover", objectPosition: "center", zIndex: 0, opacity: 0.46 }}
          sizes="100vw"
        />
        <div style={{ position: "absolute", inset: 0, zIndex: 1, background: "linear-gradient(160deg, rgba(10,22,40,0.77) 0%, rgba(15,34,64,0.73) 60%, rgba(10,22,40,0.79) 100%)", pointerEvents: "none" }} />
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 2rem", position: "relative", zIndex: 2 }}>
          <ScrollReveal>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.8rem, 3vw, 2.5rem)", fontWeight: 900, color: "#fff", marginBottom: "1rem" }}>
              Ready to Experience the <em style={{ fontStyle: "italic", color: "var(--gold-light)" }}>Premier Standard?</em>
            </h2>
            <p style={{ fontSize: "0.95rem", color: "rgba(255,255,255,0.5)", marginBottom: "2.5rem", fontWeight: 300 }}>
              Contact us to schedule a private consultation and receive a bespoke service proposal.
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
