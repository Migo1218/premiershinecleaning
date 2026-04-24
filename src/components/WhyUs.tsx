import Image from "next/image";
import ScrollReveal from "./ScrollReveal";

const features = [
  { icon: "◆", title: "Vetted & Discreet Professionals", desc: "Every member of our team undergoes rigorous background checks. We handle your home with the discretion it deserves." },
  { icon: "◆", title: "Bespoke Service Plans",           desc: "No two estates are alike. We build a cleaning program around your property, schedule, and exacting standards." },
  { icon: "◆", title: "Premium Eco-Certified Products",  desc: "We use only curated, non-toxic products that are safe for your family, art, and fine materials." },
  { icon: "◆", title: "Unconditional Guarantee",         desc: "If your expectations aren't fully met, we return within 24 hours — no questions asked." },
];

const cards = [
  { num: "500+", label: "Luxury Properties Served", sub: "Across the GTA", wide: true },
  { num: "30+",  label: "Cities Covered" },
  { num: "5★",   label: "Client Rating" },
];

export default function WhyUs() {
  return (
    <section id="about" style={{ padding: "8rem 0", background: "var(--navy)", position: "relative", overflow: "hidden" }}>
      <Image
        src="/luxuryinterioroverlay.jpg"
        alt=""
        fill
        style={{ objectFit: "cover", objectPosition: "center", zIndex: 0, opacity: 0.45 }}
        sizes="100vw"
      />
      <div style={{ position: "absolute", inset: 0, zIndex: 1, background: "linear-gradient(160deg, rgba(10,22,40,0.78) 0%, rgba(15,34,64,0.74) 60%, rgba(10,22,40,0.80) 100%)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", top: -300, right: -200, width: 700, height: 700, borderRadius: "50%", background: "radial-gradient(circle, rgba(184,150,90,0.05) 0%, transparent 65%)", pointerEvents: "none", zIndex: 2 }} />

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 2rem", position: "relative", zIndex: 3 }}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-20 items-center">
          {/* Left */}
          <ScrollReveal>
            <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1.5rem" }}>
              <div style={{ width: 40, height: 1, background: "var(--gold)" }} />
              <span style={{ fontSize: "0.65rem", fontWeight: 600, letterSpacing: "0.28em", textTransform: "uppercase", color: "var(--gold)" }}>
                The Premier Standard
              </span>
            </div>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2rem, 3.5vw, 2.8rem)", fontWeight: 900, color: "#fff", lineHeight: 1.15, marginBottom: "1.5rem" }}>
              A Level of Care<br />
              <em style={{ fontStyle: "italic", color: "var(--gold-light)" }}>Reserved for the Few</em>
            </h2>
            <p style={{ fontSize: "0.95rem", color: "rgba(255,255,255,0.45)", lineHeight: 1.9, marginBottom: "3rem", fontWeight: 300 }}>
              We don&apos;t serve everyone — we serve discerning homeowners who understand that their property
              is an investment and their time is invaluable. Every visit is an exercise in precision.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
              {features.map(f => (
                <div key={f.title} className="why-feature">
                  <div style={{ fontSize: "0.5rem", color: "var(--gold)", flexShrink: 0, paddingTop: "0.3rem" }}>{f.icon}</div>
                  <div>
                    <h4 style={{ fontSize: "0.88rem", fontWeight: 700, color: "#fff", marginBottom: "0.25rem", letterSpacing: "0.01em" }}>{f.title}</h4>
                    <p style={{ fontSize: "0.78rem", color: "rgba(255,255,255,0.4)", lineHeight: 1.7, fontWeight: 300 }}>{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>

          {/* Right — stat cards */}
          <ScrollReveal delay={0.2}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
              {cards.map((c, i) => (
                <div key={c.label} style={{
                  borderRadius: 8,
                  padding: "2.5rem 2rem",
                  border: "1px solid rgba(184,150,90,0.15)",
                  background: i === 0 ? "rgba(184,150,90,0.08)" : "rgba(255,255,255,0.02)",
                  gridColumn: i === 0 ? "span 2" : undefined,
                }}>
                  <div style={{ fontFamily: "var(--font-display)", fontSize: "3.2rem", fontWeight: 900, color: "var(--gold-light)", lineHeight: 1, marginBottom: "0.4rem" }}>{c.num}</div>
                  <div style={{ fontSize: "0.7rem", fontWeight: 500, color: "rgba(255,255,255,0.5)", letterSpacing: "0.1em", textTransform: "uppercase" }}>{c.label}</div>
                  {"sub" in c && c.sub && <div style={{ fontSize: "0.7rem", color: "rgba(255,255,255,0.3)", marginTop: "0.25rem" }}>{c.sub}</div>}
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
