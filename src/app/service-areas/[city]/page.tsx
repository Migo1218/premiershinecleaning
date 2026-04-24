import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import ScrollReveal from "@/components/ScrollReveal";
import Link from "next/link";
import { cities, getCityBySlug } from "@/lib/cities";

type Props = { params: Promise<{ city: string }> };

export async function generateStaticParams() {
  return cities.map(c => ({ city: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city: slug } = await params;
  const city = getCityBySlug(slug);
  if (!city) return {};
  return {
    title: `Luxury Cleaning Services in ${city.name}`,
    description: `White-glove residential and commercial cleaning in ${city.name}, ${city.province}. ${city.description} Bonded, insured & background-checked professionals.`,
    alternates: { canonical: `https://www.premiershinecleaningservices.ca/service-areas/${city.slug}` },
  };
}

const services = [
  {
    title: "Residential Cleaning",
    desc: "Recurring maintenance, deep cleans, and specialty services for luxury homes and estates.",
    items: ["Weekly, bi-weekly or monthly plans", "Full-home deep cleaning", "Fine surface & material care", "Dedicated professional team"],
  },
  {
    title: "Deep Cleaning",
    desc: "A complete reset for your space — every surface, every corner, every detail.",
    items: ["Baseboard & trim scrubbing", "Appliance interior cleaning", "Grout & tile restoration", "High-touch disinfection"],
  },
  {
    title: "Move-In / Move-Out",
    desc: "Arrive to perfection or leave it behind — we prepare your property to the highest standard.",
    items: ["Full kitchen & appliance deep clean", "Cabinet & closet wipe-out", "Floor detailing", "Window tracks & vents"],
  },
  {
    title: "Commercial Cleaning",
    desc: "Professional, discreet cleaning for offices, showrooms, and commercial spaces.",
    items: ["Executive office suites", "Lobbies & common areas", "After-hours availability", "Flexible service agreements"],
  },
];

export default async function CityPage({ params }: Props) {
  const { city: slug } = await params;
  const city = getCityBySlug(slug);
  if (!city) notFound();

  return (
    <>
      <PageHero
        eyebrow={`${city.name}, ${city.province}`}
        title={`White-Glove Cleaning in`}
        titleEm={city.name}
        subtitle={city.description}
      />

      {/* Services */}
      <section style={{ padding: "7rem 0", background: "#fff" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 2rem" }}>
          <ScrollReveal>
            <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1rem" }}>
              <div style={{ width: 40, height: 1, background: "var(--gold)" }} />
              <span style={{ fontSize: "0.65rem", fontWeight: 600, letterSpacing: "0.28em", textTransform: "uppercase", color: "var(--gold)" }}>
                Services in {city.name}
              </span>
            </div>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.8rem, 3vw, 2.5rem)", fontWeight: 900, color: "var(--navy)", marginBottom: "4rem" }}>
              Cleaning Services in {city.name}
            </h2>
          </ScrollReveal>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.5rem" }}>
            {services.map((s, i) => (
              <ScrollReveal key={s.title} delay={i * 0.08}>
                <div className="service-card">
                  <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.1rem", fontWeight: 700, color: "var(--navy)", marginBottom: "0.75rem" }}>{s.title}</h3>
                  <p style={{ fontSize: "0.83rem", color: "var(--muted)", lineHeight: 1.8, marginBottom: "1.25rem", fontWeight: 300 }}>{s.desc}</p>
                  <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.45rem" }}>
                    {s.items.map(item => (
                      <li key={item} style={{ fontSize: "0.77rem", color: "var(--ink)", display: "flex", alignItems: "center", gap: "0.7rem" }}>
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

      {/* Neighbourhoods */}
      <section style={{ padding: "5rem 0", background: "var(--cream)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 2rem" }}>
          <ScrollReveal>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-20 items-start">
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1rem" }}>
                  <div style={{ width: 40, height: 1, background: "var(--gold)" }} />
                  <span style={{ fontSize: "0.65rem", fontWeight: 600, letterSpacing: "0.28em", textTransform: "uppercase", color: "var(--gold)" }}>Neighbourhoods</span>
                </div>
                <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.5rem, 2.5vw, 2rem)", fontWeight: 900, color: "var(--navy)", lineHeight: 1.2, marginBottom: "1rem" }}>
                  Areas We Serve in {city.name}
                </h2>
                <p style={{ fontSize: "0.88rem", color: "var(--muted)", lineHeight: 1.8, fontWeight: 300 }}>
                  We serve all neighbourhoods in {city.name}. Don&apos;t see yours listed? Give us a call — we almost certainly cover it.
                </p>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))", gap: "0.6rem" }}>
                {city.neighborhoods.map(n => (
                  <div key={n} className="area-chip">{n}</div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Why us + CTA */}
      <section style={{ padding: "6rem 0", background: "var(--navy)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 2rem" }}>
          <ScrollReveal>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-20 items-center">
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1rem" }}>
                  <div style={{ width: 40, height: 1, background: "var(--gold)" }} />
                  <span style={{ fontSize: "0.65rem", fontWeight: 600, letterSpacing: "0.28em", textTransform: "uppercase", color: "var(--gold)" }}>Why Choose Us</span>
                </div>
                <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.5rem, 2.5vw, 2rem)", fontWeight: 900, color: "#fff", lineHeight: 1.2, marginBottom: "1.5rem" }}>
                  Why {city.name} Chooses <em style={{ fontStyle: "italic", color: "var(--gold-light)" }}>Premier Shine</em>
                </h2>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                  {[
                    "Fully bonded, insured & background-checked team",
                    "Premium eco-certified products — safe for family & pets",
                    "100% satisfaction guarantee on every visit",
                    "Bespoke service plans tailored to your property",
                    "Same-day availability when needed",
                  ].map(item => (
                    <div key={item} style={{ display: "flex", alignItems: "center", gap: "0.75rem", fontSize: "0.83rem", color: "rgba(255,255,255,0.6)", fontWeight: 300 }}>
                      <span style={{ width: 4, height: 4, borderRadius: "50%", background: "var(--gold)", flexShrink: 0, display: "inline-block" }} />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.5rem", fontWeight: 700, color: "#fff", marginBottom: "0.5rem" }}>
                  Ready to Experience the <em style={{ fontStyle: "italic", color: "var(--gold-light)" }}>Difference?</em>
                </h3>
                <p style={{ fontSize: "0.85rem", color: "rgba(255,255,255,0.45)", lineHeight: 1.8, marginBottom: "1rem", fontWeight: 300 }}>
                  Schedule a private consultation for your {city.name} property today.
                </p>
                <Link href="/contact" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", padding: "1rem 2rem", background: "var(--gold)", color: "var(--navy)", fontWeight: 700, fontSize: "0.78rem", letterSpacing: "0.1em", textTransform: "uppercase", borderRadius: 6, textDecoration: "none" }}>
                  Schedule a Consultation
                </Link>
                <a href="tel:6479858848" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", padding: "1rem 2rem", background: "transparent", color: "rgba(255,255,255,0.7)", fontWeight: 500, fontSize: "0.78rem", letterSpacing: "0.1em", textTransform: "uppercase", borderRadius: 6, textDecoration: "none", border: "1px solid rgba(255,255,255,0.15)" }}>
                  (647) 985-8848
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Back link */}
      <div style={{ padding: "2rem", background: "var(--cream-dark)", textAlign: "center" }}>
        <Link href="/service-areas" style={{ fontSize: "0.75rem", color: "var(--muted)", textDecoration: "none", letterSpacing: "0.06em" }}>
          ← All Service Areas
        </Link>
      </div>
    </>
  );
}
