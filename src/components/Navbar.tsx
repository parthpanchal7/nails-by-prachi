"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sparkles, Menu, X, Calendar } from "lucide-react";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "Gallery", href: "/gallery" },
  { name: "Contact & Booking", href: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`capsule-nav ${isScrolled ? "scrolled" : ""}`}
      >
        <div style={{ width: "100%" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            {/* Logo */}
            <Link href="/" style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <Sparkles size={24} color="#dca8a6" className="animate-float" />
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

            {/* Desktop Links */}
            <div
              style={{
                display: "none",
                alignItems: "center",
                gap: "32px",
              }}
              className="desktop-menu"
            >
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    style={{
                      fontSize: "0.95rem",
                      fontWeight: 500,
                      color: isActive ? "var(--primary-rose)" : "var(--text-secondary)",
                      position: "relative",
                      paddingBottom: "4px",
                    }}
                    className="nav-link"
                  >
                    {link.name}
                    {isActive && (
                      <span
                        style={{
                          position: "absolute",
                          bottom: 0,
                          left: 0,
                          right: 0,
                          height: "1px",
                          background: "var(--primary-rose)",
                          borderRadius: "2px",
                        }}
                      />
                    )}
                  </Link>
                );
              })}
            </div>

            {/* CTA Button */}
            <div style={{ display: "none" }} className="desktop-menu-cta">
              <Link href="/contact" className="btn-primary" style={{ padding: "8px 20px", fontSize: "0.85rem" }}>
                <Calendar size={16} />
                Book Now
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              style={{
                background: "transparent",
                border: "none",
                color: "var(--text-primary)",
                cursor: "pointer",
                padding: "4px",
                display: "none",
              }}
              className="mobile-menu-btn"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <div
        style={{
          position: "fixed",
          top: 0,
          right: isOpen ? 0 : "-100%",
          width: "280px",
          height: "100vh",
          backgroundColor: "#0d0b0f",
          borderLeft: "1px solid var(--border-glow)",
          zIndex: 99,
          padding: "100px 32px 32px 32px",
          display: "flex",
          flexDirection: "column",
          gap: "24px",
          transition: "right 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
          boxShadow: "-10px 0 30px rgba(0, 0, 0, 0.5)",
        }}
      >
        {navLinks.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              style={{
                fontSize: "1.2rem",
                fontFamily: "var(--font-serif)",
                color: isActive ? "var(--primary-rose)" : "var(--text-secondary)",
                padding: "8px 0",
                borderBottom: "1px solid rgba(220, 168, 166, 0.05)",
              }}
            >
              {link.name}
            </Link>
          );
        })}
        <Link
          href="/contact"
          onClick={() => setIsOpen(false)}
          className="btn-primary"
          style={{ marginTop: "16px", justifyContent: "center" }}
        >
          <Calendar size={16} />
          Book Now
        </Link>
      </div>

      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            backdropFilter: "blur(4px)",
            zIndex: 98,
          }}
        />
      )}

      {/* CSS Styles for responsive navbar menu (avoiding Tailwind as per instructions) */}
      <style jsx global>{`
        @media (min-width: 768px) {
          .desktop-menu {
            display: flex !important;
          }
          .desktop-menu-cta {
            display: block !important;
          }
        }
        @media (max-width: 767px) {
          .mobile-menu-btn {
            display: block !important;
          }
        }
        .nav-link:hover {
          color: var(--primary-rose) !important;
        }
      `}</style>
    </>
  );
}
