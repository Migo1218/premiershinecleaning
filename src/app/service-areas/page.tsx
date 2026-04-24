import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ScrollReveal from "@/components/ScrollReveal";
import Link from "next/link";
import { cities } from "@/lib/cities";

export const metadata: Metadata = {
  title: "Service Areas",
  description: "Premier Shine delivers white-glove cleaning services across 30+ cities in the Greater Toronto Area including Oakville, Vaughan, Mississauga, Markham, Richmond Hill, and more.",
};

const allAreas = [
  "Toronto","Aurora","Ajax","Brampton","Bolton","Concord","Downsview",
  "Don Mills","Etobicoke","Georgetown","King City","Leaside","Mimico",
  "Malton","Maple","Milton","Vaughan","New Toronto","Newmarket",
  "Oakville","Port Credit","Pickering","Richmond Hill","Scarborough",
  "Thornhill","Willowdale","Woodbridge","Whitchurch-Stouffville","Whitby","York","York Mills",
];

export default function ServiceAreasPage() {
  return (
    <>
      <PageHero
        eyebrow="Where We Serve"
        title="The GTA's Most Prestigious"
        titleEm="Neighbourhoods"
        subtitle="From Forest Hill to Oakville — we bring our white-glove standard to the finest addresses across the Greater Toronto Area."
      />

      {/* City cards with pages */}
      <section style={{ padding: "7rem 0", background: "#fff" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 2rem" }}>
          <ScrollReveal>
            <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1rem" }}>
              <div style={{ width: 40, height: 1, background: "var(--gold)" }} />
              <span style={{ fontSize: "0.65rem", fontWeight: 600, letterSpacing: "0.28em", textTransform: "uppercase", color: "var(--gold)" }}>Featured Areas</span>
            </div>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.8rem, 3vw, 2.5rem)", fontWeight: 900, color: "var(--navy)", marginBottom: "4rem" }}>
              Dedicated Service Pages
            </h2>
          </ScrollReveal>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.5rem", marginBottom: "6rem" }}>
            {cities.map((city, i) => (
              <ScrollReveal key={city.slug} delay={i * 0.06}>
                <Link href={`/service-areas/${city.slug}`} style={{ textDecoration: "none", display: "block" }}>
                  <div className="service-card" style={{ cursor: "pointer" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1rem" }}>
                      <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.2rem", fontWeight: 700, color: "var(--navy)" }}>
                        {city.name}
                        <span style={{ fontSize: "0.7rem", fontWeight: 400, color: "var(--muted)", marginLeft: "0.4rem" }}>{city.province}</span>
                      </h3>
                      <span style={{ fontSize: "0.7rem", color: "var(--gold)", fontWeight: 600 }}>→</span>
                    </div>
                    <p style={{ fontSize: "0.82rem", color: "var(--muted)", lineHeight: 1.7, marginBottom: "1.25rem", fontWeight: 300 }}>
                      {city.description}
                    </p>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                      {city.neighborhoods.slice(0, 4).map(n => (
                        <span key={n} style={{ fontSize: "0.68rem", padding: "0.25rem 0.6rem", background: "var(--cream-dark)", borderRadius: 6, color: "var(--muted)", fontWeight: 500 }}>{n}</span>
                      ))}
                      {city.neighborhoods.length > 4 && (
                        <span style={{ fontSize: "0.68rem", padding: "0.25rem 0.6rem", background: "var(--gold-pale)", borderRadius: 6, color: "var(--gold)", fontWeight: 600 }}>+{city.neighborhoods.length - 4} more</span>
                      )}
                    </div>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>

          {/* Full area grid */}
          <ScrollReveal>
            <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "2rem" }}>
              <div style={{ width: 40, height: 1, background: "var(--gold)" }} />
              <span style={{ fontSize: "0.65rem", fontWeight: 600, letterSpacing: "0.28em", textTransform: "uppercase", color: "var(--gold)" }}>All Service Areas</span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: "0.6rem" }}>
              {allAreas.map(area => (
                <div key={area} className="area-chip">{area}</div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "5rem 0", background: "var(--navy)", textAlign: "center" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 2rem" }}>
          <ScrollReveal>
            <p style={{ fontSize: "0.9rem", color: "rgba(255,255,255,0.5)", marginBottom: "1.5rem", fontWeight: 300 }}>
              Don&apos;t see your city? We likely serve it. Give us a call.
            </p>
            <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
              <a href="tel:6479858848" style={{ display: "inline-flex", alignItems: "center", padding: "1rem 2.25rem", background: "var(--gold)", color: "var(--navy)", fontWeight: 700, fontSize: "0.78rem", letterSpacing: "0.1em", textTransform: "uppercase", borderRadius: 6, textDecoration: "none" }}>
                (647) 985-8848
              </a>
              <Link href="/contact" style={{ display: "inline-flex", alignItems: "center", padding: "1rem 2.25rem", background: "transparent", color: "#fff", fontWeight: 500, fontSize: "0.78rem", letterSpacing: "0.1em", textTransform: "uppercase", borderRadius: 6, textDecoration: "none", border: "1px solid rgba(255,255,255,0.2)" }}>
                Send an Enquiry
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
