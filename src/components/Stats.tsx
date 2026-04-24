"use client";

import { useEffect, useRef, useState } from "react";

function Counter({ target, suffix = "+" }: { target: number; suffix?: string }) {
  const [value, setValue] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        const duration = 1800;
        const start = performance.now();
        const animate = (now: number) => {
          const progress = Math.min((now - start) / duration, 1);
          const ease = 1 - Math.pow(1 - progress, 3);
          setValue(Math.floor(ease * target));
          if (progress < 1) requestAnimationFrame(animate);
        };
        requestAnimationFrame(animate);
        observer.disconnect();
      }
    }, { threshold: 0.5 });
    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return <span ref={ref}>{value}{suffix}</span>;
}

const items = [
  { value: 500,  suffix: "+", label: "Luxury Properties Served" },
  { value: 30,   suffix: "+", label: "Cities Across the GTA" },
  { value: null, display: "5★", label: "Client Satisfaction" },
  { value: 10,   suffix: "+", label: "Years of Excellence" },
];

export default function Stats() {
  return (
    <section style={{ background: "var(--navy-mid)", padding: "3rem 0", borderTop: "1px solid rgba(184,150,90,0.2)", borderBottom: "1px solid rgba(184,150,90,0.2)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 2rem" }}>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 text-center">
          {items.map(({ value, suffix, display, label }) => (
            <div key={label} style={{ padding: "1rem 0" }}>
              <div style={{ fontFamily: "var(--font-display)", fontSize: "2.4rem", fontWeight: 900, color: "var(--gold-light)", lineHeight: 1, marginBottom: "0.4rem" }}>
                {display ?? <Counter target={value!} suffix={suffix} />}
              </div>
              <div style={{ fontSize: "0.7rem", fontWeight: 500, letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(255,255,255,0.45)" }}>
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
