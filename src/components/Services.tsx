import ScrollReveal from "./ScrollReveal";
import Link from "next/link";

const services = [
  {
    href: "/residential",
    icon: "◈",
    title: "Estate & Residential",
    desc: "Comprehensive cleaning for luxury homes, estates, and high-end residences — tailored entirely to your property and preferences.",
    items: ["Recurring white-glove maintenance", "Deep estate cleaning", "Move-in / move-out preparation", "Vacation home & Airbnb management"],
  },
  {
    href: "/commercial",
    icon: "◈",
    title: "Luxury Commercial",
    desc: "Discreet, professional cleaning for executive offices, showrooms, and premium commercial spaces that demand perfection.",
    items: ["Executive office suites", "Penthouse & high-rise units", "Showrooms & lobbies", "Post-event restoration"],
  },
  {
    href: "/specialty",
    icon: "◈",
    title: "Bespoke Specialty",
    desc: "Meticulous attention to the details that others overlook — because extraordinary homes require extraordinary care.",
    items: ["Fine surface & material care", "Interior window detailing", "Appliance & cabinet deep clean", "Post-construction finishing"],
  },
];

export default function Services() {
  return (
    <section id="services" style={{ padding: "8rem 0", background: "#fff" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 2rem" }}>
        <ScrollReveal>
          <div style={{ marginBottom: "5rem" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1.5rem" }}>
              <div style={{ width: 40, height: 1, background: "var(--gold)" }} />
              <span style={{ fontSize: "0.65rem", fontWeight: 600, letterSpacing: "0.28em", textTransform: "uppercase", color: "var(--gold)" }}>
                Our Services
              </span>
            </div>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 900, color: "var(--navy)", lineHeight: 1.1, maxWidth: 520 }}>
              Cleaning Crafted for Exceptional Homes
            </h2>
          </div>
        </ScrollReveal>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.5rem" }}>
          {services.map((s, i) => (
            <ScrollReveal key={s.title} delay={i * 0.1}>
              <Link href={s.href} style={{ textDecoration: "none", display: "block" }}>
                <div className="service-card" style={{ cursor: "pointer" }}>
                  <div style={{ fontSize: "1.2rem", color: "var(--gold)", marginBottom: "1.75rem", letterSpacing: "0.1em" }}>
                    {s.icon}
                  </div>
                  <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.35rem", fontWeight: 700, color: "var(--navy)", marginBottom: "0.85rem", letterSpacing: "-0.01em" }}>
                    {s.title}
                  </h3>
                  <p style={{ fontSize: "0.875rem", color: "var(--muted)", lineHeight: 1.8, marginBottom: "1.75rem" }}>
                    {s.desc}
                  </p>
                  <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.55rem" }}>
                    {s.items.map(item => (
                      <li key={item} style={{ fontSize: "0.8rem", color: "var(--ink)", fontWeight: 500, display: "flex", alignItems: "center", gap: "0.75rem" }}>
                        <span style={{ width: 4, height: 4, borderRadius: "50%", background: "var(--gold)", flexShrink: 0, display: "inline-block" }} />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", marginTop: "2rem", fontSize: "0.75rem", fontWeight: 600, color: "var(--gold)", letterSpacing: "0.08em", textTransform: "uppercase" }}>
                    Learn More →
                  </span>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
