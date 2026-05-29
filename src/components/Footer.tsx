import React from "react";
import Link from "next/link";
import { Sparkles, Phone, Mail, MapPin, Clock, Heart } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      style={{
        borderTop: "1px solid var(--border-glow)",
        background: "rgba(11, 9, 14, 0.95)",
        position: "relative",
        overflow: "hidden",
        paddingTop: "64px",
        paddingBottom: "32px",
        marginTop: "auto",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px" }}>
        <div
          style={{
            display: "grid",
            gap: "40px",
            marginBottom: "48px",
          }}
          className="footer-grid"
        >
          {/* Brand Info */}
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <Link href="/" style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <Sparkles size={24} color="#dca8a6" />
              <span
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: "1.6rem",
                  fontWeight: 600,
                  letterSpacing: "0.05em",
                }}
              >
                Nails by <span style={{ color: "var(--primary-rose)" }}>Prachi</span>
              </span>
            </Link>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem", maxWidth: "320px" }}>
              Crafting premium customized nail art that represents your individuality. Professional nail styling using high-end, safe products.
            </p>
            <div style={{ display: "flex", gap: "12px", marginTop: "8px" }}>
              <a
                href="https://www.instagram.com/nails._.by._.prachi"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "40px",
                  height: "40px",
                  borderRadius: "50%",
                  border: "1px solid var(--border-glow)",
                  color: "var(--text-primary)",
                  backgroundColor: "rgba(255, 255, 255, 0.02)",
                }}
                className="social-btn"
                aria-label="Instagram"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <h4 style={{ fontSize: "1.2rem", fontWeight: 600, color: "var(--primary-rose)" }}>Explore</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <Link href="/" className="footer-link" style={{ fontSize: "0.95rem", color: "var(--text-secondary)" }}>
                Home
              </Link>
              <Link href="/services" className="footer-link" style={{ fontSize: "0.95rem", color: "var(--text-secondary)" }}>
                Services & Pricing
              </Link>
              <Link href="/gallery" className="footer-link" style={{ fontSize: "0.95rem", color: "var(--text-secondary)" }}>
                Gallery Portfolio
              </Link>
              <Link href="/contact" className="footer-link" style={{ fontSize: "0.95rem", color: "var(--text-secondary)" }}>
                Contact & Booking
              </Link>
            </div>
          </div>

          {/* Contact Details */}
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <h4 style={{ fontSize: "1.2rem", fontWeight: 600, color: "var(--primary-rose)" }}>Connect</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              <div style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
                <Phone size={18} color="var(--primary-rose)" style={{ marginTop: "3px" }} />
                <div style={{ display: "flex", flexDirection: "column" }}>
                  <span style={{ fontSize: "0.9rem", color: "var(--text-muted)" }}>Call / WhatsApp</span>
                  <a href="https://wa.me/919999999999" style={{ fontSize: "0.95rem", color: "var(--text-secondary)" }} className="footer-link-active">
                    +91 99999 99999
                  </a>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
                <Mail size={18} color="var(--primary-rose)" style={{ marginTop: "3px" }} />
                <div style={{ display: "flex", flexDirection: "column" }}>
                  <span style={{ fontSize: "0.9rem", color: "var(--text-muted)" }}>Email</span>
                  <a href="mailto:info@nailsbyprachi.com" style={{ fontSize: "0.95rem", color: "var(--text-secondary)" }} className="footer-link-active">
                    info@nailsbyprachi.com
                  </a>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
                <MapPin size={18} color="var(--primary-rose)" style={{ marginTop: "3px" }} />
                <div style={{ display: "flex", flexDirection: "column" }}>
                  <span style={{ fontSize: "0.9rem", color: "var(--text-muted)" }}>Studio Location</span>
                  <span style={{ fontSize: "0.95rem", color: "var(--text-secondary)" }}>
                    102 Elite Arcade, Bodakdev,<br />Ahmedabad, India
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Opening Hours */}
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <h4 style={{ fontSize: "1.2rem", fontWeight: 600, color: "var(--primary-rose)" }}>Studio Hours</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              <div style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
                <Clock size={18} color="var(--primary-rose)" style={{ marginTop: "3px" }} />
                <div style={{ display: "flex", flexDirection: "column" }}>
                  <span style={{ fontSize: "0.95rem", color: "var(--text-secondary)" }}>
                    Tuesday - Sunday:<br />11:00 AM - 8:00 PM
                  </span>
                  <span style={{ fontSize: "0.9rem", color: "var(--text-muted)", marginTop: "4px" }}>
                    Monday: Closed (Rest Day)
                  </span>
                  <span style={{ fontSize: "0.85rem", color: "var(--accent-gold)", fontWeight: 500, marginTop: "6px" }}>
                    Prior Booking Required
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          style={{
            borderTop: "1px solid rgba(220, 168, 166, 0.08)",
            paddingTop: "24px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "12px",
            textAlign: "center",
          }}
          className="footer-bottom"
        >
          <p style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>
            &copy; {currentYear} Nails by Prachi. All Rights Reserved.
          </p>
          <p style={{ color: "var(--text-muted)", fontSize: "0.8rem", display: "flex", alignItems: "center", gap: "4px" }}>
            Crafted with <Heart size={12} color="#b57a79" fill="#b57a79" /> for elegant fingertips.
          </p>
        </div>
      </div>
    </footer>
  );
}
