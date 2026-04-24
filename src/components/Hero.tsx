import Image from "next/image";

export default function Hero() {
  return (
    <section style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", overflow: "hidden", background: "var(--navy)" }}>
      {/* Background photo */}
      <Image
        src="/luxuryinterior.jpg"
        alt=""
        fill
        priority
        style={{ objectFit: "cover", objectPosition: "center", zIndex: 0 }}
        sizes="100vw"
      />
      {/* Dark navy overlay for text legibility */}
      <div style={{
        position: "absolute", inset: 0, zIndex: 1,
        background: "linear-gradient(160deg, rgba(10,22,40,0.82) 0%, rgba(15,34,64,0.78) 60%, rgba(10,22,40,0.85) 100%)",
      }} />
      {/* Subtle gold radial accent */}
      <div style={{
        position: "absolute", inset: 0, zIndex: 2,
        background: "radial-gradient(ellipse 70% 60% at 65% 35%, rgba(184,150,90,0.06) 0%, transparent 55%)",
        pointerEvents: "none",
      }} />
      <div className="dot-grid" style={{ position: "absolute", inset: 0, pointerEvents: "none", opacity: 0.35, zIndex: 2 }} />

      {/* Thin gold vertical line — editorial detail */}
      <div style={{ position: "absolute", left: "50%", top: 0, bottom: 0, width: 1, background: "linear-gradient(to bottom, transparent, rgba(184,150,90,0.15), transparent)", pointerEvents: "none", zIndex: 3 }} />

      {/* Decorative ring */}
      <div style={{
        position: "absolute", right: -160, top: "50%", transform: "translateY(-50%)",
        width: 720, height: 720, borderRadius: "50%",
        border: "1px solid rgba(184,150,90,0.12)", pointerEvents: "none", zIndex: 3,
      }}>
        <div style={{ position: "absolute", inset: 80, borderRadius: "50%", border: "1px solid rgba(184,150,90,0.07)" }} />
      </div>

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 2rem", position: "relative", zIndex: 4, paddingTop: "8rem", paddingBottom: "5rem" }}>
        <div style={{ maxWidth: 700 }}>
          {/* Eyebrow */}
          <div className="anim-1" style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "2.5rem" }}>
            <div style={{ width: 48, height: 1, background: "var(--gold)" }} />
            <span style={{ fontSize: "0.65rem", fontWeight: 600, letterSpacing: "0.28em", textTransform: "uppercase", color: "var(--gold)" }}>
              White-Glove Cleaning · Greater Toronto Area
            </span>
          </div>

          {/* Headline */}
          <h1 className="anim-2" style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(3rem, 5.5vw, 5rem)",
            fontWeight: 900, lineHeight: 1.05, color: "#fff", marginBottom: "2rem",
          }}>
            Your Home Deserves<br />
            <em style={{ fontStyle: "italic", color: "var(--gold-light)" }}>the Finest.</em>
          </h1>

          {/* Sub */}
          <p className="anim-3" style={{ fontSize: "1.05rem", lineHeight: 1.8, color: "rgba(255,255,255,0.55)", maxWidth: 540, marginBottom: "3rem", fontWeight: 300, letterSpacing: "0.01em" }}>
            Exclusive cleaning services for luxury residences, estates, and high-end properties
            across the Greater Toronto Area — performed by our vetted, professional team.
          </p>

          {/* CTAs */}
          <div className="anim-4" style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginBottom: "4rem" }}>
            <a href="tel:6479858848"
              style={{ display: "inline-flex", alignItems: "center", gap: "0.6rem", padding: "1rem 2.25rem", background: "var(--gold)", color: "var(--navy)", fontWeight: 700, fontSize: "0.82rem", letterSpacing: "0.06em", textTransform: "uppercase", borderRadius: 6, textDecoration: "none", transition: "all 0.2s" }}>
              Schedule a Consultation
            </a>
            <a href="tel:6479858848"
              style={{ display: "inline-flex", alignItems: "center", gap: "0.6rem", padding: "1rem 2.25rem", background: "transparent", color: "rgba(255,255,255,0.8)", fontWeight: 500, fontSize: "0.82rem", letterSpacing: "0.06em", textTransform: "uppercase", borderRadius: 6, textDecoration: "none", border: "1px solid rgba(255,255,255,0.2)", transition: "all 0.2s" }}>
              (647) 985-8848
            </a>
          </div>

          {/* Trust badges */}
          <div className="anim-5" style={{ display: "flex", gap: "2.5rem", flexWrap: "wrap", paddingTop: "2rem", borderTop: "1px solid rgba(255,255,255,0.08)" }}>
            {[
              { icon: "◆", label: "Fully Vetted & Discreet Staff" },
              { icon: "◆", label: "Premium Eco Products" },
              { icon: "◆", label: "Bespoke Service Plans" },
              { icon: "◆", label: "Satisfaction Guaranteed" },
            ].map(({ icon, label }) => (
              <div key={label} style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                <span style={{ fontSize: "0.4rem", color: "var(--gold)" }}>{icon}</span>
                <span style={{ fontSize: "0.72rem", fontWeight: 500, color: "rgba(255,255,255,0.5)", letterSpacing: "0.04em" }}>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
