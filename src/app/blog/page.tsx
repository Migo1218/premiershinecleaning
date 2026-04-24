import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ScrollReveal from "@/components/ScrollReveal";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Blog & Insights",
  description: "Expert cleaning tips, home care guides, and insights from the Premier Shine team — helping you maintain a pristine, healthy home.",
};

const posts = [
  {
    slug: "deep-cleaning-checklist",
    category: "Home Care",
    date: "March 2025",
    title: "The Ultimate Deep Clean Checklist for Luxury Homes",
    excerpt: "A room-by-room guide to the deep cleaning tasks that separate a maintained home from a truly immaculate one — written by our team of professional cleaners.",
    readTime: "6 min read",
  },
  {
    slug: "eco-cleaning-products",
    category: "Products & Safety",
    date: "February 2025",
    title: "Why We Only Use Eco-Certified, Non-Toxic Cleaning Products",
    excerpt: "The products that enter your home matter as much as the clean itself. We explain why we made the commitment to eco-certified, non-toxic cleaning solutions — and what it means for your family.",
    readTime: "4 min read",
  },
  {
    slug: "move-out-cleaning-guide",
    category: "Moving",
    date: "January 2025",
    title: "How to Prepare for a Move-Out Clean (And Why It Matters)",
    excerpt: "Whether you're selling, renting, or simply transitioning, a professional move-out clean can make the difference between a smooth handover and a dispute. Here's what you need to know.",
    readTime: "5 min read",
  },
];

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Blog & Insights"
        title="Expert Advice for"
        titleEm="Discerning Homes"
        subtitle="Home care guides, product insights, and professional tips from the Premier Shine team."
      />

      <section style={{ padding: "7rem 0", background: "#fff" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto", padding: "0 2rem" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
            {posts.map((post, i) => (
              <ScrollReveal key={post.slug} delay={i * 0.08}>
                <article style={{ padding: "3rem 0", borderBottom: "1px solid rgba(0,0,0,0.07)" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "1.5rem", marginBottom: "1rem" }}>
                    <span style={{ fontSize: "0.65rem", fontWeight: 600, letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--gold)" }}>{post.category}</span>
                    <span style={{ width: 3, height: 3, borderRadius: "50%", background: "var(--muted)", opacity: 0.4, display: "inline-block" }} />
                    <span style={{ fontSize: "0.72rem", color: "var(--muted)", fontWeight: 300 }}>{post.date}</span>
                    <span style={{ width: 3, height: 3, borderRadius: "50%", background: "var(--muted)", opacity: 0.4, display: "inline-block" }} />
                    <span style={{ fontSize: "0.72rem", color: "var(--muted)", fontWeight: 300 }}>{post.readTime}</span>
                  </div>
                  <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.2rem, 2.5vw, 1.6rem)", fontWeight: 700, color: "var(--navy)", marginBottom: "0.85rem", lineHeight: 1.3 }}>
                    {post.title}
                  </h2>
                  <p style={{ fontSize: "0.88rem", color: "var(--muted)", lineHeight: 1.85, marginBottom: "1.5rem", fontWeight: 300, maxWidth: 680 }}>
                    {post.excerpt}
                  </p>
                  <span style={{ fontSize: "0.75rem", fontWeight: 600, color: "var(--gold)", letterSpacing: "0.08em", textTransform: "uppercase" }}>
                    Coming Soon →
                  </span>
                </article>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal>
            <div style={{ marginTop: "5rem", padding: "2.5rem", background: "var(--cream)", borderRadius: 8, border: "1px solid rgba(184,150,90,0.15)", textAlign: "center" }}>
              <p style={{ fontSize: "0.9rem", color: "var(--muted)", marginBottom: "0.75rem", fontWeight: 300 }}>
                Have a question about home care or our services?
              </p>
              <p style={{ fontSize: "0.83rem", color: "var(--muted)", marginBottom: "1.75rem", fontWeight: 300 }}>
                We&apos;d love to hear from you — our team is happy to advise on any aspect of home maintenance.
              </p>
              <Link href="/contact" style={{ display: "inline-flex", alignItems: "center", padding: "0.85rem 1.75rem", background: "var(--navy)", color: "#fff", fontWeight: 700, fontSize: "0.75rem", letterSpacing: "0.1em", textTransform: "uppercase", borderRadius: 6, textDecoration: "none" }}>
                Get in Touch
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
