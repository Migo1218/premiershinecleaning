import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import ScrollReveal from "@/components/ScrollReveal";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Luxury Commercial Cleaning",
  description: "Discreet, professional commercial cleaning for executive offices, showrooms, penthouses, and premium commercial spaces across the GTA.",
};

const services = [
  {
    title: "Executive Office Suites",
    desc: "Your office is a direct reflection of your brand. We maintain it to a standard that commands respect — discreetly, reliably, and without interruption to your operations.",
    items: ["Desks, surfaces & high-touch points", "Private offices & boardrooms", "Reception & common areas", "After-hours & weekend availability"],
  },
  {
    title: "Lobbies & Showrooms",
    desc: "First impressions are everything. We keep your entrance and display spaces at a level of presentation that aligns with the calibre of your business.",
    items: ["Floor polishing & detailing", "Glass & mirror streak-free finish", "Fixture & surface care", "Daily or scheduled visits"],
  },
  {
    title: "Penthouse & High-Rise Units",
    desc: "Luxury residential units and high-rise properties require a level of care and discretion that goes beyond standard commercial cleaning.",
    items: ["Full unit deep cleaning", "Fine surface & material care", "Dedicated professional team", "Flexible access scheduling"],
  },
  {
    title: "Post-Event Restoration",
    desc: "After an event, we restore your space to its original condition — swiftly, thoroughly, and with the professionalism your property deserves.",
    items: ["Same-night turnaround available", "Full floor & surface restoration", "Kitchen & catering area cleanup", "Waste removal & organization"],
  },
  {
    title: "Break Rooms & Washrooms",
    desc: "The spaces your staff use every day deserve the same care as your client-facing areas. We maintain these to the highest sanitary standard.",
    items: ["Hospital-grade disinfection", "Restroom deep sanitization", "Kitchen & break room refresh", "Consumable restocking available"],
  },
  {
    title: "Industrial & Specialty Spaces",
    desc: "Heavy-duty cleaning for warehouses, studios, plazas, and industrial spaces — managed with the same professionalism as our premium services.",
    items: ["Large-format floor cleaning", "Heavy residue & grime removal", "Specialized equipment use", "Safety-compliant practices"],
  },
];

export default function CommercialPage() {
  return (
    <>
      <PageHero
        eyebrow="Commercial Services"
        title="Premium Cleaning for"
        titleEm="Your Business Space"
        subtitle="Discreet, reliable, and held to the same exacting standard as the businesses we serve."
      />

      <section style={{ padding: "7rem 0", background: "#fff" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 2rem" }}>
          <ScrollReveal>
            <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1rem" }}>
              <div style={{ width: 40, height: 1, background: "var(--gold)" }} />
              <span style={{ fontSize: "0.65rem", fontWeight: 600, letterSpacing: "0.28em", textTransform: "uppercase", color: "var(--gold)" }}>Commercial Solutions</span>
            </div>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.8rem, 3vw, 2.5rem)", fontWeight: 900, color: "var(--navy)", marginBottom: "4rem" }}>
              Our Commercial Services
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

      {/* Why commercial clients choose us */}
      <section style={{ padding: "6rem 0", background: "var(--navy)", position: "relative", overflow: "hidden" }}>
        <Image
          src="/lobbycommercial.jpg"
          alt=""
          fill
          style={{ objectFit: "cover", objectPosition: "center", zIndex: 0, opacity: 0.48 }}
          sizes="100vw"
        />
        <div style={{ position: "absolute", inset: 0, zIndex: 1, background: "linear-gradient(160deg, rgba(10,22,40,0.76) 0%, rgba(15,34,64,0.72) 60%, rgba(10,22,40,0.78) 100%)", pointerEvents: "none" }} />
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 2rem", position: "relative", zIndex: 2 }}>
          <ScrollReveal>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-20 items-center">
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1rem" }}>
                  <div style={{ width: 40, height: 1, background: "var(--gold)" }} />
                  <span style={{ fontSize: "0.65rem", fontWeight: 600, letterSpacing: "0.28em", textTransform: "uppercase", color: "var(--gold)" }}>Our Commitment</span>
                </div>
                <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.8rem, 3vw, 2.5rem)", fontWeight: 900, color: "#fff", lineHeight: 1.15, marginBottom: "1.5rem" }}>
                  Why Premium Businesses <em style={{ fontStyle: "italic", color: "var(--gold-light)" }}>Trust Us</em>
                </h2>
                <p style={{ fontSize: "0.9rem", color: "rgba(255,255,255,0.5)", lineHeight: 1.9, fontWeight: 300 }}>
                  We understand that commercial clients require consistency, discretion, and zero disruption. Our teams are trained to operate within your schedule, respect your space, and deliver results you can rely on — visit after visit.
                </p>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                {[
                  { title: "Fully Vetted & Insured Teams", desc: "Every cleaner is background-checked, bonded, and insured. Full liability coverage on every visit." },
                  { title: "After-Hours Availability", desc: "We work around your business — evenings, weekends, or before opening hours." },
                  { title: "Bespoke Service Agreements", desc: "Custom cleaning plans designed around your space, frequency, and specific requirements." },
                  { title: "Eco-Certified Products Only", desc: "Non-toxic, premium cleaning solutions safe for any environment." },
                ].map(f => (
                  <div key={f.title} className="why-feature">
                    <span style={{ fontSize: "0.4rem", color: "var(--gold)", flexShrink: 0, paddingTop: 4 }}>◆</span>
                    <div>
                      <h4 style={{ fontSize: "0.88rem", fontWeight: 700, color: "#fff", marginBottom: "0.2rem" }}>{f.title}</h4>
                      <p style={{ fontSize: "0.78rem", color: "rgba(255,255,255,0.4)", lineHeight: 1.7, fontWeight: 300 }}>{f.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "6rem 0", background: "var(--cream-dark)", textAlign: "center" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 2rem" }}>
          <ScrollReveal>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.8rem, 3vw, 2.5rem)", fontWeight: 900, color: "var(--navy)", marginBottom: "1rem" }}>
              Let&apos;s Discuss Your <em style={{ fontStyle: "italic" }}>Property&apos;s Needs</em>
            </h2>
            <p style={{ fontSize: "0.95rem", color: "var(--muted)", marginBottom: "2.5rem", fontWeight: 300 }}>
              We offer a complimentary on-site consultation to assess your space and design the right service plan.
            </p>
            <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
              <Link href="/contact" style={{ display: "inline-flex", alignItems: "center", padding: "1rem 2.25rem", background: "var(--navy)", color: "#fff", fontWeight: 700, fontSize: "0.78rem", letterSpacing: "0.1em", textTransform: "uppercase", borderRadius: 6, textDecoration: "none" }}>
                Request a Consultation
              </Link>
              <a href="tel:6479858848" style={{ display: "inline-flex", alignItems: "center", padding: "1rem 2.25rem", background: "transparent", color: "var(--navy)", fontWeight: 500, fontSize: "0.78rem", letterSpacing: "0.1em", textTransform: "uppercase", borderRadius: 6, textDecoration: "none", border: "1px solid rgba(10,22,40,0.2)" }}>
                (647) 985-8848
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
