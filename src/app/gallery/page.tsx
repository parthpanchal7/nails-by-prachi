"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Sparkles, ArrowLeft, Filter, Camera, Heart, MessageCircle } from "lucide-react";

type FilterTag = "All" | "Chrome" | "Matte" | "Acrylic" | "Gel" | "Minimalist";

const galleryItems = [
  {
    id: 1,
    title: "Holographic Rose Chrome",
    shape: "Almond Shape",
    tags: ["Chrome", "Acrylic"] as FilterTag[],
    image: "/images/nail_chrome_almond.png",
    price: "₹2,200 - ₹2,800",
    desc: "A futuristic holographic chrome top coat over a gorgeous pink gel base, sculpted to an elegant almond apex.",
  },
  {
    id: 2,
    title: "Matte Emerald & Gold Foil",
    shape: "Coffin Shape",
    tags: ["Matte", "Gel"] as FilterTag[],
    image: "/images/nail_emerald_matte.png",
    price: "₹2,500 - ₹3,200",
    desc: "A rich royal emerald green in soft velvet matte, overlaid with hand-placed gold leaf accents for ultimate luxury.",
  },
  {
    id: 3,
    title: "Sweet Pastels & Florals",
    shape: "Stiletto Shape",
    tags: ["Gel", "Minimalist"] as FilterTag[],
    image: "/images/nail_floral_pastel.png",
    price: "₹2,400 - ₹3,000",
    desc: "Delicate hand-painted field flowers on a semi-sheer milk base, shaped to a clean stiletto profile.",
  },
  {
    id: 4,
    title: "Bridal Romance French Lace",
    shape: "Oval Shape",
    tags: ["Chrome", "Minimalist"] as FilterTag[],
    image: "/images/nail_bridal_lace.png",
    price: "₹2,800 - ₹3,800",
    desc: "Classic white tips with intricate lace details, micro pearls, and soft iridescent shimmer, perfect for brides.",
  },
  {
    id: 5,
    title: "Sleek Chrome Almond Tips",
    shape: "Almond Shape",
    tags: ["Chrome", "Minimalist"] as FilterTag[],
    image: "/images/nail_chrome_almond.png",
    price: "₹1,800 - ₹2,400",
    desc: "A simpler approach: nude gel base with thin chrome tip outlines that catch the light at every angle.",
  },
  {
    id: 6,
    title: "Noir Velvet & Onyx Gems",
    shape: "Coffin Shape",
    tags: ["Matte", "Acrylic"] as FilterTag[],
    image: "/images/nail_emerald_matte.png",
    price: "₹2,700 - ₹3,500",
    desc: "Plum-black velvet matte nails accented by high-gloss gems and sleek geometric hand-painting.",
  },
];

const tags: { id: FilterTag; name: string }[] = [
  { id: "All", name: "All Work" },
  { id: "Chrome", name: "Holo Chrome" },
  { id: "Matte", name: "Velvet Matte" },
  { id: "Acrylic", name: "Acrylic Sculpt" },
  { id: "Gel", name: "Gel Extensions" },
  { id: "Minimalist", name: "Bridal & Chic" },
];

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState<FilterTag>("All");
  const [hoveredItem, setHoveredItem] = useState<number | null>(null);

  const filteredItems = galleryItems.filter((item) => {
    if (activeFilter === "All") return true;
    return item.tags.includes(activeFilter);
  });

  return (
    <div style={{ padding: "40px 24px 80px 24px", maxWidth: "1200px", margin: "0 auto" }} className="animate-fade-in">
      {/* Header */}
      <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginBottom: "48px" }}>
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
          <Camera size={28} color="var(--primary-rose)" />
          <h1 style={{ fontSize: "2.8rem", fontWeight: 400 }}>Portfolio Gallery</h1>
        </div>
        <p style={{ color: "var(--text-secondary)", fontSize: "1.1rem", maxWidth: "600px" }}>
          Browse through our signature sets crafted at the studio. Click on any design to get details or start a booking preview.
        </p>
      </div>

      {/* Filters */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "10px",
          marginBottom: "40px",
          borderBottom: "1px solid var(--border-glow)",
          paddingBottom: "24px",
        }}
      >
        {tags.map((tag) => (
          <button
            key={tag.id}
            onClick={() => setActiveFilter(tag.id)}
            style={{
              background: activeFilter === tag.id ? "linear-gradient(135deg, var(--primary-rose) 0%, var(--primary-rose-dark) 100%)" : "rgba(255, 255, 255, 0.02)",
              border: `1px solid ${activeFilter === tag.id ? "var(--primary-rose)" : "var(--border-glow)"}`,
              color: activeFilter === tag.id ? "#000" : "var(--text-secondary)",
              padding: "10px 20px",
              borderRadius: "25px",
              fontSize: "0.9rem",
              fontWeight: activeFilter === tag.id ? 600 : 500,
              cursor: "pointer",
              transition: "var(--transition-smooth)",
            }}
            className="filter-tab"
          >
            {tag.name}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div
        style={{
          display: "grid",
          gap: "32px",
        }}
        className="gallery-grid"
      >
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="glass-panel"
            style={{
              borderRadius: "20px",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              padding: 0,
            }}
            onMouseEnter={() => setHoveredItem(item.id)}
            onMouseLeave={() => setHoveredItem(null)}
          >
            {/* Image Wrap */}
            <div style={{ position: "relative", width: "100%", aspectRatio: "1/1", overflow: "hidden" }}>
              <Image
                src={item.image}
                alt={item.title}
                fill
                style={{
                  objectFit: "cover",
                  transform: hoveredItem === item.id ? "scale(1.06)" : "scale(1)",
                  transition: "transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
                }}
              />
              {/* Overlay with tags and price */}
              <div
                style={{
                  position: "absolute",
                  top: "16px",
                  left: "16px",
                  right: "16px",
                  display: "flex",
                  justifyContent: "space-between",
                  pointerEvents: "none",
                }}
              >
                <div style={{ display: "flex", gap: "6px" }}>
                  {item.tags.map((t, idx) => (
                    <span
                      key={idx}
                      style={{
                        fontSize: "0.75rem",
                        padding: "4px 10px",
                        backgroundColor: "rgba(11, 9, 14, 0.85)",
                        border: "1px solid rgba(255, 255, 255, 0.1)",
                        borderRadius: "12px",
                        color: "var(--text-primary)",
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <span
                  style={{
                    fontSize: "0.85rem",
                    fontWeight: 600,
                    padding: "4px 10px",
                    backgroundColor: "var(--accent-gold)",
                    borderRadius: "12px",
                    color: "#000",
                  }}
                >
                  {item.price}
                </span>
              </div>
            </div>

            {/* Description */}
            <div style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "10px", flex: 1 }}>
              <div style={{ display: "flex", flexDirection: "column" }}>
                <span style={{ fontSize: "0.8rem", color: "var(--primary-rose)", fontWeight: 500, textTransform: "uppercase" }}>
                  {item.shape}
                </span>
                <h3 style={{ fontSize: "1.35rem", fontWeight: 500, marginTop: "4px" }}>{item.title}</h3>
              </div>
              <p style={{ color: "var(--text-secondary)", fontSize: "0.92rem", lineHeight: 1.5, flex: 1 }}>
                {item.desc}
              </p>
              
              <div style={{ borderTop: "1px solid rgba(220, 168, 166, 0.08)", paddingTop: "16px", marginTop: "8px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <Link
                  href={`/contact?design=${encodeURIComponent(item.title)}`}
                  className="btn-primary"
                  style={{ padding: "8px 16px", fontSize: "0.85rem" }}
                >
                  Book This Design
                </Link>
                <a
                  href={`https://wa.me/919999999999?text=${encodeURIComponent(`Hi Prachi! I saw your "${item.title}" design in your portfolio and would like to book an appointment for it!`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                    color: "var(--text-secondary)",
                    fontSize: "0.85rem",
                  }}
                  className="gallery-whatsapp-link"
                >
                  <MessageCircle size={16} color="var(--primary-rose)" />
                  Inquire
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
