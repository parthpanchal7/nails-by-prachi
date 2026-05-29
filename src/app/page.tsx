import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Sparkles, Shield, Heart, Award, ArrowRight, Star, HeartHandshake } from "lucide-react";
import NailCustomizer from "@/components/NailCustomizer";

const benefits = [
  {
    icon: <Sparkles size={24} color="var(--primary-rose)" />,
    title: "Bespoke Artistry",
    desc: "Every set is a custom hand-painted creation tailored to match your specific aesthetic and personality.",
  },
  {
    icon: <Shield size={24} color="var(--primary-rose)" />,
    title: "Hygiene Protocol",
    desc: "Medical-grade sterilization, single-use buffers, and the highest standards of safety for your peace of mind.",
  },
  {
    icon: <Award size={24} color="var(--primary-rose)" />,
    title: "Premium Products",
    desc: "We use only professional-grade, non-toxic, and long-lasting gel and acrylic systems that protect nail health.",
  },
  {
    icon: <HeartHandshake size={24} color="var(--primary-rose)" />,
    title: "1-on-1 Focus",
    desc: "A relaxed, private studio session with undivided attention on detailing and sculpting your perfect nails.",
  },
];

const featuredWorks = [
  {
    title: "Chrome Elegance",
    shape: "Almond Shape",
    image: "/images/nail_chrome_almond.png",
    style: "Holographic Chrome",
  },
  {
    title: "Royal Emerald",
    shape: "Coffin Shape",
    image: "/images/nail_emerald_matte.png",
    style: "Velvet Matte & Gold Foil",
  },
  {
    title: "Pastel Meadow",
    shape: "Stiletto Shape",
    image: "/images/nail_floral_pastel.png",
    style: "Floral Decals",
  },
  {
    title: "Bridal Romance",
    shape: "Oval Shape",
    image: "/images/nail_bridal_lace.png",
    style: "French tip with lace & pearls",
  },
];

const testimonials = [
  {
    text: "Prachi is an absolute magician! I got custom gel overlays for my wedding, and they lasted over 4 weeks without a single chip. The level of detailing is unmatched.",
    name: "Riya Sharma",
    role: "Regular Client",
  },
  {
    text: "The studio environment is so clean and luxury. Prachi helped me choose the right shape for my fingers and did a gorgeous matte emerald art set. Love it!",
    name: "Meera Sen",
    role: "Nail Art Enthusiast",
  },
  {
    text: "Her interactive customizer on this website is cool, but getting it on my hands was even better. Best salon experience I've had in Ahmedabad. Period.",
    name: "Aanya Verma",
    role: "Corporate Executive",
  },
];

export default function Home() {
  return (
    <div style={{ position: "relative" }} className="animate-fade-in">
      {/* 1. Hero Section */}
      <section
        style={{
          padding: "100px 24px 80px 24px",
          display: "flex",
          alignItems: "center",
          minHeight: "calc(100vh - 80px)",
          position: "relative",
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "0 auto", width: "100%" }}>
          <div
            style={{
              display: "grid",
              gap: "48px",
              alignItems: "center",
            }}
            className="hero-grid"
          >
            {/* Hero Text Content */}
            <div className="hero-text" style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
              <div
                className="hero-badge"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "6px 16px",
                  borderRadius: "20px",
                  border: "1px solid var(--border-glow)",
                  backgroundColor: "rgba(255, 255, 255, 0.02)",
                }}
              >
                <Sparkles size={16} color="var(--primary-rose)" />
                <span style={{ fontSize: "0.85rem", fontWeight: 500, letterSpacing: "0.05em", color: "var(--primary-rose)" }}>
                  LUXURY NAIL ARTISTRY
                </span>
              </div>
              <h1
                style={{
                  fontSize: "clamp(2.5rem, 5vw, 4rem)",
                  fontWeight: 400,
                  lineHeight: 1.1,
                }}
              >
                Crafting <span className="gradient-text" style={{ fontStyle: "italic", fontFamily: "var(--font-serif)" }}>Masterpieces</span> <br />
                on Your Fingertips.
              </h1>
              <p style={{ color: "var(--text-secondary)", fontSize: "1.1rem", maxWidth: "540px", lineHeight: 1.7 }} className="hero-description">
                Step into a high-end personal studio experience. We sculpt custom acrylics, hand-painted gel art, and health-focused manicures with absolute precision.
              </p>
              <div className="hero-ctas" style={{ display: "flex", flexWrap: "wrap", gap: "16px", marginTop: "12px" }}>
                <Link href="#customizer-section" className="btn-primary">
                  Customize Your Nails
                  <ArrowRight size={18} />
                </Link>
                <Link href="/services" className="btn-secondary">
                  View Our Menu
                </Link>
              </div>
            </div>

            {/* Hero Image Showcase */}
            <div style={{ position: "relative", justifyContent: "center", display: "flex" }}>
              <div
                style={{
                  position: "relative",
                  width: "100%",
                  maxWidth: "450px",
                  aspectRatio: "4/5",
                  borderRadius: "24px",
                  overflow: "hidden",
                  boxShadow: "var(--shadow-luxury), var(--shadow-rose)",
                }}
                className="hero-image-container glass-panel"
              >
                <Image
                  src="/images/nail_chrome_almond.png"
                  alt="Premium Chrome Nails by Prachi"
                  fill
                  style={{ objectFit: "cover" }}
                  priority
                />
                {/* Floating Glass tag */}
                <div
                  style={{
                    position: "absolute",
                    bottom: "24px",
                    left: "24px",
                    right: "24px",
                    padding: "16px",
                    backgroundColor: "rgba(11, 9, 14, 0.75)",
                    border: "1px solid rgba(255, 255, 255, 0.08)",
                    borderRadius: "16px",
                    backdropFilter: "blur(12px)",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <div>
                    <h4 style={{ fontSize: "1.1rem", fontWeight: 500 }}>Holo Pink Chrome</h4>
                    <span style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>Almond Sculpted Set</span>
                  </div>
                  <Sparkles size={20} color="var(--accent-gold)" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Philosophy & Benefits Section */}
      <section
        style={{
          padding: "80px 24px",
          borderTop: "1px solid var(--border-glow)",
          backgroundColor: "rgba(11, 9, 14, 0.4)",
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "56px", display: "flex", flexDirection: "column", alignItems: "center", gap: "12px" }}>
            <span style={{ color: "var(--primary-rose)", fontSize: "0.9rem", letterSpacing: "0.1em", textTransform: "uppercase" }}>
              The Studio Standard
            </span>
            <h2 style={{ fontSize: "clamp(2rem, 4vw, 2.8rem)", fontWeight: 400 }}>
              Why Choose Nails by Prachi?
            </h2>
            <div style={{ width: "60px", height: "1px", background: "var(--primary-rose)", marginTop: "8px" }} />
          </div>

          <div
            style={{
              display: "grid",
              gap: "28px",
            }}
            className="benefits-grid"
          >
            {benefits.map((benefit, i) => (
              <div
                key={i}
                className="glass-panel"
                style={{
                  padding: "32px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "16px",
                }}
              >
                <div
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "12px",
                    backgroundColor: "rgba(220, 168, 166, 0.05)",
                    border: "1px solid var(--border-glow)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {benefit.icon}
                </div>
                <h3 style={{ fontSize: "1.3rem", fontWeight: 500 }}>{benefit.title}</h3>
                <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem", lineHeight: 1.6 }}>
                  {benefit.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Nail Customizer / Quiz Section */}
      <section
        id="customizer-section"
        style={{
          padding: "100px 24px",
          borderTop: "1px solid var(--border-glow)",
          background: "radial-gradient(circle at 80% 20%, rgba(46, 31, 41, 0.3) 0%, transparent 50%)",
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div
            style={{
              display: "grid",
              gap: "48px",
              alignItems: "center",
              marginBottom: "40px",
            }}
            className="customizer-intro-grid"
          >
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <span style={{ color: "var(--accent-gold)", fontSize: "0.9rem", letterSpacing: "0.1em", textTransform: "uppercase" }}>
                Interactive Design Tool
              </span>
              <h2 style={{ fontSize: "clamp(2rem, 4vw, 2.8rem)", fontWeight: 400 }}>
                Visualize Your Dream Nails
              </h2>
              <p style={{ color: "var(--text-secondary)", fontSize: "1.05rem", lineHeight: 1.7, maxWidth: "560px" }}>
                Pick your preferred shape, choose a base shade, and pair it with a luxury finish. Our customizer lets you craft a set online and send it directly to Prachi for a precise booking preview.
              </p>
            </div>
          </div>

          {/* Customizer Tool */}
          <NailCustomizer />
        </div>
      </section>

      {/* 4. Featured Works Grid */}
      <section
        style={{
          padding: "80px 24px",
          borderTop: "1px solid var(--border-glow)",
          backgroundColor: "rgba(11, 9, 14, 0.4)",
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              flexWrap: "wrap",
              gap: "24px",
              marginBottom: "48px",
            }}
          >
            <div>
              <span style={{ color: "var(--primary-rose)", fontSize: "0.9rem", letterSpacing: "0.1em", textTransform: "uppercase" }}>
                Curated Gallery
              </span>
              <h2 style={{ fontSize: "clamp(2rem, 4vw, 2.8rem)", fontWeight: 400, marginTop: "8px" }}>
                Signature Nail Creations
              </h2>
            </div>
            <Link href="/gallery" className="btn-secondary" style={{ display: "inline-flex", alignItems: "center" }}>
              Explore Full Gallery
              <ArrowRight size={16} />
            </Link>
          </div>

          <div
            style={{
              display: "grid",
              gap: "24px",
            }}
            className="featured-grid"
          >
            {featuredWorks.map((work, index) => (
              <div
                key={index}
                className="glass-panel"
                style={{
                  overflow: "hidden",
                  display: "flex",
                  flexDirection: "column",
                  borderRadius: "16px",
                  padding: 0,
                }}
              >
                <div style={{ position: "relative", width: "100%", aspectRatio: "1/1" }}>
                  <Image
                    src={work.image}
                    alt={work.title}
                    fill
                    style={{ objectFit: "cover", transition: "transform 0.6s ease" }}
                    className="gallery-zoom-img"
                  />
                </div>
                <div style={{ padding: "20px" }}>
                  <span style={{ color: "var(--accent-gold)", fontSize: "0.8rem", fontWeight: 500, textTransform: "uppercase" }}>
                    {work.shape}
                  </span>
                  <h3 style={{ fontSize: "1.25rem", fontWeight: 500, marginTop: "4px" }}>{work.title}</h3>
                  <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", marginTop: "2px" }}>{work.style}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Testimonials Section */}
      <section
        style={{
          padding: "80px 24px",
          borderTop: "1px solid var(--border-glow)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "56px", display: "flex", flexDirection: "column", alignItems: "center", gap: "12px" }}>
            <span style={{ color: "var(--primary-rose)", fontSize: "0.9rem", letterSpacing: "0.1em", textTransform: "uppercase" }}>
              Client Testimonials
            </span>
            <h2 style={{ fontSize: "clamp(2rem, 4vw, 2.8rem)", fontWeight: 400 }}>
              Loved by Glamorous Fingertips
            </h2>
            <div style={{ width: "60px", height: "1px", background: "var(--primary-rose)", marginTop: "8px" }} />
          </div>

          <div
            style={{
              display: "grid",
              gap: "28px",
            }}
            className="testimonials-grid"
          >
            {testimonials.map((t, i) => (
              <div
                key={i}
                className="glass-panel"
                style={{
                  padding: "32px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: "20px",
                }}
              >
                <div style={{ display: "flex", gap: "4px", color: "var(--accent-gold)" }}>
                  {[...Array(5)].map((_, idx) => (
                    <Star key={idx} size={16} fill="var(--accent-gold)" />
                  ))}
                </div>
                <p style={{ color: "var(--text-secondary)", fontSize: "0.98rem", fontStyle: "italic", lineHeight: 1.6 }}>
                  &ldquo;{t.text}&rdquo;
                </p>
                <div>
                  <h4 style={{ fontSize: "1.1rem", fontWeight: 500, color: "var(--text-primary)" }}>{t.name}</h4>
                  <span style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>{t.role}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CTA Banner */}
      <section
        style={{
          padding: "100px 24px",
          borderTop: "1px solid var(--border-glow)",
          background: "linear-gradient(180deg, var(--bg-deep) 0%, #16121c 100%)",
          textAlign: "center",
        }}
      >
        <div style={{ maxWidth: "800px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "28px", alignItems: "center" }}>
          <Sparkles size={40} className="animate-float" color="var(--primary-rose)" />
          <h2 style={{ fontSize: "clamp(2.2rem, 5vw, 3.2rem)", fontWeight: 400, lineHeight: 1.2 }}>
            Ready to Sculpt Your Next <span className="gradient-text" style={{ fontStyle: "italic", fontFamily: "var(--font-serif)" }}>Signature Set</span>?
          </h2>
          <p style={{ color: "var(--text-secondary)", fontSize: "1.1rem", maxWidth: "600px", lineHeight: 1.7 }}>
            Slots fill up quickly. Secure your slot at Nails by Prachi and let us design nail art that sets you apart.
          </p>
          <Link href="/contact" className="btn-primary" style={{ padding: "16px 36px", fontSize: "1.05rem" }}>
            Book Your Studio Slot
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  );
}
