import ScrollReveal from "./ScrollReveal";
import Link from "next/link";

export default function CtaBanner() {
  return (
    <section style={{ padding: "7rem 0", background: "var(--cream-dark)", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 60% 80% at 50% 50%, rgba(184,150,90,0.06) 0%, transparent 70%)", pointerEvents: "none" }} />

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 2rem", position: "relative", zIndex: 1 }}>
        <ScrollReveal>
          <div className="flex flex-col md:flex-row gap-8 md:gap-16 items-start md:items-center">
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1.5rem" }}>
                <div style={{ width: 40, height: 1, background: "var(--gold)" }} />
                <span style={{ fontSize: "0.65rem", fontWeight: 600, letterSpacing: "0.28em", textTransform: "uppercase", color: "var(--gold)" }}>
                  Begin Your Experience
                </span>
              </div>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", fontWeight: 900, color: "var(--navy)", lineHeight: 1.15, marginBottom: "1rem" }}>
                Ready to Elevate the Standard<br />
                <em style={{ fontStyle: "italic" }}>of Your Home?</em>
              </h2>
              <p style={{ fontSize: "0.95rem", color: "var(--muted)", lineHeight: 1.8, maxWidth: 480, fontWeight: 300 }}>
                Schedule a private consultation and let us design a bespoke cleaning program for your property.
              </p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem", minWidth: 220 }}>
              <Link href="/contact"
                style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", padding: "1rem 2rem", background: "var(--navy)", color: "#fff", fontWeight: 600, fontSize: "0.78rem", letterSpacing: "0.1em", textTransform: "uppercase", borderRadius: 6, textDecoration: "none", whiteSpace: "nowrap" }}>
                Schedule a Consultation
              </Link>
              <a href="tel:6479858848"
                style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", padding: "1rem 2rem", background: "transparent", color: "var(--navy)", fontWeight: 500, fontSize: "0.78rem", letterSpacing: "0.1em", textTransform: "uppercase", borderRadius: 6, textDecoration: "none", border: "1px solid rgba(10,22,40,0.2)", whiteSpace: "nowrap" }}>
                (647) 985-8848
              </a>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
