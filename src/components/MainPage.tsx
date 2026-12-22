
import React, { useEffect, useState, useRef } from "react";
import type { Locale } from "@/i18n/translations";
import { LangProvider, useLang } from "@/components/LangProvider";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import galleryImagesData from "@/gallery-data.json";

import nearbyDirectory from "../data/nearby-directory.json";
const nearbyTitles: Record<Locale,string> = {"en":"Nearby places","es":"Lugares cercanos","zh":"周边景点","qu":"Qayllapi watukuna kitikuna"};

function NearbyDirectory() {
  const {locale} = useLang();
  return <section id="nearby" className="guideindex"><h2>{nearbyTitles[locale]}</h2><div className="glist">{nearbyDirectory[locale].map(item => <a key={item.slug} href={`/${locale}/nearby/${item.slug}/`}>{item.name}</a>)}</div></section>;
}

const MAPS_URL = "https://maps.app.goo.gl/bBdBGNwo6QqUcx7L8";

const GOOGLE_REVIEWS = [
  { name: "María G.", avatar: "MG", rating: 5, date: "2024-11-20", text: "Increíble ver Saqsaywaman en persona. La precisión del corte de la piedra es asombrosa. Un must-see en Cusco." },
  { name: "John S.", avatar: "JS", rating: 5, date: "2024-10-15", text: "Saqsaywaman is a masterpiece of Inca stonework. The massive stones weighing over 100 tons are amazing!" },
  { name: "Carlos R.", avatar: "CR", rating: 5, date: "2024-09-10", text: "Una obra maestra de la arquitectura inca. Saqsaywaman es impresionante con sus piedras megalíticas." },
  { name: "María Fernanda", avatar: "MF", rating: 5, date: "2024-08-25", text: "¡Saqsaywaman es impresionante! Las piedras megalíticas pesan más de 100 toneladas. Una obra maestra de la ingeniería inca, imperdible en Cusco." },
  { name: "Ana P.", avatar: "AP", rating: 5, date: "2024-07-18", text: "Hermoso ejemplo de la arquitectura inca. Saqsaywaman es único en el mundo. Muy recomendado visitar." },
  { name: "Michael T.", avatar: "MT", rating: 5, date: "2024-06-05", text: "Fantastic example of Inca masonry. Saqsaywaman is world-famous for good reason. The megalithic stones are incredible!" },
];

function ScrollReveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add("visible"); obs.unobserve(el); } },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${className}`}>{children}</div>;
}

function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  const [theme, setThemeState] = useState<string>("light");

  useEffect(() => {
    const current = document.documentElement.getAttribute("data-theme") || "light";
    setThemeState(current);
    setMounted(true);
  }, []);

  const setTheme = (next: string) => {
    setThemeState(next);
    document.documentElement.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
  };

  if (!mounted) return <div style={{ width: "24px", height: "24px" }} />;

  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="theme-toggle-btn"
      aria-label="Toggle theme"
      style={{
        background: "none",
        border: "none",
        color: "#fff",
        cursor: "pointer",
        padding: "0.25rem",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {theme === "dark" ? (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="5" />
          <line x1="12" y1="1" x2="12" y2="3" />
          <line x1="12" y1="21" x2="12" y2="23" />
          <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
          <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
          <line x1="1" y1="12" x2="3" y2="12" />
          <line x1="21" y1="12" x2="23" y2="12" />
          <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
          <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
        </svg>
      ) : (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        </svg>
      )}
    </button>
  );
}

function Nav() {
  const { t, locale } = useLang();
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <nav className={`site-nav ${scrolled ? "scrolled" : ""}`}>
      <div style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
        <span style={{ fontFamily: "var(--font-display)", fontSize: "1.2rem", fontWeight: 700, color: "#fff" }}>
          Saqsaywaman
        </span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: "2rem" }}>
        <div className="nav-links">
          <a href="#nearby">{nearbyTitles[locale]}</a>
          <a href="#about">{t.nav.about}</a>
          <a href="#ecology">{t.nav.ecology}</a>
          <a href="#culture">{t.nav.culture}</a>
          <a href="#history">{t.nav.history || t.nav.culture}</a>
          <a href="#visiting">{t.nav.visiting}</a>
          <a href="#transportation">{t.nav.transportation}</a>
          <a href="#tips">{t.nav.tips}</a>
          <a href="#gallery">{t.gallery.title}</a>
          <a href="#reviews">{t.nav.reviews}</a>
          <a href="#faq">{t.nav.faq}</a>
          <a href="#location">{t.nav.location}</a>
        </div>
        <ThemeToggle />
        <LanguageSwitcher />
      </div>
    </nav>
  );
}

function Hero() {
  const { t } = useLang();
  return (
    <section className="hero">
      <div className="hero-bg" />
      <div className="hero-texture" />
      <div className="hero-overlay" />
      <div className="hero-content">
        <p className="hero-tagline">{t.hero.tagline}</p>
        <h1 className="hero-title">{t.hero.title}</h1>
        <p className="hero-subtitle">{t.hero.subtitle}</p>
        <a href="#about" className="hero-cta">
          {t.hero.cta}
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M7 17L17 7M17 7H7M17 7V17" />
          </svg>
        </a>
      </div>
      <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none", color: "inherit" }}>
        <div className="hero-meta">
          <div className="hero-rating">4.7</div>
          <div className="hero-stars">★ ★ ★ ★ ☆</div>
          <div className="hero-reviews">20,525 {t.rating.reviews} · {t.rating.source}</div>
        </div>
      </a>
    </section>
  );
}

function QuickFacts() {
  const { t, locale } = useLang();
  const facts: { label: string; value: string }[] = [
    { label: "Location", value: "Cusco, Peru" },
    { label: t.about.bestTime.title, value: "07:00–17:30" },
    { label: "Ticket", value: "Cusco Tourist Ticket" },
    { label: "Partial Circuit I", value: "S/70 · 1 day" },
    { label: "Full BTC", value: "S/130 · 10 days" },
    { label: "Altitude", value: "≈ 3,700 m" },
  ];
  const links: { href: string; label: string }[] = [
    { href: `/${locale}/tickets/`, label: t.nav.visiting },
    { href: `/${locale}/opening-hours/`, label: t.about.bestTime.title },
    { href: `/${locale}/how-to-get-there/`, label: t.nav.transportation },
    { href: `/${locale}/history/`, label: t.nav.history || "History" },
    { href: `/${locale}/stones/`, label: t.nav.ecology },
  ];
  return (
    <section className="section" style={{ background: "linear-gradient(180deg, #f4f1eb 0%, #fefefe 100%)" }}>
      <div className="section">
        <ScrollReveal>
          <p className="section-label">Plan</p>
          <h2 className="section-title">Plan Your Visit</h2>
          <div className="section-divider" />
        </ScrollReveal>
        <ScrollReveal>
          <div style={{ display: "grid", gap: "1rem", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", marginTop: "1.5rem" }}>
            {facts.map((f, i) => (
              <div key={i} style={{ padding: "1.25rem", background: "#fff", borderRadius: "8px", border: "1px solid rgba(0,0,0,0.06)", boxShadow: "0 4px 18px rgba(0,0,0,0.03)" }}>
                <div style={{ fontSize: "0.8rem", letterSpacing: "0.04em", textTransform: "uppercase", color: "var(--color-earth-soft)", marginBottom: "0.4rem" }}>{f.label}</div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: "1.2rem", fontWeight: 600, color: "var(--color-deep)" }}>{f.value}</div>
              </div>
            ))}
          </div>
        </ScrollReveal>
        <ScrollReveal>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginTop: "1.75rem" }}>
            {links.map((l, i) => (
              <a key={i} href={l.href} className="google-maps-btn" style={{ textDecoration: "none" }}>
                {l.label}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M7 17L17 7M17 7H7M17 7V17" />
                </svg>
              </a>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

function NameVariants() {
  const { t } = useLang();
  if (!t.nameVariants) return null;
  return (
    <section className="section" style={{ background: "linear-gradient(180deg, #fefefe 0%, #f4f1eb 100%)" }}>
      <ScrollReveal>
        <p className="section-label">Name</p>
        <h2 className="section-title">{t.nameVariants.title}</h2>
        <div className="section-divider" />
      </ScrollReveal>
      <ScrollReveal>
        <div style={{ marginTop: "2rem", padding: "2rem", background: "#fff", borderRadius: "8px", border: "1px solid rgba(0,0,0,0.05)", boxShadow: "0 4px 20px rgba(0,0,0,0.03)" }}>
          <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.3rem", fontWeight: 600, color: "var(--color-deep)", marginBottom: "1rem" }}>
            {t.nameVariants.subtitle}
          </h3>
          <div style={{ fontSize: "1rem", lineHeight: "1.8", color: "var(--color-earth)", whiteSpace: "pre-line" }}>
            {t.nameVariants.content}
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}

function Chinkana() {
  const { t } = useLang();
  if (!t.chinkana) return null;
  return (
    <section id="chinkana" className="section" style={{ background: "linear-gradient(180deg, #fefefe 0%, #f4f1eb 100%)" }}>
      <ScrollReveal>
        <div style={{ marginTop: "1rem", padding: "2rem", background: "#fff", borderRadius: "8px", border: "1px solid rgba(0,0,0,0.05)", boxShadow: "0 4px 20px rgba(0,0,0,0.03)" }}>
          <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.3rem", fontWeight: 600, color: "var(--color-deep)", marginBottom: "1rem" }}>
            {t.chinkana.subtitle}
          </h3>
          <div style={{ fontSize: "1rem", lineHeight: "1.8", color: "var(--color-earth)", whiteSpace: "pre-line" }}>
            {t.chinkana.content}
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}

function SaqsaywamanHistory() {
  const { t } = useLang();
  if (!t.saqsaywaman) return null;
  return (
    <section id="history" className="section" style={{ background: "linear-gradient(180deg, #f4f1eb 0%, #fefefe 100%)" }}>
      <ScrollReveal>
        <p className="section-label">04</p>
        <h2 className="section-title">{t.nav.history || t.saqsaywaman.title}</h2>
        <div className="section-divider" />
      </ScrollReveal>
      <ScrollReveal>
        <div style={{ marginTop: "2rem", padding: "2rem", background: "#fff", borderRadius: "8px", border: "1px solid rgba(0,0,0,0.05)", boxShadow: "0 4px 20px rgba(0,0,0,0.03)" }}>
          <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.3rem", fontWeight: 600, color: "var(--color-deep)", marginBottom: "1rem" }}>
            {t.saqsaywaman.subtitle}
          </h3>
          <div style={{ fontSize: "1rem", lineHeight: "1.8", color: "var(--color-earth)", whiteSpace: "pre-line" }} dangerouslySetInnerHTML={{ __html: t.saqsaywaman.content.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
        </div>
      </ScrollReveal>
    </section>
  );
}

function About() {
  const { t } = useLang();

  return (
    <section id="about" className="section">
      <ScrollReveal>
        <p className="section-label">01</p>
        <h2 className="section-title">{t.about.title}</h2>
        <div className="section-divider" />
      </ScrollReveal>
      <ScrollReveal>
        <div style={{ marginBottom: "3rem", padding: "1.5rem", background: "#f8f9fa", borderRadius: "8px", border: "1px solid rgba(0,0,0,0.05)" }}>
          <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.2rem", fontWeight: 600, color: "var(--color-deep)", marginBottom: "1rem" }}>
            {t.about.highlights.title}
          </h3>
          <div className="highlights-grid">
            {t.about.highlights.items.map((item: string, i: number) => (
              <div className="highlight-item" key={i}>
                <div className="highlight-icon" />
                <span className="highlight-text">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </ScrollReveal>
      <ScrollReveal>
        <p className="about-text" style={{ whiteSpace: "pre-line" }}>{t.about.p1}</p>
        <p className="about-text" style={{ whiteSpace: "pre-line" }}>{t.about.p2}</p>
      </ScrollReveal>
      <ScrollReveal>
        <div style={{ marginTop: "3rem", padding: "2rem", background: "var(--color-deep)", borderRadius: "8px", color: "rgba(255,255,255,0.9)" }}>
          <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.3rem", fontWeight: 600, color: "var(--color-gold)", marginBottom: "1rem" }}>
            {t.about.bestTime.title}
          </h3>
          <p style={{ fontSize: "1rem", lineHeight: "1.8", color: "rgba(255,255,255,0.85)", whiteSpace: "pre-line", marginBottom: "1rem" }}>{t.about.bestTime.content}</p>
          <p style={{ fontSize: "0.95rem", lineHeight: "1.6", color: "var(--color-gold)", fontWeight: 600 }}>{t.about.bestTime.tip}</p>
        </div>
      </ScrollReveal>
    </section>
  );
}



function Ecology() {
  const { t } = useLang();
  if (!t.ecology) return null;
  return (
    <section id="ecology" className="section" style={{ background: "linear-gradient(180deg, #fefefe 0%, #f4f1eb 100%)" }}>
      <ScrollReveal>
        <p className="section-label">02</p>
        <h2 className="section-title">{t.nav.ecology}</h2>
        <div className="section-divider" />
      </ScrollReveal>
      <ScrollReveal>
        <div style={{ marginTop: "2rem", padding: "2rem", background: "#fff", borderRadius: "8px", border: "1px solid rgba(0,0,0,0.05)", boxShadow: "0 4px 20px rgba(0,0,0,0.03)" }}>
          <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.3rem", fontWeight: 600, color: "var(--color-deep)", marginBottom: "1rem" }}>
            {t.ecology.subtitle}
          </h3>
          <div style={{ fontSize: "1rem", lineHeight: "1.8", color: "var(--color-earth)", whiteSpace: "pre-line" }} dangerouslySetInnerHTML={{ __html: t.ecology.content.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
        </div>
      </ScrollReveal>
    </section>
  );
}

function Culture() {
  const { t } = useLang();
  if (!t.culture) return null;
  return (
    <section id="culture" className="section">
      <ScrollReveal>
        <p className="section-label">03</p>
        <h2 className="section-title">{t.nav.culture}</h2>
        <div className="section-divider" />
      </ScrollReveal>
      <ScrollReveal>
        <div style={{ marginTop: "2rem", padding: "2rem", background: "var(--color-deep)", borderRadius: "8px", color: "rgba(255,255,255,0.9)", boxShadow: "0 4px 20px rgba(0,0,0,0.1)" }}>
          <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.3rem", fontWeight: 600, color: "var(--color-gold)", marginBottom: "1rem" }}>
            {t.culture.subtitle}
          </h3>
          <div style={{ fontSize: "1rem", lineHeight: "1.8", color: "rgba(255,255,255,0.85)", whiteSpace: "pre-line" }} dangerouslySetInnerHTML={{ __html: t.culture.content.replace(/\*\*(.*?)\*\*/g, '<strong style="color:var(--color-gold)">$1</strong>') }} />
        </div>
      </ScrollReveal>
    </section>
  );
}

function Visiting() {
  const { t, locale } = useLang();
  const tourUrl = import.meta.env.PUBLIC_VIATOR_CAMPAIGN_URL;
  const cards = [
    { title: t.visiting.hours.title, content: t.visiting.hours.content, note: t.visiting.hours.note },
    { title: t.visiting.price.title, content: t.visiting.price.content, note: t.visiting.price.note },
    { title: t.visiting.duration.title, content: t.visiting.duration.content, note: t.visiting.duration.note },
  ];

  return (
    <section id="visiting" style={{ background: "linear-gradient(180deg, var(--color-cream) 0%, #eee8dd 100%)" }}>
      <div className="section">
        <ScrollReveal>
          <p className="section-label">05</p>
          <h2 className="section-title">{t.visiting.title}</h2>
          <div className="section-divider" />
        </ScrollReveal>
        <ScrollReveal>
          <div className="info-grid">
            {cards.map((c, i) => (
              <div className="info-card" key={i}>
                <div className="info-card-title">{c.title}</div>
                <div className="info-card-content">{c.content}</div>
                <div className="info-card-note">{c.note}</div>
              </div>
            ))}
          </div>
        </ScrollReveal>
        
        {/* Ticket notice card */}
        <ScrollReveal>
          <div style={{ 
            marginTop: "2rem", 
            padding: "2rem", 
            background: "linear-gradient(135deg, #fff3cd 0%, #ffeaa7 100%)", 
            borderRadius: "12px", 
            border: "2px solid #fdcb6", 
            boxShadow: "0 4px 20px rgba(253, 203, 102, 0.3)" 
          }}>
            <h3 style={{ 
              fontFamily: "var(--font-display)", 
              fontSize: "1.4rem", 
              fontWeight: 700, 
              color: "#856404", 
              marginBottom: "1rem",
              display: "flex",
              alignItems: "center",
              gap: "0.5rem"
            }}>
              <span style={{ fontSize: "1.6rem" }}>🎫</span>
              {t.visiting.ticketTipTitle}
            </h3>
            <div style={{ 
              fontSize: "1rem", 
              lineHeight: "1.8", 
              color: "#856404", 
              whiteSpace: "pre-line",
              background: "rgba(255,255,255,0.7)",
              padding: "1.5rem",
              borderRadius: "8px",
              border: "1px solid rgba(133, 100, 4, 0.2)"
            }} dangerouslySetInnerHTML={{ __html: (t.visiting.price as any).ticketTip?.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') || '' }} />
            <div style={{ 
              marginTop: "1rem", 
              padding: "1rem", 
              background: "rgba(255,255,255,0.5)", 
              borderRadius: "6px",
              fontSize: "0.9rem",
              color: "#856404",
              fontStyle: "italic"
            }}>
              💡 {t.visiting.ticketTipSource}
            </div>
          </div>
        </ScrollReveal>

        {locale === "en" && tourUrl && (
          <aside className="tour-option" aria-labelledby="tour-option-title">
            <h3 id="tour-option-title">Optional guided Cusco city tour</h3>
            <p>Visit Sacsayhuaman for about an hour along with Qorikancha, Q’enqo, Puka Pukara and Tambomachay. Transport and a bilingual guide are included; admission fees are separate. Check current details and language availability on Viator.</p>
            <a className="tour-option-link" href={tourUrl} rel="sponsored noopener noreferrer" target="_blank">View this guided tour on Viator</a>
            <p className="tour-option-disclosure">Affiliate link: we may earn a commission if you book.</p>
          </aside>
        )}

        <ScrollReveal>
          <div className="bring-section">
            <div className="bring-title">{t.visiting.tips.title}</div>
            <ul className="bring-list">
              {t.visiting.tips.items.map((item: string, i: number) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        </ScrollReveal>
        <ScrollReveal>
          <div style={{ marginTop: "3rem", padding: "2rem", background: "var(--color-deep)", borderRadius: "8px", color: "rgba(255,255,255,0.9)" }}>
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.3rem", fontWeight: 600, color: "var(--color-gold)", marginBottom: "1rem" }}>{t.visiting.route.title}</h3>
            <p style={{ fontSize: "1rem", lineHeight: "1.8", color: "rgba(255,255,255,0.85)", whiteSpace: "pre-line" }}>{t.visiting.route.content}</p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

function Transportation() {
  const { t } = useLang();

  return (
    <section id="transportation" className="section">
      <ScrollReveal>
        <p className="section-label">06</p>
        <h2 className="section-title">{t.transportation.title}</h2>
        <div className="section-divider" />
      </ScrollReveal>
      <ScrollReveal>
        <div style={{ display: "grid", gap: "2rem", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))" }}>
          
          <div className="transport-card">
            <div className="transport-icon">✈️</div>
            <h3 className="transport-title">{t.transportation.airport.title}</h3>
            <p className="transport-content" style={{ marginBottom: "1rem" }}>{t.transportation.airport.content}</p>
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {t.transportation.airport.options.map((opt: { name: string; price: string; time: string; steps: string[] }, i: number) => (
                <div key={i} style={{ padding: "1.25rem", background: "rgba(0,0,0,0.03)", borderRadius: "6px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.5rem" }}>
                    <strong style={{ color: "var(--color-deep)", fontSize: "1.05rem" }}>{opt.name}</strong>
                  </div>
                  <div style={{ fontSize: "0.9rem", color: "var(--color-earth-soft)", display: "flex", gap: "1rem", marginBottom: "1rem" }}>
                    <span style={{ color: "var(--color-gold)", fontWeight: 600 }}>{opt.price}</span>
                    <span>⏱️ {opt.time}</span>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                    {opt.steps.map((step: string, j: number) => (
                      <div key={j} style={{ fontSize: "0.9rem", color: "var(--color-earth-soft)", lineHeight: "1.5" }}>
                        {step}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
            <div className="transport-card">
              <div className="transport-icon">🚗</div>
              <h3 className="transport-title">{t.transportation.city.title}</h3>
              <p className="transport-content" style={{ marginBottom: "1rem" }}>{t.transportation.city.content}</p>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", background: "rgba(0,0,0,0.02)", padding: "1.25rem", borderRadius: "6px" }}>
                {t.transportation.city.steps.map((step: string, i: number) => (
                  <div key={i} style={{ fontSize: "0.9rem", color: "var(--color-earth-soft)", lineHeight: "1.5" }}>
                    {step}
                  </div>
                ))}
              </div>
            </div>
            
            <div className="transport-card">
              <div className="transport-icon">🚌</div>
              <h3 className="transport-title">{t.transportation.selfDrive.title}</h3>
              <p className="transport-content" style={{ marginBottom: "1rem" }}>{t.transportation.selfDrive.content}</p>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", background: "rgba(0,0,0,0.02)", padding: "1.25rem", borderRadius: "6px" }}>
                {t.transportation.selfDrive.steps.map((step: string, i: number) => (
                  <div key={i} style={{ fontSize: "0.9rem", color: "var(--color-earth-soft)", lineHeight: "1.5" }}>
                    {step}
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </ScrollReveal>
    </section>
  );
}

function Tips() {
  const { t } = useLang();
  return (
    <section id="tips" style={{ background: "linear-gradient(180deg, var(--color-cream) 0%, #e8e2d6 100%)" }}>
      <div className="section">
        <ScrollReveal>
          <p className="section-label">07</p>
          <h2 className="section-title">{t.tips.title}</h2>
          <div className="section-divider" />
        </ScrollReveal>
        
        {/* Altitude sickness warning card */}
        <ScrollReveal>
          <div style={{ 
            marginBottom: "2rem",
            padding: "2rem", 
            background: "linear-gradient(135deg, #ff6b6b 0%, #ee5a52 100%)", 
            borderRadius: "12px", 
            color: "#fff",
            boxShadow: "0 8px 30px rgba(255, 107, 107, 0.3)",
            border: "2px solid #ff5252"
          }}>
            <h3 style={{ 
              fontFamily: "var(--font-display)", 
              fontSize: "1.5rem", 
              fontWeight: 700, 
              marginBottom: "1rem",
              display: "flex",
              alignItems: "center",
              gap: "0.5rem"
            }}>
              <span style={{ fontSize: "2rem" }}>⚠️</span>
              {t.tips.altitudeWarning}
            </h3>
            <div style={{ 
              fontSize: "1.1rem", 
              lineHeight: "1.8", 
              whiteSpace: "pre-line",
              background: "rgba(255,255,255,0.15)",
              padding: "1.5rem",
              borderRadius: "8px",
              backdropFilter: "blur(10px)"
            }}>
              {t.tips.altitudeWarningBody.split("\n").map((line: string, i: number) => (
                <div key={i}>{line}</div>
              ))}
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <ul className="tips-list">
            {t.tips.items.map((tip: string, i: number) => (
              <li className="tip-item" key={i}>
                <span className="tip-number">{String(i + 1).padStart(2, "0")}</span>
                <span className="tip-text">{tip}</span>
              </li>
            ))}
          </ul>
        </ScrollReveal>
      </div>
    </section>
  );
}

function Gallery() {
  const { t, locale } = useLang();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const galleryImages = galleryImagesData.map((src: string) => ({
    src,
    caption: {} as Record<string, string>,
    story: {} as Record<string, string>,
  }));

  useEffect(() => {
    if (lightboxIndex !== null && galleryImages.length > 0) {
      const handleKey = (e: KeyboardEvent) => {
        if (e.key === "Escape") setLightboxIndex(null);
        if (e.key === "ArrowRight") setLightboxIndex((i) => (i !== null ? (i + 1) % galleryImages.length : null));
        if (e.key === "ArrowLeft") setLightboxIndex((i) => (i !== null ? (i - 1 + galleryImages.length) % galleryImages.length : null));
      };
      window.addEventListener("keydown", handleKey);
      return () => window.removeEventListener("keydown", handleKey);
    }
  }, [lightboxIndex, galleryImages.length]);

  const currentImage = lightboxIndex !== null ? galleryImages[lightboxIndex] : null;
  const currentCaption = currentImage?.caption?.[locale] || "";
  const currentStory = currentImage?.story?.[locale] || "";

  return (
    <section id="gallery" className="section">
      <ScrollReveal>
        <p className="section-label">08</p>
        <h2 className="section-title">{t.gallery.title}</h2>
        <div className="section-divider" />
      </ScrollReveal>
      <ScrollReveal>
        <div className="gallery-grid">
          {galleryImages.map((item, i) => (
            <div className="gallery-item" key={i} onClick={() => setLightboxIndex(i)}>
              <img src={item.src} alt={item.caption?.[locale] || `Gallery image ${i + 1}`} loading="lazy" />
              {item.caption && (
                <div className="gallery-caption-overlay">
                  <p className="gallery-caption-text">{item.caption[locale] || item.caption.en || ""}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </ScrollReveal>
      <ScrollReveal>
        <div style={{ textAlign: "center", marginTop: "2rem" }}>
          <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="google-maps-btn">
            {t.gallery.viewMore}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M7 17L17 7M17 7H7M17 7V17" />
            </svg>
          </a>
        </div>
      </ScrollReveal>
      {lightboxIndex !== null && galleryImages.length > 0 && (
        <div className="lightbox" onClick={() => setLightboxIndex(null)}>
          <button className="lightbox-close" onClick={() => setLightboxIndex(null)}>×</button>
          <button className="lightbox-prev" onClick={(e) => { e.stopPropagation(); setLightboxIndex((lightboxIndex - 1 + galleryImages.length) % galleryImages.length); }}>‹</button>
          <img src={galleryImages[lightboxIndex].src} alt={currentCaption || `Gallery image ${lightboxIndex + 1}`} className="lightbox-img" />
          <button className="lightbox-next" onClick={(e) => { e.stopPropagation(); setLightboxIndex((lightboxIndex + 1) % galleryImages.length); }}>›</button>
          {(currentCaption || currentStory) && (
            <div className="lightbox-info">
              {currentCaption && <p className="lightbox-caption">{currentCaption}</p>}
              {currentStory && (
                <div className="lightbox-story">
                  {currentStory.split('\n').map((paragraph: string, idx: number) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </section>
  );
}

function Reviews() {
  const { t } = useLang();

  return (
    <section id="reviews" className="section">
      <ScrollReveal>
        <p className="section-label">09</p>
        <h2 className="section-title">{t.reviews.title}</h2>
        <p className="section-subtitle">{t.reviews.subtitle}</p>
        <div className="section-divider" />
      </ScrollReveal>
      <ScrollReveal>
        <div className="reviews-grid">
          {GOOGLE_REVIEWS.map((review, i) => (
            <div className="review-card" key={i}>
              <div className="review-header">
                <div className="review-avatar">{review.avatar}</div>
                <div className="review-info">
                  <div className="review-name">{review.name}</div>
                  <div className="review-date">{review.date}</div>
                </div>
                <div className="review-rating">
                  {"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)}
                </div>
              </div>
              <p className="review-text">{review.text}</p>
              <div className="review-source">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" fill="#4285F4"/>
                </svg>
                Google
              </div>
            </div>
          ))}
        </div>
      </ScrollReveal>
      <ScrollReveal>
        <div style={{ textAlign: "center", marginTop: "2rem" }}>
          <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="google-maps-btn">
            {t.reviews.viewMore}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M7 17L17 7M17 7H7M17 7V17" />
            </svg>
          </a>
        </div>
      </ScrollReveal>
    </section>
  );
}

function FAQ() {
  const { t } = useLang();
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const faqItems = t.faq.items;

  return (
    <section id="faq" className="section">
      <div className="section">
        <ScrollReveal>
        <p className="section-label">10</p>
        <h2 className="section-title">{t.faq.title}</h2>
          <p className="section-subtitle">{t.faq.subtitle}</p>
          <div className="section-divider" />
        </ScrollReveal>
        <ScrollReveal>
          <div className="faq-list">
            {faqItems.map((item: { question: string; answer: string }, i: number) => (
              <div className={`faq-item ${expandedIndex === i ? "expanded" : ""}`} key={i}>
                <button
                  className="faq-question"
                  onClick={() => setExpandedIndex(expandedIndex === i ? null : i)}
                >
                  <span style={{ color: "var(--color-deep)", fontWeight: 600 }}>{item.question}</span>
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className={`faq-icon ${expandedIndex === i ? "rotated" : ""}`}
                  >
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </button>
                {expandedIndex === i && (
                  <div className="faq-answer">
                    {item.answer.split("\n\n").map((paragraph: string, j: number) => (
                      <p key={j}>{paragraph}</p>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

function Location() {
  const { t } = useLang();
  return (
    <section id="location" className="section">
      <ScrollReveal>
        <p className="section-label">11</p>
        <h2 className="section-title">{t.location.title}</h2>
        <div className="section-divider" />
      </ScrollReveal>
      <ScrollReveal>
        <div className="location-section">
          <div className="location-map-container">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2422.290627925334!2d-71.9674137!3d-13.5160923!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x916dd7e6e6e6e6e6%3A0x6e6e6e6e6e6e6e6e!2sSaqsaywaman!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
              width="800"
              height="600"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Saqsaywaman Location Map"
            />
          </div>
          <div className="location-info">
            <p className="location-address">{t.location.address}</p>
            <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="maps-link">
              {t.location.openMaps}
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M7 17L17 7M17 7H7M17 7V17" />
              </svg>
            </a>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}

function Footer() {
  const { t, locale } = useLang();
  return (
    <footer className="site-footer">
      <div className="footer-links">
        <p className="footer-links-title">{t.footer.linksTitle}</p>
        <div className="footer-links-grid">
          {t.footer.links.map((link: { name: string; url: string }, i: number) => (
            <a key={i} href={link.url} target="_blank" rel="noopener noreferrer" className="footer-link-item">
              {link.name}
            </a>
          ))}
        </div>
      </div>
      <div className="footer-legal" style={{ maxWidth: "1100px", margin: "0 auto", padding: "1rem 2rem 0", textAlign: "center" }}>
        <a href={`/${locale}/privacy/`} style={{ color: "rgba(255,255,255,0.5)", textDecoration: "none", fontSize: "0.8rem", marginRight: "1.5rem" }}>
          Privacy Policy
        </a>
        <a href={`/${locale}/terms/`} style={{ color: "rgba(255,255,255,0.5)", textDecoration: "none", fontSize: "0.8rem", marginRight: "1.5rem" }}>
          Terms of Service
        </a>
        <a href={`/${locale}/cookies/`} style={{ color: "rgba(255,255,255,0.5)", textDecoration: "none", fontSize: "0.8rem" }}>
          Cookie Settings
        </a>
      </div>
      <p className="footer-text" style={{ marginTop: "2rem", fontSize: "0.9rem", fontWeight: 600, color: "var(--color-gold)" }}>
        {t.footer.callToAction}
      </p>
      <p className="footer-text" style={{ marginTop: "1rem", whiteSpace: "pre-line" }}>{t.footer.text}</p>
    </footer>
  );
}

export default function MainPage({ locale }: { locale: Locale }) {
  return (
    <LangProvider initialLocale={locale}>
      <Nav />
      <Hero />
      <QuickFacts />
      <About />
      <NameVariants />
      <Ecology />
      <Culture />
      <Chinkana />
      <SaqsaywamanHistory />
      <Visiting />
      <Transportation />
      <Tips />
      <Gallery />
      <Reviews />
      <FAQ />
      <Location />
      <NearbyDirectory />
      <Footer />
    </LangProvider>
  );
}
