import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ScrollReveal from "@/components/ScrollReveal";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us",
  description: "Premier Shine is a Toronto-based cleaning company built on faith, integrity, and an unwavering commitment to excellence. Learn our story and values.",
};

const values = [
  { title: "Integrity Above All",      desc: "No hidden fees, no broken promises. We say what we do and do what we say — every single visit." },
  { title: "Service With Purpose",     desc: "We don't simply clean spaces. We restore order, pride, and peace of mind to every home we enter." },
  { title: "Respect for Every Client", desc: "Whether you own a studio or an estate, you're treated with the same dignity, care, and professionalism." },
  { title: "Excellence as a Standard", desc: "We hold ourselves to a standard that goes beyond what clients expect — because we know what's possible." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Story"
        title="Built on Faith,"
        titleEm="Driven by Excellence"
        subtitle="Premier Shine is a Toronto-based family business founded on the belief that everyone deserves a space they're proud of."
      />

      {/* Mission */}
      <section style={{ padding: "7rem 0", background: "#fff" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 2rem" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6rem", alignItems: "center" }}>
            <ScrollReveal>
              <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1rem" }}>
                <div style={{ width: 40, height: 1, background: "var(--gold)" }} />
                <span style={{ fontSize: "0.65rem", fontWeight: 600, letterSpacing: "0.28em", textTransform: "uppercase", color: "var(--gold)" }}>Our Mission</span>
              </div>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.8rem, 3vw, 2.5rem)", fontWeight: 900, color: "var(--navy)", lineHeight: 1.15, marginBottom: "1.5rem" }}>
                A Clean Space Leads to <em style={{ fontStyle: "italic" }}>a Clear Mind</em>
              </h2>
              <p style={{ fontSize: "0.95rem", color: "var(--muted)", lineHeight: 1.9, marginBottom: "1.5rem", fontWeight: 300 }}>
                At Premier Shine, we believe that the environment around you directly shapes the quality of your life. A well-maintained home isn&apos;t a luxury — it&apos;s a foundation for clarity, productivity, and wellbeing.
              </p>
              <p style={{ fontSize: "0.95rem", color: "var(--muted)", lineHeight: 1.9, fontWeight: 300 }}>
                We deliver high-quality, eco-friendly cleaning services for homes and businesses across the Greater Toronto Area — not just as a task to complete, but as a genuine commitment to the people we serve.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.15}>
              <div style={{ background: "var(--navy)", borderRadius: 10, padding: "3rem", border: "1px solid rgba(184,150,90,0.15)" }}>
                <div style={{ fontFamily: "var(--font-display)", fontSize: "1.5rem", fontStyle: "italic", fontWeight: 700, color: "var(--gold-light)", lineHeight: 1.5, marginBottom: "2rem" }}>
                  &ldquo;I have because I was given.<br />I give because I have.&rdquo;
                </div>
                <div style={{ height: 1, background: "rgba(184,150,90,0.2)", marginBottom: "1.5rem" }} />
                <p style={{ fontSize: "0.78rem", color: "rgba(255,255,255,0.45)", lineHeight: 1.7, fontWeight: 300 }}>
                  This is the philosophy that guides everything we do at Premier Shine — from how we treat our clients to how we invest in our team.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Values */}
      <section style={{ padding: "7rem 0", background: "var(--cream)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 2rem" }}>
          <ScrollReveal>
            <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1rem" }}>
              <div style={{ width: 40, height: 1, background: "var(--gold)" }} />
              <span style={{ fontSize: "0.65rem", fontWeight: 600, letterSpacing: "0.28em", textTransform: "uppercase", color: "var(--gold)" }}>What We Stand For</span>
            </div>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.8rem, 3vw, 2.5rem)", fontWeight: 900, color: "var(--navy)", marginBottom: "4rem" }}>
              Our Core Values
            </h2>
          </ScrollReveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "1.5rem" }}>
            {values.map((v, i) => (
              <ScrollReveal key={v.title} delay={i * 0.1}>
                <div style={{ padding: "2.5rem 2rem", border: "1px solid rgba(184,150,90,0.15)", borderRadius: 10, background: "#fff", height: "100%" }}>
                  <div style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--gold)", marginBottom: "1.5rem" }} />
                  <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.1rem", fontWeight: 700, color: "var(--navy)", marginBottom: "0.75rem" }}>{v.title}</h3>
                  <p style={{ fontSize: "0.85rem", color: "var(--muted)", lineHeight: 1.8, fontWeight: 300 }}>{v.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section style={{ padding: "6rem 0", background: "var(--navy)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 2rem" }}>
          <ScrollReveal>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "5rem", alignItems: "center" }}>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1rem" }}>
                  <div style={{ width: 40, height: 1, background: "var(--gold)" }} />
                  <span style={{ fontSize: "0.65rem", fontWeight: 600, letterSpacing: "0.28em", textTransform: "uppercase", color: "var(--gold)" }}>Our Credentials</span>
                </div>
                <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.8rem, 3vw, 2.5rem)", fontWeight: 900, color: "#fff", lineHeight: 1.15, marginBottom: "1.5rem" }}>
                  Trusted, Licensed &amp; <em style={{ fontStyle: "italic", color: "var(--gold-light)" }}>Accountable</em>
                </h2>
                <p style={{ fontSize: "0.9rem", color: "rgba(255,255,255,0.5)", lineHeight: 1.9, fontWeight: 300 }}>
                  Every member of the Premier Shine team is rigorously screened, professionally trained, and fully insured. We operate with complete transparency — local, licensed, and accountable to the communities we serve.
                </p>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                {[
                  { num: "100%", label: "Bonded & Insured" },
                  { num: "100%", label: "Background Checked" },
                  { num: "500+", label: "Properties Served" },
                  { num: "5★",   label: "Client Rating" },
                ].map(s => (
                  <div key={s.label} style={{ padding: "2rem 1.5rem", border: "1px solid rgba(184,150,90,0.15)", borderRadius: 6, background: "rgba(184,150,90,0.05)" }}>
                    <div style={{ fontFamily: "var(--font-display)", fontSize: "2.2rem", fontWeight: 900, color: "var(--gold-light)", lineHeight: 1, marginBottom: "0.4rem" }}>{s.num}</div>
                    <div style={{ fontSize: "0.7rem", fontWeight: 500, color: "rgba(255,255,255,0.45)", letterSpacing: "0.08em", textTransform: "uppercase" }}>{s.label}</div>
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
              Begin Your <em style={{ fontStyle: "italic" }}>Premier Experience</em>
            </h2>
            <p style={{ fontSize: "0.95rem", color: "var(--muted)", marginBottom: "2.5rem", fontWeight: 300 }}>
              We&apos;d love to learn about your home and show you what Premier Shine can do for it.
            </p>
            <Link href="/contact" style={{ display: "inline-flex", alignItems: "center", padding: "1rem 2.25rem", background: "var(--navy)", color: "#fff", fontWeight: 700, fontSize: "0.78rem", letterSpacing: "0.1em", textTransform: "uppercase", borderRadius: 6, textDecoration: "none" }}>
              Schedule a Consultation
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
