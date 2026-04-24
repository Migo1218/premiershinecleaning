import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "Contact & Consultation",
  description: "Schedule a private consultation with Premier Shine Cleaning Services. Contact us for luxury residential and commercial cleaning across the Greater Toronto Area.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Get in Touch"
        title="Let's Start"
        titleEm="Your Experience"
        subtitle="We'd love to learn about your property and design a bespoke cleaning plan around your needs."
      />

      <section style={{ padding: "7rem 0", background: "#fff" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 2rem" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: "6rem", alignItems: "start" }}>

            {/* Left — info */}
            <ScrollReveal>
              <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1rem" }}>
                <div style={{ width: 40, height: 1, background: "var(--gold)" }} />
                <span style={{ fontSize: "0.65rem", fontWeight: 600, letterSpacing: "0.28em", textTransform: "uppercase", color: "var(--gold)" }}>Contact</span>
              </div>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.8rem, 3vw, 2.2rem)", fontWeight: 900, color: "var(--navy)", lineHeight: 1.15, marginBottom: "2rem" }}>
                We&apos;re Available<br />for Your Enquiry
              </h2>

              <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem", marginBottom: "3rem" }}>
                {[
                  { label: "Phone", value: "(647) 985-8848", href: "tel:6479858848" },
                  { label: "Email", value: "info@premiershinecleaningservices.ca", href: "mailto:info@premiershinecleaningservices.ca" },
                  { label: "Service Area", value: "Greater Toronto Area & 30+ cities", href: "/service-areas" },
                ].map(item => (
                  <div key={item.label}>
                    <div style={{ fontSize: "0.65rem", fontWeight: 600, letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--gold)", marginBottom: "0.35rem" }}>{item.label}</div>
                    <a href={item.href} style={{ fontSize: "0.95rem", color: "var(--navy)", fontWeight: 500, textDecoration: "none" }}>{item.value}</a>
                  </div>
                ))}
              </div>

              <div style={{ padding: "2rem", background: "var(--cream)", borderRadius: 10, border: "1px solid rgba(184,150,90,0.15)" }}>
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1rem", fontWeight: 700, color: "var(--navy)", marginBottom: "0.75rem" }}>What to Expect</h3>
                <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.6rem" }}>
                  {[
                    "Response within 24 hours",
                    "Private, no-obligation consultation",
                    "Bespoke service plan designed for your property",
                    "Transparent pricing — no hidden fees",
                  ].map(item => (
                    <li key={item} style={{ fontSize: "0.8rem", color: "var(--muted)", display: "flex", alignItems: "center", gap: "0.6rem", fontWeight: 300 }}>
                      <span style={{ width: 4, height: 4, borderRadius: "50%", background: "var(--gold)", flexShrink: 0, display: "inline-block" }} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>

            {/* Right — form */}
            <ScrollReveal delay={0.15}>
              <form style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                  <div>
                    <label style={{ fontSize: "0.65rem", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--muted)", display: "block", marginBottom: "0.5rem" }}>First Name</label>
                    <input type="text" placeholder="Alexandra" style={{ width: "100%", padding: "0.85rem 1rem", border: "1px solid rgba(0,0,0,0.12)", borderRadius: 6, fontSize: "0.88rem", color: "var(--ink)", outline: "none", fontFamily: "var(--font-body)", background: "#fff" }} />
                  </div>
                  <div>
                    <label style={{ fontSize: "0.65rem", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--muted)", display: "block", marginBottom: "0.5rem" }}>Last Name</label>
                    <input type="text" placeholder="Richardson" style={{ width: "100%", padding: "0.85rem 1rem", border: "1px solid rgba(0,0,0,0.12)", borderRadius: 6, fontSize: "0.88rem", color: "var(--ink)", outline: "none", fontFamily: "var(--font-body)", background: "#fff" }} />
                  </div>
                </div>
                <div>
                  <label style={{ fontSize: "0.65rem", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--muted)", display: "block", marginBottom: "0.5rem" }}>Email Address</label>
                  <input type="email" placeholder="your@email.com" style={{ width: "100%", padding: "0.85rem 1rem", border: "1px solid rgba(0,0,0,0.12)", borderRadius: 6, fontSize: "0.88rem", color: "var(--ink)", outline: "none", fontFamily: "var(--font-body)", background: "#fff" }} />
                </div>
                <div>
                  <label style={{ fontSize: "0.65rem", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--muted)", display: "block", marginBottom: "0.5rem" }}>Phone Number</label>
                  <input type="tel" placeholder="(416) 000-0000" style={{ width: "100%", padding: "0.85rem 1rem", border: "1px solid rgba(0,0,0,0.12)", borderRadius: 6, fontSize: "0.88rem", color: "var(--ink)", outline: "none", fontFamily: "var(--font-body)", background: "#fff" }} />
                </div>
                <div>
                  <label style={{ fontSize: "0.65rem", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--muted)", display: "block", marginBottom: "0.5rem" }}>Service Type</label>
                  <select style={{ width: "100%", padding: "0.85rem 1rem", border: "1px solid rgba(0,0,0,0.12)", borderRadius: 6, fontSize: "0.88rem", color: "var(--ink)", outline: "none", fontFamily: "var(--font-body)", background: "#fff" }}>
                    <option value="">Select a service...</option>
                    <option>Recurring Estate Maintenance</option>
                    <option>Deep / Seasonal Clean</option>
                    <option>Move-In / Move-Out</option>
                    <option>Airbnb / Vacation Home</option>
                    <option>Commercial Cleaning</option>
                    <option>Post-Construction</option>
                    <option>Specialty Services</option>
                    <option>Other / Not Sure</option>
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: "0.65rem", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--muted)", display: "block", marginBottom: "0.5rem" }}>Tell Us About Your Property</label>
                  <textarea rows={5} placeholder="Property size, location, specific needs, preferred schedule..." style={{ width: "100%", padding: "0.85rem 1rem", border: "1px solid rgba(0,0,0,0.12)", borderRadius: 6, fontSize: "0.88rem", color: "var(--ink)", outline: "none", fontFamily: "var(--font-body)", background: "#fff", resize: "vertical" }} />
                </div>
                <button type="submit" style={{ padding: "1rem 2rem", background: "var(--navy)", color: "#fff", fontWeight: 700, fontSize: "0.78rem", letterSpacing: "0.1em", textTransform: "uppercase", borderRadius: 6, border: "none", cursor: "pointer", fontFamily: "var(--font-body)", transition: "background 0.2s" }}>
                  Send Enquiry
                </button>
                <p style={{ fontSize: "0.72rem", color: "var(--muted)", textAlign: "center", fontWeight: 300 }}>
                  We respond to all enquiries within 24 hours.
                </p>
              </form>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}
