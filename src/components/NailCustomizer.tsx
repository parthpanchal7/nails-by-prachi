"use client";

import React, { useState } from "react";
import { Sparkles, ArrowRight, MessageCircle, HelpCircle } from "lucide-react";

// Types
type Shape = "Almond" | "Coffin" | "Stiletto" | "Square" | "Oval";
type Finish = "Chrome" | "Matte" | "French" | "Glitter" | "Celestial";
type Color = { name: string; hex: string; value: string };

const shapes: { id: Shape; name: string; desc: string }[] = [
  { id: "Almond", name: "Almond", desc: "Slender, feminine, rounded-point tips" },
  { id: "Coffin", name: "Coffin", desc: "Tapered sides, flat square tip" },
  { id: "Stiletto", name: "Stiletto", desc: "Dramatic, long, sharp pointed tips" },
  { id: "Square", name: "Square", desc: "Classic flat top with straight edges" },
  { id: "Oval", name: "Oval", desc: "Softly rounded sides and tips" },
];

const finishes: { id: Finish; name: string; desc: string }[] = [
  { id: "Chrome", name: "Holo Chrome", desc: "Futuristic multi-chrome metallic shine" },
  { id: "Matte", name: "Velvet Matte", desc: "Chic, non-reflective velvet finish" },
  { id: "French", name: "Glossy French", desc: "Classic nude base with crisp white tips" },
  { id: "Glitter", name: "Glitter Sparkle", desc: "Dazzling multi-dimensional glitter overlay" },
  { id: "Celestial", name: "Celestial Gold", desc: "Fine gold foil moons and stars decals" },
];

const colors: Color[] = [
  { name: "Blush Nude", hex: "#f0cbd1", value: "nude" },
  { name: "Luxury Plum", hex: "#4b1328", value: "plum" },
  { name: "Emerald Forest", hex: "#0f362a", value: "emerald" },
  { name: "Sapphire Midnight", hex: "#0f2038", value: "sapphire" },
  { name: "Noir Onyx", hex: "#161618", value: "noir" },
];

export default function NailCustomizer() {
  const [selectedShape, setSelectedShape] = useState<Shape>("Almond");
  const [selectedFinish, setSelectedFinish] = useState<Finish>("Chrome");
  const [selectedColor, setSelectedColor] = useState<Color>(colors[0]);

  // Generate SVG path for nail based on shape
  const getNailPath = (shape: Shape) => {
    switch (shape) {
      case "Almond":
        return "M70,165 C70,130 74,80 100,25 C126,80 130,130 130,165 C130,182 120,192 100,192 C80,192 70,182 70,165 Z";
      case "Coffin":
        return "M70,165 C70,130 77,75 86,30 L114,30 C123,75 130,130 130,165 C130,182 120,192 100,192 C80,192 70,182 70,165 Z";
      case "Stiletto":
        return "M70,165 C70,130 80,70 100,2 C120,70 130,130 130,165 C130,182 120,192 100,192 C80,192 70,182 70,165 Z";
      case "Square":
        return "M70,165 L70,40 L130,40 L130,165 C130,182 120,192 100,192 C80,192 70,182 70,165 Z";
      case "Oval":
        return "M70,165 C70,130 73,65 100,45 C127,65 130,130 130,165 C130,182 120,192 100,192 C80,192 70,182 70,165 Z";
    }
  };

  // Generate SVG French tip path based on shape
  const getFrenchTipPath = (shape: Shape) => {
    switch (shape) {
      case "Almond":
        return "M79,80 C88,60 100,25 100,25 C100,25 112,60 121,80 C110,88 90,88 79,80 Z";
      case "Coffin":
        return "M85,38 L86,30 L114,30 L115,38 C105,43 95,43 85,38 Z";
      case "Stiletto":
        return "M87,70 C92,50 100,2 100,2 C100,2 108,50 113,70 C106,75 94,75 87,70 Z";
      case "Square":
        return "M70,55 L70,40 L130,40 L130,55 C110,60 90,60 70,55 Z";
      case "Oval":
        return "M74,75 C85,60 100,45 100,45 C100,45 115,60 126,75 C112,83 88,83 74,75 Z";
    }
  };

  const getWhatsAppMessage = () => {
    const text = `Hello Prachi! I just customized my dream nail set on your website:\n\n✨ *Nail Shape:* ${selectedShape}\n✨ *Nail Finish:* ${selectedFinish}\n🌈 *Base Color:* ${selectedColor.name}\n\nI would love to book a session to get this exact set done. When do you have slots available?`;
    return `https://wa.me/919999999999?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="glass-panel" style={{ display: "grid", gridTemplateColumns: "1fr", overflow: "hidden", padding: 0 }} id="nail-customizer-root">
      {/* Visualizer Area */}
      <div
        style={{
          background: "radial-gradient(circle at 50% 50%, #201a27 0%, #0d0b0f 100%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          borderBottom: "1px solid var(--border-glow)",
          position: "relative",
        }}
        className="customizer-visualizer"
      >
        <div style={{ position: "absolute", top: "16px", left: "16px", display: "flex", alignItems: "center", gap: "6px", color: "var(--text-muted)", fontSize: "0.85rem" }}>
          <Sparkles size={14} color="var(--primary-rose)" />
          <span>Interactive Luxury Preview</span>
        </div>

        {/* 3D-like Nail Canvas */}
        <div style={{ position: "relative" }} className="nail-canvas">
          <svg viewBox="0 0 200 300" width="100%" height="100%">
            <defs>
              {/* Skin Gradient */}
              <linearGradient id="skin-grad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#dca8a6" />
                <stop offset="40%" stopColor="#ecbebb" />
                <stop offset="70%" stopColor="#ecbebb" />
                <stop offset="100%" stopColor="#c5918f" />
              </linearGradient>

              {/* Skin Shadow */}
              <linearGradient id="skin-shadow" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="rgba(0,0,0,0)" />
                <stop offset="85%" stopColor="rgba(0,0,0,0)" />
                <stop offset="100%" stopColor="rgba(0,0,0,0.3)" />
              </linearGradient>

              {/* Holographic Chrome Gradient */}
              <linearGradient id="chrome-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor={`${selectedColor.hex}`} />
                <stop offset="25%" stopColor="#eec7fc" />
                <stop offset="50%" stopColor="#c7fcf7" />
                <stop offset="75%" stopColor="#fcf9c7" />
                <stop offset="100%" stopColor={`${selectedColor.hex}`} />
              </linearGradient>

              {/* Velvet Matte Finish Gradient */}
              <linearGradient id="matte-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(0,0,0,0.35)" />
                <stop offset="35%" stopColor="rgba(255,255,255,0.08)" />
                <stop offset="65%" stopColor="rgba(255,255,255,0.08)" />
                <stop offset="100%" stopColor="rgba(0,0,0,0.45)" />
              </linearGradient>

              {/* Glossy Overlay (High Highlights) */}
              <linearGradient id="gloss-highlight" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="rgba(255,255,255,0.15)" />
                <stop offset="20%" stopColor="rgba(255,255,255,0.6)" />
                <stop offset="25%" stopColor="rgba(255,255,255,0.1)" />
                <stop offset="85%" stopColor="rgba(255,255,255,0)" />
              </linearGradient>

              {/* Glitter Pattern */}
              <pattern id="glitter-pattern" width="8" height="8" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="0.75" fill="#ffffff" opacity="0.9" />
                <circle cx="6" cy="4" r="0.5" fill="#fcf9c7" opacity="0.8" />
                <circle cx="3" cy="6" r="1" fill="#ebd09c" opacity="0.7" />
                <circle cx="7" cy="7" r="0.4" fill="#ffcbe3" opacity="0.9" />
              </pattern>
            </defs>

            {/* Finger Skin */}
            <path
              d="M55,300 L55,160 C55,115 70,95 100,95 C130,95 145,115 145,300 Z"
              fill="url(#skin-grad)"
            />
            {/* Finger Overlaid Shadow */}
            <path
              d="M55,300 L55,160 C55,115 70,95 100,95 C130,95 145,115 145,300 Z"
              fill="url(#skin-shadow)"
            />

            {/* Natural Nail Bed Base */}
            <path
              d="M72,165 C72,135 80,122 100,122 C120,122 128,135 128,165 C128,185 118,194 100,194 C82,194 72,185 72,165 Z"
              fill="#e3a097"
              opacity="0.9"
            />
            {/* Shadow of cuticle */}
            <path
              d="M72,165 C72,182 82,194 100,194 C118,194 128,182 128,165"
              fill="none"
              stroke="#b16e65"
              strokeWidth="2.5"
              opacity="0.8"
            />

            {/* CUSTOMIZED NAILS EXTENSION OVERLAY */}
            <g>
              {/* 1. Base Color Fill */}
              <path
                d={getNailPath(selectedShape)}
                fill={selectedFinish === "Chrome" ? "url(#chrome-grad)" : selectedColor.hex}
                style={{
                  transition: "d 0.5s cubic-bezier(0.16, 1, 0.3, 1), fill 0.3s ease",
                  filter: "drop-shadow(0px 3px 6px rgba(0,0,0,0.35))",
                }}
              />

              {/* 2. Specific Finishes Overlays */}
              
              {/* French Tip Overlay */}
              {selectedFinish === "French" && (
                <path
                  d={getFrenchTipPath(selectedShape)}
                  fill="#ffffff"
                  style={{
                    transition: "d 0.5s cubic-bezier(0.16, 1, 0.3, 1)",
                    opacity: 0.95,
                  }}
                />
              )}

              {/* Glitter Overlay */}
              {selectedFinish === "Glitter" && (
                <path
                  d={getNailPath(selectedShape)}
                  fill="url(#glitter-pattern)"
                  style={{
                    transition: "d 0.5s cubic-bezier(0.16, 1, 0.3, 1)",
                    mixBlendMode: "screen",
                  }}
                />
              )}

              {/* Celestial Decals Overlay */}
              {selectedFinish === "Celestial" && (
                <g style={{ pointerEvents: "none" }}>
                  {/* Moon decal */}
                  <path
                    d="M 92,100 A 7,7 0 1,0 108,100 A 6,6 0 1,1 92,100 Z"
                    fill="url(#chrome-grad)"
                    transform="translate(0, -25) scale(0.9) rotate(-15 100 100)"
                    style={{ fill: "var(--accent-gold)" }}
                  />
                  {/* Tiny stars */}
                  <polygon points="100,50 102,54 106,55 103,58 104,62 100,60 96,62 97,58 94,55 98,54" fill="var(--accent-gold)" transform="translate(-15, 10) scale(0.6)" />
                  <polygon points="100,50 102,54 106,55 103,58 104,62 100,60 96,62 97,58 94,55 98,54" fill="var(--accent-gold)" transform="translate(15, 30) scale(0.5)" />
                  <circle cx="100" cy="115" r="1.5" fill="var(--accent-gold)" />
                  <circle cx="92" cy="130" r="1" fill="var(--accent-gold)" />
                  <circle cx="108" cy="128" r="1" fill="var(--accent-gold)" />
                </g>
              )}

              {/* 3. Velvet Matte Overlay (Inner shadow / dark vignette overlay) */}
              {selectedFinish === "Matte" ? (
                <path
                  d={getNailPath(selectedShape)}
                  fill="url(#matte-grad)"
                  style={{
                    transition: "d 0.5s cubic-bezier(0.16, 1, 0.3, 1)",
                    mixBlendMode: "multiply",
                  }}
                />
              ) : (
                /* 4. Glossy Highlight Overlay (for non-matte styles) */
                <path
                  d={getNailPath(selectedShape)}
                  fill="url(#gloss-highlight)"
                  style={{
                    transition: "d 0.5s cubic-bezier(0.16, 1, 0.3, 1)",
                    mixBlendMode: "screen",
                    pointerEvents: "none",
                  }}
                />
              )}

              {/* Cuticle line overlay to blend the nail extension nicely */}
              <path
                d="M72,165 C72,182 82,194 100,194 C118,194 128,182 128,165"
                fill="none"
                stroke="rgba(236,190,187,0.4)"
                strokeWidth="1.5"
              />
            </g>
          </svg>
        </div>
      </div>

      {/* Configuration Area */}
      <div style={{ padding: "32px 24px", display: "flex", flexDirection: "column", gap: "28px" }} className="customizer-options">
        {/* 1. Shapes */}
        <div>
          <h4 style={{ fontSize: "1rem", fontWeight: 600, color: "var(--primary-rose)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "12px" }}>
            1. Select Nail Shape
          </h4>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
            {shapes.map((shape) => (
              <button
                key={shape.id}
                onClick={() => setSelectedShape(shape.id)}
                style={{
                  background: selectedShape === shape.id ? "rgba(220, 168, 166, 0.15)" : "rgba(255, 255, 255, 0.02)",
                  border: `1px solid ${selectedShape === shape.id ? "var(--primary-rose)" : "var(--border-glow)"}`,
                  color: selectedShape === shape.id ? "var(--primary-rose)" : "var(--text-secondary)",
                  padding: "8px 16px",
                  borderRadius: "20px",
                  fontSize: "0.85rem",
                  cursor: "pointer",
                  transition: "var(--transition-smooth)",
                }}
                className="config-btn"
                title={shape.desc}
              >
                {shape.name}
              </button>
            ))}
          </div>
        </div>

        {/* 2. Color */}
        <div>
          <h4 style={{ fontSize: "1rem", fontWeight: 600, color: "var(--primary-rose)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "12px" }}>
            2. Choose Base Color
          </h4>
          <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
            {colors.map((color) => (
              <button
                key={color.name}
                onClick={() => setSelectedColor(color)}
                style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "50%",
                  backgroundColor: color.hex,
                  border: `2px solid ${selectedColor.name === color.name ? "var(--primary-rose)" : "transparent"}`,
                  outline: selectedColor.name === color.name ? "1px solid var(--accent-gold)" : "none",
                  cursor: "pointer",
                  transition: "var(--transition-smooth)",
                  transform: selectedColor.name === color.name ? "scale(1.1)" : "scale(1)",
                  boxShadow: "0 2px 8px rgba(0, 0, 0, 0.4)",
                }}
                title={color.name}
                aria-label={color.name}
              />
            ))}
            <span style={{ fontSize: "0.85rem", color: "var(--text-secondary)", marginLeft: "8px" }}>
              {selectedColor.name}
            </span>
          </div>
        </div>

        {/* 3. Finishes */}
        <div>
          <h4 style={{ fontSize: "1rem", fontWeight: 600, color: "var(--primary-rose)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "12px" }}>
            3. Choose Finish / Art
          </h4>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
            {finishes.map((finish) => (
              <button
                key={finish.id}
                onClick={() => setSelectedFinish(finish.id)}
                style={{
                  background: selectedFinish === finish.id ? "rgba(220, 168, 166, 0.15)" : "rgba(255, 255, 255, 0.02)",
                  border: `1px solid ${selectedFinish === finish.id ? "var(--primary-rose)" : "var(--border-glow)"}`,
                  color: selectedFinish === finish.id ? "var(--primary-rose)" : "var(--text-secondary)",
                  padding: "8px 16px",
                  borderRadius: "20px",
                  fontSize: "0.85rem",
                  cursor: "pointer",
                  transition: "var(--transition-smooth)",
                }}
                className="config-btn"
                title={finish.desc}
              >
                {finish.name}
              </button>
            ))}
          </div>
        </div>

        {/* Summary & Book */}
        <div style={{ borderTop: "1px solid var(--border-glow)", paddingTop: "20px", marginTop: "10px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "16px", fontSize: "0.9rem" }}>
            <span style={{ color: "var(--text-muted)" }}>Your Customization:</span>
            <span style={{ color: "var(--text-primary)", fontWeight: 500 }}>
              {selectedShape} • {selectedColor.name} • {selectedFinish}
            </span>
          </div>
          <a
            href={getWhatsAppMessage()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
            style={{ width: "100%", justifyContent: "center", gap: "10px" }}
          >
            <MessageCircle size={18} />
            Book This Custom Design
            <ArrowRight size={16} />
          </a>
        </div>
      </div>

      <style jsx global>{`
        @media (min-width: 992px) {
          #nail-customizer-root {
            grid-template-columns: 1.1fr 1fr !important;
          }
          .customizer-visualizer {
            border-bottom: none !important;
            border-right: 1px solid var(--border-glow) !important;
          }
        }
        .config-btn:hover {
          background: rgba(220, 168, 166, 0.08) !important;
          border-color: var(--primary-rose) !important;
          color: var(--text-primary) !important;
        }
      `}</style>
    </div>
  );
}
