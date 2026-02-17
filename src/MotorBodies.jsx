import React, { useState, useEffect, useRef } from "react";

/* ============================================================
   DESIGN TOKENS
============================================================ */
const T = {
  black:     "#0a0a0a",
  surface:   "#111111",
  surface2:  "#161616",
  border:    "#1e1e1e",
  border2:   "#2a2a2a",
  red:       "#c0392b",
  redDim:    "#9b2d22",
  redGlow:   "rgba(192,57,43,0.15)",
  white:     "#f0ede8",
  whiteDim:  "#9a9590",
  whiteFaint:"#3a3733",
};

/* ============================================================
   GLOBAL STYLES (injected once)
============================================================ */
const globalCSS = `
  @import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:ital,wght@0,300;0,400;0,600;0,700;0,900;1,300&family=Barlow:wght@300;400;500;600&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; }
  body { background: ${T.black}; color: ${T.white}; font-family: 'Barlow', sans-serif; font-weight: 300; }
  ::-webkit-scrollbar { width: 4px; } ::-webkit-scrollbar-track { background: ${T.black}; } ::-webkit-scrollbar-thumb { background: ${T.border2}; }
  ::selection { background: ${T.red}; color: ${T.white}; }
`;

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

/* ============================================================
   ICONS
============================================================ */
const Icon = {
  Phone: ({ size = 16, color = "currentColor" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.67A2 2 0 012 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
    </svg>
  ),
  Arrow: ({ size = 16 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
      <path d="M5 12h14M12 5l7 7-7 7"/>
    </svg>
  ),
  Check: ({ size = 14 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
      <polyline points="20 6 9 17 4 12"/>
    </svg>
  ),
  Pin: ({ size = 14 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
    </svg>
  ),
  Mail: ({ size = 14 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
    </svg>
  ),
  Play: ({ size = 22 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={T.white}><polygon points="5 3 19 12 5 21 5 3"/></svg>
  ),
  Menu: () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>
    </svg>
  ),
  Close: () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
    </svg>
  ),
};

/* ============================================================
   SHARED COMPONENTS
============================================================ */
function SectionLabel({ children, centered = false }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20, justifyContent: centered ? "center" : "flex-start" }}>
      {!centered && <span style={{ display: "block", width: 32, height: 1, background: T.red }} />}
      <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 11, fontWeight: 700, letterSpacing: "0.25em", textTransform: "uppercase", color: T.red }}>
        {children}
      </span>
      {centered && <span style={{ display: "block", width: 32, height: 1, background: T.red }} />}
    </div>
  );
}

function SectionTitle({ children, style = {} }) {
  return (
    <h2 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: "clamp(36px,5vw,60px)", lineHeight: 1.0, letterSpacing: "-0.01em", textTransform: "uppercase", color: T.white, ...style }}>
      {children}
    </h2>
  );
}

function BtnPrimary({ children, href = "#contact", onClick, style = {} }) {
  return (
    <a href={href} onClick={onClick} style={{ display: "inline-flex", alignItems: "center", gap: 10, fontFamily: "'Barlow Condensed', sans-serif", fontSize: 13, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: T.white, background: T.red, padding: "12px 24px", textDecoration: "none", transition: "background 0.2s", cursor: "pointer", ...style }}
      onMouseEnter={e => e.currentTarget.style.background = T.redDim}
      onMouseLeave={e => e.currentTarget.style.background = T.red}>
      {children}
    </a>
  );
}

/* ============================================================
   NAVIGATION
============================================================ */
function Nav() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const links = [
    { label: "Services", href: "#services" },
    { label: "Our Work", href: "#work" },
    { label: "Videos", href: "#videos" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
    { label: "Academy ↗", href: "#academy", special: true },
  ];

  const navStyle = {
    position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
    background: scrolled ? "rgba(10,10,10,0.97)" : "rgba(10,10,10,0.92)",
    backdropFilter: "blur(12px)",
    borderBottom: `1px solid ${T.border}`,
    transition: "background 0.3s",
  };

  return (
    <>
      <nav style={navStyle}>
        <div style={{ maxWidth: 1240, margin: "0 auto", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>
          {/* Logo */}
          <a href="#home" style={{ display: "flex", alignItems: "baseline", gap: 8, textDecoration: "none" }}>
            <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 26, fontWeight: 900, letterSpacing: "-0.02em", textTransform: "uppercase", color: T.white }}>
              Motor<span style={{ color: T.red }}>Bodies</span>
            </span>
            <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 9, fontWeight: 600, letterSpacing: "0.2em", textTransform: "uppercase", color: T.whiteDim }}>UK</span>
          </a>

          {/* Desktop links */}
          <ul style={{ display: "flex", alignItems: "stretch", listStyle: "none", gap: 0, height: 64 }}>
            {links.map(l => (
              <li key={l.label}>
                <a href={l.href} style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 13, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: l.special ? T.redDim : T.whiteDim, padding: "0 18px", height: 64, display: "flex", alignItems: "center", textDecoration: "none", borderRight: `1px solid ${T.border}`, borderLeft: l.label === "Services" ? `1px solid ${T.border}` : "none", fontStyle: l.special ? "italic" : "normal", transition: "color 0.2s" }}
                  onMouseEnter={e => e.currentTarget.style.color = T.white}
                  onMouseLeave={e => e.currentTarget.style.color = l.special ? T.redDim : T.whiteDim}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <a href="tel:+441234567890" style={{ display: "flex", alignItems: "center", gap: 7, fontFamily: "'Barlow Condensed', sans-serif", fontSize: 13, fontWeight: 700, color: T.white, textDecoration: "none" }}>
              <Icon.Phone size={14} color={T.red} /> 0800 123 4567
            </a>
            <BtnPrimary href="#contact">Free Estimate</BtnPrimary>
          </div>

          {/* Hamburger */}
          <button onClick={() => setMobileOpen(v => !v)} style={{ display: "none", background: "none", border: "none", color: T.white, cursor: "pointer", padding: 4 }} className="hamburger" aria-label="Menu">
            {mobileOpen ? <Icon.Close /> : <Icon.Menu />}
          </button>
        </div>

        {/* Mobile drawer */}
        {mobileOpen && (
          <div style={{ position: "fixed", top: 64, left: 0, right: 0, bottom: 0, background: T.black, borderTop: `1px solid ${T.border}`, padding: 24, display: "flex", flexDirection: "column", gap: 4, zIndex: 99 }}>
            {links.map(l => (
              <a key={l.label} href={l.href} onClick={() => setMobileOpen(false)}
                style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 28, fontWeight: 700, textTransform: "uppercase", color: l.special ? T.redDim : T.whiteDim, padding: "14px 0", borderBottom: `1px solid ${T.border}`, textDecoration: "none" }}>
                {l.label}
              </a>
            ))}
            <BtnPrimary href="#contact" onClick={() => setMobileOpen(false)} style={{ marginTop: 20, justifyContent: "center" }}>
              Get Free Estimate <Icon.Arrow />
            </BtnPrimary>
          </div>
        )}
      </nav>

      {/* Responsive style injected */}
      <style>{`
        @media (max-width: 900px) {
          nav ul, nav > div > div:last-child > a:first-child, nav > div > div:last-child > a:last-child { display: none !important; }
          .hamburger { display: flex !important; }
        }
      `}</style>
    </>
  );
}

/* ============================================================
   HERO
============================================================ */
function Hero() {
  return (
    <section id="home" style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "flex-end", paddingBottom: 80, overflow: "hidden", paddingTop: 64 }}>
      {/* Background */}
      <div style={{ position: "absolute", inset: 0, background: `linear-gradient(160deg, rgba(10,10,10,0.4) 0%, rgba(10,10,10,0.72) 50%, rgba(10,10,10,0.94) 100%), radial-gradient(ellipse 80% 60% at 70% 40%, rgba(60,40,20,0.35) 0%, transparent 60%), radial-gradient(ellipse 50% 80% at 20% 70%, rgba(192,57,43,0.08) 0%, transparent 50%), linear-gradient(120deg, #1a1209 0%, #0d0d0d 40%, #141010 100%)` }}>
        {/* Grid overlay */}
        <div style={{ position: "absolute", inset: 0, backgroundImage: `repeating-linear-gradient(0deg,transparent,transparent 79px,rgba(255,255,255,0.018) 79px,rgba(255,255,255,0.018) 80px),repeating-linear-gradient(90deg,transparent,transparent 79px,rgba(255,255,255,0.018) 79px,rgba(255,255,255,0.018) 80px)` }} />
      </div>

      {/* Left accent line */}
      <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 4, background: `linear-gradient(to bottom, transparent, ${T.red} 30%, ${T.red} 70%, transparent)`, opacity: 0.55 }} />

      <div style={{ maxWidth: 1240, margin: "0 auto", padding: "0 24px", position: "relative", zIndex: 1, width: "100%" }}>
        <div style={{ maxWidth: 760 }}>
          <p style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 11, fontWeight: 600, letterSpacing: "0.3em", textTransform: "uppercase", color: T.red, marginBottom: 24, display: "flex", alignItems: "center", gap: 14 }}>
            <span style={{ display: "block", width: 40, height: 1, background: T.red }} />
            MotorBodies — Est. 2013 — United Kingdom
          </p>

          <h1 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: "clamp(64px,10vw,128px)", lineHeight: 0.9, letterSpacing: "-0.02em", textTransform: "uppercase", color: T.white, marginBottom: 28 }}>
            Accident<br />
            <span style={{ fontWeight: 300, fontStyle: "italic", color: T.whiteDim, fontSize: "0.72em" }}>Repair</span><br />
            Specialists
          </h1>

          <p style={{ fontSize: 17, fontWeight: 300, color: T.whiteDim, maxWidth: 520, lineHeight: 1.75, marginBottom: 44, borderLeft: `2px solid ${T.whiteFaint}`, paddingLeft: 20 }}>
            From minor dents to major structural damage — we restore vehicles to manufacturer standards. Precision repairs, trusted by drivers across the UK.
          </p>

          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <BtnPrimary href="#contact" style={{ padding: "16px 36px", fontSize: 14 }}>
              Get Free Estimate <Icon.Arrow size={14} />
            </BtnPrimary>
            <a href="tel:+441234567890" style={{ display: "inline-flex", alignItems: "center", gap: 10, fontFamily: "'Barlow Condensed', sans-serif", fontSize: 14, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: T.white, border: `1px solid ${T.border2}`, padding: "15px 36px", textDecoration: "none", transition: "border-color 0.2s" }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = T.whiteDim; e.currentTarget.style.background = "rgba(255,255,255,0.04)"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = T.border2; e.currentTarget.style.background = "transparent"; }}>
              <Icon.Phone size={14} color={T.red} /> Call Now: 0800 123 4567
            </a>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div style={{ position: "absolute", bottom: 80, right: 24, display: "flex", gap: 0, borderLeft: `1px solid ${T.border}` }}>
        {[ ["10+", "Years Experience"], ["3k+", "Vehicles Restored"], ["98%", "Satisfaction"] ].map(([num, label]) => (
          <div key={label} style={{ padding: "20px 28px", borderRight: `1px solid ${T.border}`, borderTop: `1px solid ${T.border}`, borderBottom: `1px solid ${T.border}`, background: "rgba(17,17,17,0.85)", backdropFilter: "blur(8px)", textAlign: "center" }}>
            <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 36, fontWeight: 900, color: T.white, lineHeight: 1, display: "block" }}>{num}</span>
            <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 10, fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", color: T.whiteDim, display: "block", marginTop: 4 }}>{label}</span>
          </div>
        ))}
      </div>

      <style>{`@media(max-width:768px){section#home > div:last-of-type{display:none;}}`}</style>
    </section>
  );
}

/* ============================================================
   TRUST BAR
============================================================ */
function TrustBar() {
  const items = ["Insurance Approved", "Manufacturer Standards", "Lifetime Warranty on All Work", "Free Courtesy Cars", "No-Obligation Estimates", "BS 10125 Accredited", "Thatcham Approved Repairer"];
  return (
    <div style={{ background: T.red, borderTop: `1px solid ${T.redDim}`, borderBottom: `1px solid ${T.redDim}`, overflowX: "auto" }}>
      <div style={{ display: "flex", alignItems: "stretch", whiteSpace: "nowrap" }}>
        {items.map((item, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "14px 28px", borderRight: "1px solid rgba(255,255,255,0.15)", borderLeft: i === 0 ? "1px solid rgba(255,255,255,0.15)" : "none", flexShrink: 0 }}>
            <Icon.Check size={14} />
            <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" }}>{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ============================================================
   SERVICES
============================================================ */
const services = [
  {
    num: "01 / 04",
    name: "Structural Frame\nStraightening",
    tag: "Safety Critical",
    icon: (
      <svg width="44" height="44" viewBox="0 0 44 44" fill="none" stroke={T.red} strokeWidth="1.5" strokeLinecap="round">
        <rect x="4" y="14" width="36" height="16" rx="2"/><path d="M8 14v16M36 14v16M16 18h12M16 22h12M16 26h8"/>
        <circle cx="10" cy="34" r="3"/><circle cx="34" cy="34" r="3"/>
      </svg>
    ),
    desc: "Accident damage can compromise your vehicle's safety structure without obvious visual signs. We use computerised chassis alignment systems to restore factory-standard geometry — protecting you and your passengers in any future impact.",
  },
  {
    num: "02 / 04",
    name: "Professional Paint\n& Colour Matching",
    tag: "OEM Matched",
    icon: (
      <svg width="44" height="44" viewBox="0 0 44 44" fill="none" stroke={T.red} strokeWidth="1.5" strokeLinecap="round">
        <circle cx="22" cy="22" r="14"/><circle cx="22" cy="22" r="7"/>
        <path d="M22 8v4M22 32v4M8 22h4M32 22h4M14 14l2.5 2.5M27.5 27.5L30 30M30 14l-2.5 2.5M16.5 27.5L14 30"/>
      </svg>
    ),
    desc: "A poor paint match is immediately visible and reduces resale value. Our digital spectrophotometer reads your vehicle's exact colour code and formulates a blend indistinguishable from the original factory finish — on every panel, every time.",
  },
  {
    num: "03 / 04",
    name: "Electrical &\nMechanical Repairs",
    tag: "Diagnostics Included",
    icon: (
      <svg width="44" height="44" viewBox="0 0 44 44" fill="none" stroke={T.red} strokeWidth="1.5" strokeLinecap="round">
        <circle cx="12" cy="30" r="6"/><circle cx="32" cy="30" r="6"/>
        <path d="M6 30H2M18 30h8M38 30h4M12 24v-8l10-8h10v16M22 16h6"/><circle cx="32" cy="16" r="2"/>
      </svg>
    ),
    desc: "Modern vehicles embed safety systems throughout their structure — sensors, wiring, ADAS components. We diagnose and repair collision-related electrical and mechanical damage using manufacturer-grade diagnostic equipment, so every system functions exactly as designed.",
  },
  {
    num: "04 / 04",
    name: "Full Refitting\n& Alignment",
    tag: "Post-Repair Certified",
    icon: (
      <svg width="44" height="44" viewBox="0 0 44 44" fill="none" stroke={T.red} strokeWidth="1.5" strokeLinecap="round">
        <path d="M8 22h28M14 16l-6 6 6 6M30 16l6 6-6 6"/><circle cx="22" cy="22" r="3"/>
        <path d="M22 8v6M22 30v6M8 12l4 4M32 28l4 4M32 12l-4 4M12 28l-4 4"/>
      </svg>
    ),
    desc: "The final stage is as important as the first. We complete a comprehensive post-repair inspection — wheel alignment, headlight calibration, ADAS sensor recalibration, and a full safety check — before your vehicle leaves our workshop.",
  },
];

function ServiceCard({ service, index }) {
  const [hovered, setHovered] = useState(false);
  const [ref, visible] = useInView(0.1);
  return (
    <div ref={ref} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      style={{ background: hovered ? T.surface2 : T.black, padding: "44px 40px", position: "relative", overflow: "hidden", transition: "background 0.25s", opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(24px)", transitionDelay: `${index * 80}ms`, transitionProperty: "opacity, transform, background", transitionDuration: visible ? "0.5s, 0.5s, 0.25s" : "0s" }}>
      <div style={{ position: "absolute", top: 0, left: 0, width: 3, height: hovered ? "100%" : 0, background: T.red, transition: "height 0.35s ease" }} />
      <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 11, fontWeight: 700, letterSpacing: "0.2em", color: T.whiteFaint, display: "block", marginBottom: 28 }}>{service.num}</span>
      <div style={{ marginBottom: 20 }}>{service.icon}</div>
      <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 22, fontWeight: 700, letterSpacing: "0.02em", textTransform: "uppercase", color: T.white, marginBottom: 14, lineHeight: 1.1, whiteSpace: "pre-line" }}>{service.name}</h3>
      <p style={{ fontSize: 14, fontWeight: 300, color: T.whiteDim, lineHeight: 1.75 }}>{service.desc}</p>
      <span style={{ display: "inline-block", marginTop: 20, fontFamily: "'Barlow Condensed', sans-serif", fontSize: 10, fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: T.red, border: `1px solid ${T.redDim}`, padding: "5px 10px", opacity: 0.7 }}>{service.tag}</span>
    </div>
  );
}

function Services() {
  const [ref, visible] = useInView();
  return (
    <section id="services" style={{ padding: "120px 0", background: T.surface, borderTop: `1px solid ${T.border}` }}>
      <div style={{ maxWidth: 1240, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, alignItems: "end", marginBottom: 72 }} ref={ref}>
          <div style={{ opacity: visible ? 1 : 0, transform: visible ? "none" : "translateY(20px)", transition: "opacity 0.6s, transform 0.6s" }}>
            <SectionLabel>What We Do</SectionLabel>
            <SectionTitle>Complete Accident<br /><em style={{ fontStyle: "italic", fontWeight: 300, color: T.whiteDim }}>Repair Services</em></SectionTitle>
          </div>
          <p style={{ fontSize: 16, color: T.whiteDim, lineHeight: 1.75, opacity: visible ? 1 : 0, transform: visible ? "none" : "translateY(20px)", transition: "opacity 0.6s 0.15s, transform 0.6s 0.15s" }}>
            Every repair is handled by I-CAR trained technicians using manufacturer-approved methods. We don't cut corners — we restore your vehicle to the exact condition it was in before the accident, structurally and cosmetically.
          </p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 1, background: T.border, border: `1px solid ${T.border}` }}>
          {services.map((s, i) => <ServiceCard key={i} service={s} index={i} />)}
        </div>
      </div>
      <style>{`@media(max-width:768px){#services .svc-header{grid-template-columns:1fr!important;} #services .svc-grid{grid-template-columns:1fr!important;}}`}</style>
    </section>
  );
}

/* ============================================================
   BEFORE & AFTER
============================================================ */
const cases = [
  { type: "Rear-End Collision", title: "BMW 3 Series — Boot & Bumper Rebuild", desc: "Full rear quarter panel replacement, boot lid straightening, rear bumper refitting, and precision colour-match respray across three panels. Returned within 5 working days." },
  { type: "Front Impact — Insurance Repair", title: "Ford Focus — Full Frontal Restoration", desc: "Chassis straightening, front subframe replacement, bonnet and wing panel swap, headlight unit replacement with ADAS recalibration, and factory-standard paint finish throughout." },
  { type: "Roof & Hail Damage", title: "Audi A4 — Panel Dent Removal & Respray", desc: "Multi-panel PDR across roof, bonnet and both front wings. Where paint was compromised, precision colour-blended respray ensured a seamless finish across all affected areas." },
];

function BACard({ c, index }) {
  const [ref, visible] = useInView(0.1);
  return (
    <div ref={ref} style={{ background: T.black, opacity: visible ? 1 : 0, transform: visible ? "none" : "translateY(28px)", transition: `opacity 0.55s ${index * 100}ms, transform 0.55s ${index * 100}ms` }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 2, background: T.border, height: 220 }}>
        {/* Before */}
        <div style={{ position: "relative", overflow: "hidden", background: `radial-gradient(ellipse 60% 40% at 50% 60%, rgba(80,50,30,0.5) 0%, transparent 70%), linear-gradient(135deg, #1a1008 0%, #0f0f0f 100%)` }}>
          <svg style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: "80%", opacity: 0.35 }} viewBox="0 0 200 80" fill="none" stroke="#ff6b5b" strokeWidth="1">
            <path d="M30 55 L20 55 L20 45 L30 35 L60 30 L100 28 L140 30 L165 35 L175 45 L175 55 L30 55Z"/><circle cx="50" cy="58" r="9"/><circle cx="150" cy="58" r="9"/>
            <path d="M140 32 L155 38 L148 35Z" fill="#ff6b5b" opacity="0.6"/><path d="M145 30 L168 44" stroke="#ff6b5b" strokeWidth="1.5"/>
          </svg>
          <span style={{ position: "absolute", bottom: 8, left: 8, fontFamily: "'Barlow Condensed', sans-serif", fontSize: 9, fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", padding: "4px 8px", background: "rgba(0,0,0,0.8)", color: "#ff6b5b" }}>Before</span>
        </div>
        {/* After */}
        <div style={{ position: "relative", overflow: "hidden", background: `radial-gradient(ellipse 80% 60% at 50% 40%, rgba(40,40,50,0.3) 0%, transparent 70%), linear-gradient(135deg, #141414 0%, #0d0d0d 100%)` }}>
          <svg style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: "80%", opacity: 0.5 }} viewBox="0 0 200 80" fill="none" stroke={T.white} strokeWidth="1">
            <path d="M30 55 L20 55 L20 45 L30 35 L60 30 L100 28 L140 30 L165 35 L175 45 L175 55 L30 55Z"/><circle cx="50" cy="58" r="9"/><circle cx="150" cy="58" r="9"/>
          </svg>
          <span style={{ position: "absolute", bottom: 8, left: 8, fontFamily: "'Barlow Condensed', sans-serif", fontSize: 9, fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", padding: "4px 8px", background: T.red, color: T.white }}>After</span>
        </div>
      </div>
      <div style={{ padding: "24px", background: T.surface, borderTop: `1px solid ${T.border}` }}>
        <p style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 10, fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: T.red, marginBottom: 8 }}>{c.type}</p>
        <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 18, fontWeight: 700, textTransform: "uppercase", color: T.white, marginBottom: 8, lineHeight: 1.1 }}>{c.title}</h3>
        <p style={{ fontSize: 13, color: T.whiteDim, lineHeight: 1.65 }}>{c.desc}</p>
      </div>
    </div>
  );
}

function BeforeAfter() {
  const [ref, visible] = useInView();
  return (
    <section id="work" style={{ padding: "120px 0", background: T.black }}>
      <div style={{ maxWidth: 1240, margin: "0 auto", padding: "0 24px" }}>
        <div ref={ref} style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 64, gap: 24, flexWrap: "wrap", opacity: visible ? 1 : 0, transform: visible ? "none" : "translateY(20px)", transition: "opacity 0.6s, transform 0.6s" }}>
          <div>
            <SectionLabel>Proven Results</SectionLabel>
            <SectionTitle>Before <em style={{ fontStyle: "italic", fontWeight: 300, color: T.whiteDim }}>&</em><br />After</SectionTitle>
          </div>
          <BtnPrimary href="#contact">Request Estimate <Icon.Arrow /></BtnPrimary>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 2, background: T.border }}>
          {cases.map((c, i) => <BACard key={i} c={c} index={i} />)}
        </div>
      </div>
      <style>{`@media(max-width:900px){#work .ba-grid{grid-template-columns:1fr 1fr!important;} #work .ba-grid > *:last-child{grid-column:1/-1!important;}} @media(max-width:600px){#work .ba-grid{grid-template-columns:1fr!important;}}`}</style>
    </section>
  );
}

/* ============================================================
   VIDEO SECTION
============================================================ */
const videos = [
  { id: "VIDEO_ID_1", label: "Featured", title: "From Crash to Showroom: A Complete Structural Repair", featured: true },
  { id: "VIDEO_ID_2", label: "Workshop Tour", title: "Inside the MotorBodies Workshop" },
  { id: "VIDEO_ID_3", label: "Real Project", title: "Customer Story: Range Rover Front-End Rebuild" },
];

function VideoCard({ v }) {
  const [loaded, setLoaded] = useState(false);
  const [active, setActive] = useState(false);
  return (
    <div style={{ background: T.black }}>
      <div style={{ position: "relative", width: "100%", paddingBottom: "56.25%" }}>
        {active ? (
          <iframe
            style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", border: "none" }}
            src={`https://www.youtube.com/embed/${v.id}?autoplay=1&rel=0&modestbranding=1&color=white`}
            title={v.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <div onClick={() => setActive(true)} style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", cursor: "pointer", gap: 16, background: `radial-gradient(ellipse 70% 50% at 50% 50%, rgba(192,57,43,0.07) 0%, transparent 70%), repeating-linear-gradient(90deg,transparent,transparent 39px,rgba(255,255,255,0.01) 39px,rgba(255,255,255,0.01) 40px), ${T.surface2}` }}>
            <div style={{ width: 64, height: 64, border: `2px solid rgba(255,255,255,0.3)`, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", transition: "border-color 0.2s, background 0.2s" }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = T.red; e.currentTarget.style.background = T.redGlow; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.3)"; e.currentTarget.style.background = "transparent"; }}>
              <Icon.Play />
            </div>
            <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 11, fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", color: T.whiteDim }}>Play Video</span>
          </div>
        )}
      </div>
      <div style={{ padding: "20px 24px", borderTop: `1px solid ${T.border}` }}>
        <p style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 10, fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: T.red, marginBottom: 6 }}>{v.label}</p>
        <p style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 16, fontWeight: 700, textTransform: "uppercase", color: T.white, lineHeight: 1.2 }}>{v.title}</p>
      </div>
    </div>
  );
}

function VideoSection() {
  const [ref, visible] = useInView();
  return (
    <section id="videos" style={{ padding: "120px 0", background: T.surface, borderTop: `1px solid ${T.border}`, borderBottom: `1px solid ${T.border}` }}>
      <div style={{ maxWidth: 1240, margin: "0 auto", padding: "0 24px" }}>
        <div ref={ref} style={{ textAlign: "center", marginBottom: 64, opacity: visible ? 1 : 0, transform: visible ? "none" : "translateY(20px)", transition: "opacity 0.6s, transform 0.6s" }}>
          <SectionLabel centered>Watch &amp; Learn</SectionLabel>
          <SectionTitle>See Our Work<br /><em style={{ fontStyle: "italic", fontWeight: 300, color: T.whiteDim }}>in Action</em></SectionTitle>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 2, background: T.border }}>
          <VideoCard v={videos[0]} />
          <div style={{ display: "flex", flexDirection: "column", gap: 2, background: T.border }}>
            <VideoCard v={videos[1]} />
            <VideoCard v={videos[2]} />
          </div>
        </div>
        <p style={{ textAlign: "center", marginTop: 20, fontSize: 12, color: T.whiteFaint }}>
          Replace <code style={{ background: T.border, padding: "2px 6px", borderRadius: 2, color: T.whiteDim }}>VIDEO_ID_1/2/3</code> in the source with your actual YouTube video IDs
        </p>
      </div>
      <style>{`@media(max-width:768px){#videos .vgrid{grid-template-columns:1fr!important;}}`}</style>
    </section>
  );
}

/* ============================================================
   CREDIBILITY
============================================================ */
const badges = [
  ["10+", "Years of specialist accident repair"],
  ["All", "Major insurers approved"],
  ["3k+", "Vehicles successfully restored"],
  ["∞", "Lifetime warranty on all repairs"],
];

const testimonials = [
  { initials: "JH", name: "James H.", vehicle: "VW Golf — Rear Impact Repair", text: "The repair to my VW Golf was flawless. I genuinely couldn't tell which panels had been replaced — the colour match was perfect. They kept me updated throughout and delivered exactly on time. I'd use MotorBodies again without hesitation." },
  { initials: "SR", name: "Sarah R.", vehicle: "Audi A3 — Insurance Claim Repair", text: "I was nervous about an insurance repair — worried they'd rush it. MotorBodies were thorough, professional, and the work was exceptional. My Audi looked better leaving than it did before the accident." },
  { initials: "MT", name: "Mark T.", vehicle: "BMW 5 Series — Structural Repair", text: "Structural damage from a motorway impact — I was told by another bodyshop it might be a write-off. MotorBodies assessed it properly, repaired the chassis and had me back on the road in under two weeks. Outstanding team." },
];

function Credibility() {
  const [leftRef, leftVis] = useInView();
  const [rightRef, rightVis] = useInView();

  return (
    <section id="about" style={{ padding: "120px 0", background: T.black }}>
      <div style={{ maxWidth: 1240, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "start" }}>

          {/* Left — badges */}
          <div ref={leftRef}>
            <SectionLabel>Why MotorBodies</SectionLabel>
            <SectionTitle>Built on<br /><em style={{ fontStyle: "italic", fontWeight: 300, color: T.whiteDim }}>Reputation</em></SectionTitle>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 2, background: T.border, marginTop: 48 }}>
              {badges.map(([num, label], i) => (
                <div key={i} style={{ background: T.surface, padding: "32px 28px", borderTop: `3px solid transparent`, transition: "border-color 0.25s", opacity: leftVis ? 1 : 0, transform: leftVis ? "none" : "translateY(20px)", transitionProperty: "opacity, transform, border-color", transitionDuration: "0.5s, 0.5s, 0.25s", transitionDelay: `${i * 80}ms` }}
                  onMouseEnter={e => e.currentTarget.style.borderTopColor = T.red}
                  onMouseLeave={e => e.currentTarget.style.borderTopColor = "transparent"}>
                  <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 48, fontWeight: 900, color: T.white, lineHeight: 1, display: "block" }}>{num}</span>
                  <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 11, fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", color: T.whiteDim, display: "block", marginTop: 6, lineHeight: 1.4 }}>{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right — testimonials */}
          <div ref={rightRef}>
            <SectionLabel>Customer Testimonials</SectionLabel>
            <div style={{ display: "flex", flexDirection: "column", gap: 2, background: T.border }}>
              {testimonials.map((t, i) => (
                <div key={i} style={{ background: T.surface, padding: "28px 32px", position: "relative", opacity: rightVis ? 1 : 0, transform: rightVis ? "none" : "translateY(20px)", transition: `opacity 0.55s ${i * 120}ms, transform 0.55s ${i * 120}ms` }}>
                  <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 80, fontWeight: 900, color: T.red, opacity: 0.15, position: "absolute", top: 10, left: 20, lineHeight: 1, pointerEvents: "none" }}>"</span>
                  <p style={{ fontSize: 14, fontWeight: 300, color: T.whiteDim, lineHeight: 1.75, marginBottom: 16, position: "relative", zIndex: 1 }}>{t.text}</p>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <div style={{ width: 32, height: 32, borderRadius: "50%", background: T.surface2, border: `1px solid ${T.border2}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Barlow Condensed', sans-serif", fontSize: 12, fontWeight: 700, color: T.red, flexShrink: 0 }}>{t.initials}</div>
                    <div>
                      <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: T.white, display: "block" }}>{t.name}</span>
                      <span style={{ fontSize: 11, color: T.whiteDim, display: "block" }}>{t.vehicle}</span>
                    </div>
                    <span style={{ marginLeft: "auto", color: T.red, fontSize: 12, letterSpacing: 2 }}>★★★★★</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
      <style>{`@media(max-width:900px){#about > div > div{grid-template-columns:1fr!important;gap:48px!important;}}`}</style>
    </section>
  );
}

/* ============================================================
   CERTIFICATIONS
============================================================ */
function Certs() {
  const certs = [["BS 10125", "PAS Accredited"], ["Thatcham", "Approved Repairer"], ["I-CAR", "Trained Technicians"], ["ABI", "Insurance Approved"], ["RMI", "Member"], ["ISO 9001", "Quality Certified"]];
  return (
    <div style={{ background: T.surface, borderTop: `1px solid ${T.border}`, borderBottom: `1px solid ${T.border}`, padding: "32px 0" }}>
      <div style={{ maxWidth: 1240, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 40, flexWrap: "wrap", justifyContent: "center" }}>
          {certs.map(([name, sub], i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, opacity: 0.5, transition: "opacity 0.2s", cursor: "default" }}
              onMouseEnter={e => e.currentTarget.style.opacity = "0.9"}
              onMouseLeave={e => e.currentTarget.style.opacity = "0.5"}>
              <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 13, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: T.white, border: `1px solid ${T.border2}`, padding: "6px 14px" }}>{name}</span>
              <span style={{ fontSize: 12, color: T.whiteDim }}>{sub}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   FINAL CTA / CONTACT
============================================================ */
function ContactForm() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", make: "", model: "", damage: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => { setSent(false); setForm({ name: "", phone: "", email: "", make: "", model: "", damage: "", message: "" }); }, 3500);
  };

  const inputStyle = { background: T.surface, border: `1px solid ${T.border}`, color: T.white, fontFamily: "'Barlow', sans-serif", fontSize: 14, fontWeight: 300, padding: "12px 16px", outline: "none", width: "100%", appearance: "none" };
  const labelStyle = { fontFamily: "'Barlow Condensed', sans-serif", fontSize: 10, fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: T.whiteDim, display: "block", marginBottom: 6 };

  return (
    <div style={{ background: T.black, border: `1px solid ${T.border}`, padding: "44px 40px", position: "relative" }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: T.red }} />
      <p style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 22, fontWeight: 700, textTransform: "uppercase", color: T.white, marginBottom: 32, letterSpacing: "0.02em" }}>Free Estimate Request</p>

      <form onSubmit={handleSubmit}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 }}>
          <div>
            <label style={labelStyle}>Full Name</label>
            <input style={inputStyle} type="text" placeholder="John Smith" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required
              onFocus={e => e.target.style.borderColor = T.red} onBlur={e => e.target.style.borderColor = T.border} />
          </div>
          <div>
            <label style={labelStyle}>Phone Number</label>
            <input style={inputStyle} type="tel" placeholder="07700 000 000" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} required
              onFocus={e => e.target.style.borderColor = T.red} onBlur={e => e.target.style.borderColor = T.border} />
          </div>
        </div>

        <div style={{ marginBottom: 14 }}>
          <label style={labelStyle}>Email Address</label>
          <input style={inputStyle} type="email" placeholder="john@example.com" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
            onFocus={e => e.target.style.borderColor = T.red} onBlur={e => e.target.style.borderColor = T.border} />
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 }}>
          <div>
            <label style={labelStyle}>Vehicle Make</label>
            <input style={inputStyle} type="text" placeholder="e.g. Ford, BMW" value={form.make} onChange={e => setForm(f => ({ ...f, make: e.target.value }))}
              onFocus={e => e.target.style.borderColor = T.red} onBlur={e => e.target.style.borderColor = T.border} />
          </div>
          <div>
            <label style={labelStyle}>Model & Year</label>
            <input style={inputStyle} type="text" placeholder="e.g. Focus 2021" value={form.model} onChange={e => setForm(f => ({ ...f, model: e.target.value }))}
              onFocus={e => e.target.style.borderColor = T.red} onBlur={e => e.target.style.borderColor = T.border} />
          </div>
        </div>

        <div style={{ marginBottom: 14 }}>
          <label style={labelStyle}>Type of Damage</label>
          <select style={{ ...inputStyle, backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' fill='none' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%239a9590' stroke-width='1.5'/%3E%3C/svg%3E")`, backgroundRepeat: "no-repeat", backgroundPosition: "right 14px center", paddingRight: 36 }}
            value={form.damage} onChange={e => setForm(f => ({ ...f, damage: e.target.value }))}
            onFocus={e => e.target.style.borderColor = T.red} onBlur={e => e.target.style.borderColor = T.border}>
            <option value="" disabled>Select damage type</option>
            <option>Front-end / bonnet damage</option>
            <option>Rear-end / boot damage</option>
            <option>Side panel / door damage</option>
            <option>Structural / chassis damage</option>
            <option>Multiple panels / major damage</option>
            <option>Paintwork / cosmetic repair</option>
            <option>Other — I'll describe below</option>
          </select>
        </div>

        <div style={{ marginBottom: 14 }}>
          <label style={labelStyle}>Describe the Damage</label>
          <textarea style={{ ...inputStyle, resize: "vertical", minHeight: 90 }} placeholder="Briefly describe what happened and the visible damage..." value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
            onFocus={e => e.target.style.borderColor = T.red} onBlur={e => e.target.style.borderColor = T.border} />
        </div>

        <button type="submit" style={{ width: "100%", fontFamily: "'Barlow Condensed', sans-serif", fontSize: 14, fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", color: T.white, background: sent ? T.redDim : T.red, padding: "16px 24px", display: "flex", alignItems: "center", justifyContent: "center", gap: 10, border: "none", cursor: "pointer", transition: "background 0.2s", marginTop: 6 }}
          onMouseEnter={e => !sent && (e.currentTarget.style.background = T.redDim)}
          onMouseLeave={e => !sent && (e.currentTarget.style.background = T.red)}>
          {sent ? "✓ Estimate Request Sent!" : <><span>Request Free Estimate</span><Icon.Arrow size={16} /></>}
        </button>

        <p style={{ textAlign: "center", fontSize: 12, color: T.whiteFaint, marginTop: 14, lineHeight: 1.5 }}>
          Free, no-obligation estimate. We typically respond within 2–4 hours on weekdays.<br />
          Insurance enquiries handled directly — we manage the paperwork for you.
        </p>
      </form>
    </div>
  );
}

function FinalCTA() {
  const [ref, visible] = useInView();
  return (
    <section id="contact" style={{ padding: "120px 0", background: T.surface, borderTop: `1px solid ${T.border}`, position: "relative", overflow: "hidden" }}>
      {/* Background text */}
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", fontFamily: "'Barlow Condensed', sans-serif", fontSize: "18vw", fontWeight: 900, color: T.border, pointerEvents: "none", whiteSpace: "nowrap", letterSpacing: "-0.04em", opacity: 0.4, userSelect: "none" }}>ESTIMATE</div>

      <div style={{ maxWidth: 1240, margin: "0 auto", padding: "0 24px", position: "relative", zIndex: 1 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "start" }}>

          <div ref={ref} style={{ opacity: visible ? 1 : 0, transform: visible ? "none" : "translateY(24px)", transition: "opacity 0.6s, transform 0.6s" }}>
            <SectionLabel>Start Your Repair</SectionLabel>
            <SectionTitle style={{ marginBottom: 20 }}>Get Your Free<br /><em style={{ fontStyle: "italic", fontWeight: 300, color: T.whiteDim }}>Repair Estimate</em><br />Today</SectionTitle>
            <p style={{ fontSize: 16, color: T.whiteDim, lineHeight: 1.75, marginBottom: 36 }}>
              Tell us about your vehicle and damage. We'll assess it — no obligation, no pressure. Most estimates are completed within 24 hours, and insurance paperwork is handled on your behalf.
            </p>
            <a href="tel:+441234567890" style={{ display: "flex", alignItems: "center", gap: 16, padding: "20px 24px", background: T.black, border: `1px solid ${T.border2}`, borderLeft: `3px solid ${T.red}`, textDecoration: "none" }}>
              <Icon.Phone size={24} color={T.red} />
              <div>
                <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 10, fontWeight: 600, letterSpacing: "0.2em", textTransform: "uppercase", color: T.whiteDim, display: "block" }}>Speak to a Technician Now</span>
                <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 26, fontWeight: 700, color: T.white, letterSpacing: "0.02em", display: "block", lineHeight: 1.2 }}>0800 123 4567</span>
              </div>
            </a>
          </div>

          <ContactForm />
        </div>
      </div>
      <style>{`@media(max-width:900px){#contact > div > div:last-child{grid-template-columns:1fr!important;gap:48px!important;}}`}</style>
    </section>
  );
}

/* ============================================================
   FOOTER
============================================================ */
function Footer() {
  const services = ["Structural Repairs", "Paint & Colour Matching", "Electrical Diagnostics", "Full Vehicle Alignment", "Insurance Repairs", "ADAS Calibration"];
  const company = ["About MotorBodies", "Before & After", "Watch Our Work", "Careers", "Academy ↗", "Privacy Policy"];
  const contact = [
    { Icon: Icon.Phone, text: "0800 123 4567\n", sub: "Mon–Fri 8am–6pm, Sat 9am–3pm" },
    { Icon: Icon.Mail, text: "info@motorbodies.co.uk" },
    { Icon: Icon.Pin, text: "Unit 12, Industrial Quarter\nSheffield, S1 2AB, United Kingdom" },
  ];

  return (
    <footer style={{ background: T.black, borderTop: `1px solid ${T.border}`, padding: "64px 0 32px" }}>
      <div style={{ maxWidth: 1240, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1.5fr", gap: 48, paddingBottom: 48, borderBottom: `1px solid ${T.border}` }}>

          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginBottom: 16 }}>
              <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 30, fontWeight: 900, letterSpacing: "-0.02em", textTransform: "uppercase", color: T.white }}>Motor<span style={{ color: T.red }}>Bodies</span></span>
              <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 9, fontWeight: 600, letterSpacing: "0.2em", textTransform: "uppercase", color: T.whiteDim }}>UK</span>
            </div>
            <p style={{ fontSize: 13, color: T.whiteDim, lineHeight: 1.7, marginBottom: 24, maxWidth: 280 }}>Professional accident repair specialists. Restoring vehicles to manufacturer standards since 2013.</p>
            <div style={{ display: "flex", gap: 8 }}>
              {["f", "ig", "yt"].map((s, i) => (
                <a key={i} href="#" style={{ width: 34, height: 34, border: `1px solid ${T.border2}`, display: "flex", alignItems: "center", justifyContent: "center", color: T.whiteDim, textDecoration: "none", fontFamily: "'Barlow Condensed', sans-serif", fontSize: 11, fontWeight: 700, transition: "border-color 0.2s, color 0.2s" }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = T.red; e.currentTarget.style.color = T.white; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = T.border2; e.currentTarget.style.color = T.whiteDim; }}>
                  {s.toUpperCase()}
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <p style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 11, fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: T.white, marginBottom: 20 }}>Services</p>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 10 }}>
              {services.map(s => (
                <li key={s}><a href="#services" style={{ fontSize: 13, color: T.whiteDim, textDecoration: "none", transition: "color 0.2s" }} onMouseEnter={e => e.target.style.color = T.white} onMouseLeave={e => e.target.style.color = T.whiteDim}>{s}</a></li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <p style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 11, fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: T.white, marginBottom: 20 }}>Company</p>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 10 }}>
              {company.map(c => (
                <li key={c}><a href="#" style={{ fontSize: 13, color: c.includes("Academy") ? T.redDim : T.whiteDim, textDecoration: "none", transition: "color 0.2s" }} onMouseEnter={e => e.target.style.color = T.white} onMouseLeave={e => e.target.style.color = c.includes("Academy") ? T.redDim : T.whiteDim}>{c}</a></li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 11, fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: T.white, marginBottom: 20 }}>Contact Us</p>
            {contact.map(({ Icon: Ic, text, sub }, i) => (
              <div key={i} style={{ display: "flex", gap: 10, marginBottom: 16, alignItems: "flex-start" }}>
                <div style={{ color: T.red, flexShrink: 0, marginTop: 2 }}><Ic size={14} /></div>
                <span style={{ fontSize: 13, color: T.whiteDim, lineHeight: 1.5, whiteSpace: "pre-line" }}>
                  {text}{sub && <span style={{ fontSize: 11, opacity: 0.6, display: "block" }}>{sub}</span>}
                </span>
              </div>
            ))}
          </div>

        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: 28, flexWrap: "wrap", gap: 12 }}>
          <p style={{ fontSize: 12, color: T.whiteFaint }}>© 2025 MotorBodies Ltd. All rights reserved. Registered in England & Wales No. 00000000.</p>
          <p style={{ fontSize: 12, color: T.whiteFaint }}>
            <a href="#" style={{ color: T.whiteDim, textDecoration: "none" }} onMouseEnter={e => e.target.style.color = T.white} onMouseLeave={e => e.target.style.color = T.whiteDim}>Privacy</a>
            {" · "}
            <a href="#" style={{ color: T.whiteDim, textDecoration: "none" }} onMouseEnter={e => e.target.style.color = T.white} onMouseLeave={e => e.target.style.color = T.whiteDim}>Terms</a>
            {" · "}
            <a href="#" style={{ color: T.whiteDim, textDecoration: "none" }} onMouseEnter={e => e.target.style.color = T.white} onMouseLeave={e => e.target.style.color = T.whiteDim}>Cookies</a>
          </p>
        </div>
      </div>
      <style>{`@media(max-width:900px){footer .footer-grid{grid-template-columns:1fr 1fr!important;}} @media(max-width:600px){footer .footer-grid{grid-template-columns:1fr!important;}}`}</style>
    </footer>
  );
}

/* ============================================================
   ROOT APP
============================================================ */
export default function MotorBodies() {
  // Inject global CSS once
  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = globalCSS;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  return (
    <>
      <Nav />
      <Hero />
      <TrustBar />
      <Services />
      <BeforeAfter />
      <VideoSection />
      <Credibility />
      <Certs />
      <FinalCTA />
      <Footer />
    </>
  );
}
