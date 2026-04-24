import ScrollReveal from "./ScrollReveal";

export default function Testimonial() {
  return (
    <section style={{ padding: "8rem 0", background: "var(--cream)", textAlign: "center" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 2rem" }}>
        <ScrollReveal>
          <div style={{ maxWidth: 800, margin: "0 auto" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "1rem", justifyContent: "center", marginBottom: "3rem" }}>
              <div style={{ flex: 1, height: 1, background: "var(--gold)", maxWidth: 80, opacity: 0.4 }} />
              <span style={{ fontSize: "0.65rem", fontWeight: 600, letterSpacing: "0.28em", textTransform: "uppercase", color: "var(--gold)" }}>Client Experience</span>
              <div style={{ flex: 1, height: 1, background: "var(--gold)", maxWidth: 80, opacity: 0.4 }} />
            </div>

            <div style={{ fontSize: "0.9rem", color: "var(--gold)", marginBottom: "2rem", letterSpacing: "0.25em" }}>★ ★ ★ ★ ★</div>

            <blockquote style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(1.4rem, 2.5vw, 2rem)",
              fontWeight: 700, fontStyle: "italic",
              color: "var(--navy)", lineHeight: 1.5, marginBottom: "2.5rem",
            }}>
              &ldquo;The cleaners are always on time, always professional, and always leave my home looking absolutely immaculate. A service I trust completely.&rdquo;
            </blockquote>

            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "1rem" }}>
              <div style={{ width: 1, height: 32, background: "var(--gold)", opacity: 0.3 }} />
              <div style={{ textAlign: "left" }}>
                <div style={{ fontWeight: 700, fontSize: "0.85rem", color: "var(--navy)", letterSpacing: "0.04em" }}>Jerry L.</div>
                <div style={{ fontSize: "0.72rem", color: "var(--muted)", letterSpacing: "0.06em", textTransform: "uppercase" }}>Verified Client · Forest Hill, Toronto</div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
