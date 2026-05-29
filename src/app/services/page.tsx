"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, BookOpen, Clock, Heart, Award, Sparkles, MessageCircle } from "lucide-react";

interface ServiceItem {
  name: string;
  price: string;
  duration: string;
  desc: string;
  popular?: boolean;
  badge?: string;
}

interface ServiceCategory {
  title: string;
  desc: string;
  items: ServiceItem[];
}

const serviceCategories: ServiceCategory[] = [
  {
    title: "Acrylic Extensions & Overlays",
    desc: "Sculpted length and strength using high-grade, non-lifting monomer formulations.",
    items: [
      {
        name: "Full Set Acrylic Extensions (Plain / Color Gel)",
        price: "₹2,200 - ₹2,800",
        duration: "120 mins",
        desc: "Sculpted tips with custom length, shaped to your preference, finished with premium solid gel polish.",
        popular: true,
      },
      {
        name: "Acrylic Overlays on Natural Nails",
        price: "₹1,800 - ₹2,200",
        duration: "90 mins",
        desc: "Strengthening layer applied directly to your natural nails without extending length. Ideal for nail growth.",
      },
      {
        name: "Acrylic Refills (Infill)",
        price: "₹1,400 - ₹1,800",
        duration: "90 mins",
        desc: "Recommended every 3-4 weeks to re-balance the nail, fill the regrowth gap, and refresh color.",
      },
    ],
  },
  {
    title: "Gel Extensions & Overlays",
    desc: "Lightweight, flexible, and odorless extensions cured under low-heat UV/LED lights.",
    items: [
      {
        name: "Gel-X Soft Gel Extensions",
        price: "₹2,400 - ₹3,000",
        duration: "90 mins",
        desc: "Full-coverage soft gel extensions that feel extremely lightweight and natural. Fast application, damage-free removal.",
        badge: "New Trend",
      },
      {
        name: "Hard Gel Builder Overlay",
        price: "₹1,900 - ₹2,400",
        duration: "75 mins",
        desc: "High-viscosity builder gel overlays to add durability and a shiny dome curve to weaker natural nails.",
      },
    ],
  },
  {
    title: "Signature Hand-Painted Art",
    desc: "Express yourself with custom hand-detailed artistry. Prices vary by design complexity.",
    items: [
      {
        name: "Minimalist Nail Art (Accent Nails)",
        price: "₹400 - ₹600 / pair",
        duration: "+15 mins",
        desc: "Simple lines, negative space, dots, or small stickers on 2 selected accent fingers.",
      },
      {
        name: "Tier 1: Chrome / Ombre / Glitter",
        price: "₹800 - ₹1,200 / set",
        duration: "+20 mins",
        desc: "Full hand holographic chrome dust, airbrushed velvet ombre, or heavy glitter encapsulation.",
        popular: true,
      },
      {
        name: "Tier 2: Intricate Hand-Painted Art",
        price: "₹1,500 - ₹3,000 / set",
        duration: "+45 mins",
        desc: "Custom designs including florals, marble effects, tortoiseshell patterns, abstract line art, or seasonal themes.",
        badge: "Prachi's Specialty",
      },
      {
        name: "Bridal / 3D Embellishments",
        price: "₹2,500 - ₹5,000+ / set",
        duration: "+60 mins",
        desc: "Luxury 3D clay flowers, crystals, pearls, metal charms, or complex lace patterns for special occasions.",
      },
    ],
  },
  {
    title: "Nail Care & Removals",
    desc: "Safe treatments focused on maintaining the biological health of your natural nail plates.",
    items: [
      {
        name: "Luxury Russian Dry Manicure",
        price: "₹800 - ₹1,200",
        duration: "45 mins",
        desc: "E-file cuticle detailing, skin smoothing, nail shaping, and deep nourishment with organic jojoba cuticle oils.",
      },
      {
        name: "Safe Extension Removal",
        price: "₹400 - ₹600",
        duration: "30 mins",
        desc: "E-file debulking followed by a gentle acetone wrap to remove overlays without scraping the natural nail bed.",
      },
    ],
  },
];

export default function Services() {
  return (
    <div style={{ padding: "40px 24px 80px 24px", maxWidth: "1200px", margin: "0 auto" }} className="animate-fade-in">
      {/* Header */}
      <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginBottom: "56px" }}>
        <Link
          href="/"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            color: "var(--primary-rose)",
            fontSize: "0.9rem",
            alignSelf: "flex-start",
          }}
        >
          <ArrowLeft size={16} />
          Back to Home
        </Link>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <BookOpen size={28} color="var(--primary-rose)" />
          <h1 style={{ fontSize: "2.8rem", fontWeight: 400 }}>Services & Pricing Menu</h1>
        </div>
        <p style={{ color: "var(--text-secondary)", fontSize: "1.1rem", maxWidth: "600px" }}>
          Explore our range of structured extensions, gel layers, and customized nail art. Booking slot reservations require selecting a primary service.
        </p>
      </div>

      {/* Services Grid */}
      <div style={{ display: "flex", flexDirection: "column", gap: "48px" }}>
        {serviceCategories.map((category, index) => (
          <div key={index} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            {/* Category Title */}
            <div style={{ borderBottom: "1px solid var(--border-glow)", paddingBottom: "12px" }}>
              <h2 style={{ fontSize: "1.8rem", fontWeight: 500, color: "var(--text-primary)" }}>{category.title}</h2>
              <p style={{ color: "var(--text-muted)", fontSize: "0.95rem", marginTop: "4px" }}>{category.desc}</p>
            </div>

            {/* Category Items */}
            <div
              style={{
                display: "grid",
                gap: "24px",
              }}
              className="services-grid"
            >
              {category.items.map((item, itemIdx) => (
                <div
                  key={itemIdx}
                  className="glass-panel"
                  style={{
                    padding: "24px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    gap: "16px",
                    position: "relative",
                    border: item.popular ? "1px solid rgba(220, 168, 166, 0.4)" : "1px solid var(--border-glow)",
                    boxShadow: item.popular ? "var(--shadow-luxury), 0 0 15px rgba(220, 168, 166, 0.1)" : "var(--shadow-luxury)",
                  }}
                >
                  {/* Badges */}
                  {(item.popular || item.badge) && (
                    <div style={{ position: "absolute", top: "16px", right: "20px", display: "flex", gap: "6px" }}>
                      {item.popular && (
                        <span
                          style={{
                            fontSize: "0.7rem",
                            fontWeight: 600,
                            padding: "3px 8px",
                            backgroundColor: "rgba(220, 168, 166, 0.15)",
                            color: "var(--primary-rose)",
                            borderRadius: "10px",
                            border: "1px solid rgba(220, 168, 166, 0.25)",
                            textTransform: "uppercase",
                          }}
                        >
                          Popular
                        </span>
                      )}
                      {item.badge && (
                        <span
                          style={{
                            fontSize: "0.7rem",
                            fontWeight: 600,
                            padding: "3px 8px",
                            backgroundColor: "rgba(235, 208, 156, 0.15)",
                            color: "var(--accent-gold)",
                            borderRadius: "10px",
                            border: "1px solid rgba(235, 208, 156, 0.25)",
                            textTransform: "uppercase",
                          }}
                        >
                          {item.badge}
                        </span>
                      )}
                    </div>
                  )}

                  {/* Top info */}
                  <div style={{ display: "flex", flexDirection: "column", gap: "8px", paddingRight: item.popular || item.badge ? "80px" : "0px" }}>
                    <h3 style={{ fontSize: "1.25rem", fontWeight: 500, color: "var(--text-primary)" }}>{item.name}</h3>
                    <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", lineHeight: 1.5 }}>
                      {item.desc}
                    </p>
                  </div>

                  {/* Price & Duration */}
                  <div style={{ display: "flex", flexDirection: "column", gap: "12px", borderTop: "1px solid rgba(220, 168, 166, 0.05)", paddingTop: "16px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontSize: "1.3rem", fontWeight: 600, color: "var(--accent-gold)" }}>{item.price}</span>
                      <span style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "0.85rem", color: "var(--text-muted)" }}>
                        <Clock size={14} color="var(--primary-rose)" />
                        {item.duration}
                      </span>
                    </div>
                    
                    <div style={{ display: "flex", gap: "10px", marginTop: "4px" }}>
                      <Link
                        href={`/contact?service=${encodeURIComponent(item.name)}`}
                        className="btn-primary"
                        style={{ padding: "8px 16px", fontSize: "0.82rem", flex: 1, justifyContent: "center" }}
                      >
                        Book Slot
                      </Link>
                      <a
                        href={`https://wa.me/919999999999?text=${encodeURIComponent(`Hi Prachi! I'm interested in booking the "${item.name}" service. Do you have slots open next week?`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary"
                        style={{ padding: "8px 12px", fontSize: "0.82rem" }}
                        title="WhatsApp Inquiry"
                      >
                        <MessageCircle size={16} color="var(--primary-rose)" />
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Note about art pricing */}
      <div
        className="glass-panel"
        style={{
          marginTop: "60px",
          padding: "32px",
          display: "flex",
          flexDirection: "column",
          gap: "12px",
          borderLeft: "4px solid var(--primary-rose)",
        }}
      >
        <h4 style={{ fontSize: "1.2rem", fontWeight: 600, display: "flex", alignItems: "center", gap: "8px" }}>
          <Sparkles size={18} color="var(--primary-rose)" />
          A Note on Custom Art Pricing
        </h4>
        <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem", lineHeight: 1.6 }}>
          Nail art pricing depends directly on detail level, the number of hand-painted fingers, and material consumption (crystals, foils, 3D gels). For exact quotes, we recommend sending your inspiration pictures to Prachi on WhatsApp prior to your session!
        </p>
      </div>
    </div>
  );
}
