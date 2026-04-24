import ScrollReveal from "./ScrollReveal";

const areas = [
  "Forest Hill","Rosedale","Yorkville","Bridle Path","Lawrence Park",
  "Oakville","Mississauga","Vaughan","Richmond Hill","King City",
  "Markham","Burlington","Etobicoke","North York","Leaside","Sunnybrook",
  "Moore Park","+ More",
];

export default function Areas() {
  return (
    <section id="areas" style={{ padding: "6rem 0", background: "#fff" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 2rem" }}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-20 items-start">
          <ScrollReveal>
            <span style={{ fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--teal)", display: "block", marginBottom: "1rem" }}>
              Where We Serve
            </span>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.8rem, 3vw, 2.5rem)", fontWeight: 900, color: "var(--navy)", lineHeight: 1.15, marginBottom: "1rem" }}>
              Serving the GTA&apos;s Most<br />
              <em style={{ fontStyle: "italic" }}>Prestigious Neighbourhoods</em>
            </h2>
            <p style={{ fontSize: "0.92rem", color: "var(--muted)", lineHeight: 1.8, marginBottom: "2rem", fontWeight: 300 }}>
              From Forest Hill to Oakville — we bring our white-glove standard to the most distinguished addresses in the Greater Toronto Area.
            </p>
            <a href="tel:6479858848"
              style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", padding: "0.85rem 1.75rem", background: "var(--navy)", color: "#fff", fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", borderRadius: 6, textDecoration: "none" }}>
              Enquire About Your Area →
            </a>
          </ScrollReveal>

          <ScrollReveal delay={0.15}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "0.6rem" }}>
              {areas.map(area => (
                <div key={area} className="area-chip">{area}</div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
