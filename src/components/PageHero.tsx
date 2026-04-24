type Props = {
  eyebrow: string;
  title: string;
  titleEm?: string;
  subtitle?: string;
};

export default function PageHero({ eyebrow, title, titleEm, subtitle }: Props) {
  return (
    <section style={{ background: "var(--navy)", padding: "10rem 0 5rem", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 60% 80% at 80% 50%, rgba(184,150,90,0.06) 0%, transparent 60%), linear-gradient(160deg, #0A1628 0%, #0F2240 100%)", pointerEvents: "none" }} />
      <div className="dot-grid" style={{ position: "absolute", inset: 0, pointerEvents: "none", opacity: 0.4 }} />
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 2rem", position: "relative", zIndex: 1 }}>
        <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1.5rem" }}>
          <div style={{ width: 40, height: 1, background: "var(--gold)" }} />
          <span style={{ fontSize: "0.65rem", fontWeight: 600, letterSpacing: "0.28em", textTransform: "uppercase", color: "var(--gold)" }}>
            {eyebrow}
          </span>
        </div>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2.5rem, 5vw, 4rem)", fontWeight: 900, color: "#fff", lineHeight: 1.08, marginBottom: subtitle ? "1.5rem" : 0 }}>
          {title}
          {titleEm && <><br /><em style={{ fontStyle: "italic", color: "var(--gold-light)" }}>{titleEm}</em></>}
        </h1>
        {subtitle && (
          <p style={{ fontSize: "1rem", color: "rgba(255,255,255,0.5)", lineHeight: 1.8, maxWidth: 600, fontWeight: 300 }}>
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
