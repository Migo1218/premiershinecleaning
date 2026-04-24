import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ScrollReveal from "@/components/ScrollReveal";
import Link from "next/link";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers to common questions about Premier Shine Cleaning Services — our process, products, pricing, scheduling, and service areas across the GTA.",
};

const faqs = [
  {
    q: "Are your cleaners bonded, insured, and background-checked?",
    a: "Yes — every member of our team is fully bonded, insured, and has undergone a rigorous background check. You can welcome us into your home with complete peace of mind.",
  },
  {
    q: "What products do you use?",
    a: "We use only premium, eco-certified, non-toxic cleaning products that are safe for your family, children, pets, and fine materials. We never use harsh chemicals that could damage surfaces or leave harmful residues.",
  },
  {
    q: "Do you offer recurring service plans?",
    a: "Yes. We offer weekly, bi-weekly, and monthly service plans — all fully customized around your property's size, your lifestyle, and your preferences. We can also accommodate one-time deep cleans and seasonal services.",
  },
  {
    q: "What is your service area?",
    a: "We serve 30+ cities across the Greater Toronto Area including Toronto, Oakville, Vaughan, Mississauga, Markham, Richmond Hill, Brampton, Ajax, Pickering, Milton, and many more. Contact us if you don't see your city listed.",
  },
  {
    q: "Do you provide a satisfaction guarantee?",
    a: "Absolutely. If you're not fully satisfied with our service, we will return within 24 hours to address any concerns — at no additional cost. Your satisfaction is non-negotiable.",
  },
  {
    q: "How do I get a quote?",
    a: "Contact us via phone at (647) 985-8848, by email at info@premiershinecleaningservices.ca, or through our contact form. We'll schedule a brief consultation to understand your property and provide a tailored service proposal.",
  },
  {
    q: "Do I need to be home during the cleaning?",
    a: "Not at all. Many of our clients provide access instructions and go about their day. We are discreet, professional, and fully insured — your property is in trusted hands.",
  },
  {
    q: "What services are NOT included in a standard clean?",
    a: "For transparency: we do not provide rust removal, animal waste or litter box cleaning, mold or hazardous material removal, ceiling cleaning, heavy furniture or appliance moving, or fragile item handling. Some of these may be available as add-ons — please ask.",
  },
  {
    q: "Can you accommodate same-day or emergency bookings?",
    a: "We do our best to accommodate urgent requests depending on team availability. Contact us directly by phone for same-day needs.",
  },
  {
    q: "What is your pricing model?",
    a: "We offer transparent, customized pricing based on property size, service type, and frequency. There are no hidden fees — ever. Contact us for a no-obligation quote tailored to your specific needs.",
  },
];

export default function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title="Questions &"
        titleEm="Answers"
        subtitle="Everything you need to know about working with Premier Shine."
      />

      <section style={{ padding: "7rem 0", background: "#fff" }}>
        <div style={{ maxWidth: 860, margin: "0 auto", padding: "0 2rem" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
            {faqs.map((item, i) => (
              <ScrollReveal key={i} delay={i * 0.04}>
                <div style={{ padding: "2rem 0", borderBottom: "1px solid rgba(0,0,0,0.07)" }}>
                  <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.05rem", fontWeight: 700, color: "var(--navy)", marginBottom: "0.75rem", display: "flex", alignItems: "flex-start", gap: "1rem" }}>
                    <span style={{ color: "var(--gold)", fontSize: "0.7rem", flexShrink: 0, paddingTop: "0.35rem" }}>◆</span>
                    {item.q}
                  </h3>
                  <p style={{ fontSize: "0.88rem", color: "var(--muted)", lineHeight: 1.85, paddingLeft: "1.6rem", fontWeight: 300 }}>
                    {item.a}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal>
            <div style={{ marginTop: "4rem", padding: "2.5rem", background: "var(--cream)", borderRadius: 8, border: "1px solid rgba(184,150,90,0.15)", textAlign: "center" }}>
              <p style={{ fontSize: "0.9rem", color: "var(--muted)", marginBottom: "1.5rem", fontWeight: 300 }}>
                Have a question that isn&apos;t answered here?
              </p>
              <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
                <Link href="/contact" style={{ display: "inline-flex", alignItems: "center", padding: "0.85rem 1.75rem", background: "var(--navy)", color: "#fff", fontWeight: 700, fontSize: "0.75rem", letterSpacing: "0.1em", textTransform: "uppercase", borderRadius: 6, textDecoration: "none" }}>
                  Contact Us
                </Link>
                <a href="tel:6479858848" style={{ display: "inline-flex", alignItems: "center", padding: "0.85rem 1.75rem", background: "transparent", color: "var(--navy)", fontWeight: 500, fontSize: "0.75rem", letterSpacing: "0.1em", textTransform: "uppercase", borderRadius: 6, textDecoration: "none", border: "1px solid rgba(10,22,40,0.2)" }}>
                  (647) 985-8848
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
