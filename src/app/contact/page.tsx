"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, MessageSquare, Phone, Mail, MapPin, Calendar, Clock, AlertTriangle, CheckCircle, Sparkles } from "lucide-react";

function BookingForm() {
  const searchParams = useSearchParams();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    date: "",
    time: "",
    service: "",
    notes: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    const serviceParam = searchParams.get("service") || "";
    const designParam = searchParams.get("design") || "";
    
    let initialService = "";
    if (serviceParam) {
      initialService = serviceParam;
    } else if (designParam) {
      initialService = `Custom Design: ${designParam}`;
    }

    setFormData((prev) => ({
      ...prev,
      service: initialService,
    }));
  }, [searchParams]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const getWhatsAppText = () => {
    return `Hello Prachi! I've sent a booking request via your website:\n\n👤 *Client Name:* ${formData.name}\n📞 *WhatsApp:* ${formData.phone}\n🗓️ *Date:* ${formData.date}\n⏰ *Preferred Time:* ${formData.time}\n💅 *Selected Service:* ${formData.service}\n📝 *Inspo / Notes:* ${formData.notes || "None"}\n\nPlease confirm availability for my slot!`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.date || !formData.time || !formData.service) {
      alert("Please fill in all required fields.");
      return;
    }
    
    const waLink = `https://wa.me/919999999999?text=${encodeURIComponent(getWhatsAppText())}`;
    
    // Instantly launch WhatsApp on submission
    window.location.href = waLink;
    
    setIsSubmitted(true);
  };

  const getWhatsAppSubmitLink = () => {
    return `https://wa.me/919999999999?text=${encodeURIComponent(getWhatsAppText())}`;
  };

  if (isSubmitted) {
    return (
      <div
        className="glass-panel"
        style={{
          padding: "48px 32px",
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "24px",
          maxWidth: "550px",
          margin: "0 auto",
        }}
      >
        <div
          style={{
            width: "72px",
            height: "72px",
            borderRadius: "50%",
            backgroundColor: "rgba(220, 168, 166, 0.1)",
            border: "1px solid var(--primary-rose)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "var(--shadow-rose)",
          }}
        >
          <CheckCircle size={36} color="var(--primary-rose)" />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          <h2 style={{ fontSize: "2rem", fontWeight: 500 }}>Inquiry Received!</h2>
          <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem", lineHeight: 1.6 }}>
            Thank you, {formData.name}. To lock in your preferred date and time, please click the button below to send your request directly to Prachi on WhatsApp.
          </p>
        </div>
        <div
          style={{
            width: "100%",
            padding: "20px",
            backgroundColor: "rgba(255, 255, 255, 0.02)",
            borderRadius: "12px",
            border: "1px solid var(--border-glow)",
            textAlign: "left",
            display: "flex",
            flexDirection: "column",
            gap: "8px",
            fontSize: "0.9rem",
          }}
        >
          <div><strong style={{ color: "var(--primary-rose)" }}>Service:</strong> {formData.service}</div>
          <div><strong style={{ color: "var(--primary-rose)" }}>Date & Time:</strong> {formData.date} at {formData.time}</div>
        </div>
        <a
          href={getWhatsAppSubmitLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary"
          style={{ width: "100%", justifyContent: "center", gap: "10px", padding: "14px 28px" }}
        >
          <Sparkles size={18} />
          Send Booking via WhatsApp
        </a>
        <button
          onClick={() => setIsSubmitted(false)}
          style={{
            background: "transparent",
            border: "none",
            color: "var(--text-muted)",
            fontSize: "0.85rem",
            cursor: "pointer",
            textDecoration: "underline",
          }}
        >
          Edit Reservation Form
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      {/* Name */}
      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        <label htmlFor="name" style={{ fontSize: "0.9rem", fontWeight: 500, color: "var(--text-secondary)" }}>
          Full Name <span style={{ color: "var(--primary-rose)" }}>*</span>
        </label>
        <input
          type="text"
          id="name"
          name="name"
          required
          value={formData.name}
          onChange={handleChange}
          placeholder="e.g. Priyanjali Sen"
          style={{
            padding: "14px 18px",
            borderRadius: "12px",
            backgroundColor: "rgba(255,255,255,0.02)",
            border: "1px solid var(--border-glow)",
            color: "#fff",
            fontSize: "0.95rem",
            outline: "none",
            transition: "var(--transition-smooth)",
          }}
          className="form-input"
        />
      </div>

      {/* WhatsApp Number */}
      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        <label htmlFor="phone" style={{ fontSize: "0.9rem", fontWeight: 500, color: "var(--text-secondary)" }}>
          WhatsApp Contact Number <span style={{ color: "var(--primary-rose)" }}>*</span>
        </label>
        <input
          type="tel"
          id="phone"
          name="phone"
          required
          value={formData.phone}
          onChange={handleChange}
          placeholder="e.g. +91 99999 99999"
          style={{
            padding: "14px 18px",
            borderRadius: "12px",
            backgroundColor: "rgba(255,255,255,0.02)",
            border: "1px solid var(--border-glow)",
            color: "#fff",
            fontSize: "0.95rem",
            outline: "none",
            transition: "var(--transition-smooth)",
          }}
          className="form-input"
        />
      </div>

      {/* Service */}
      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        <label htmlFor="service" style={{ fontSize: "0.9rem", fontWeight: 500, color: "var(--text-secondary)" }}>
          Selected Service <span style={{ color: "var(--primary-rose)" }}>*</span>
        </label>
        <input
          type="text"
          id="service"
          name="service"
          required
          value={formData.service}
          onChange={handleChange}
          placeholder="e.g. Acrylic Extensions or Custom Nail Art"
          style={{
            padding: "14px 18px",
            borderRadius: "12px",
            backgroundColor: "rgba(255,255,255,0.02)",
            border: "1px solid var(--border-glow)",
            color: "#fff",
            fontSize: "0.95rem",
            outline: "none",
            transition: "var(--transition-smooth)",
          }}
          className="form-input"
        />
      </div>

      {/* Date & Time Grid */}
      <div style={{ display: "grid", gap: "16px" }} className="form-date-grid">
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          <label htmlFor="date" style={{ fontSize: "0.9rem", fontWeight: 500, color: "var(--text-secondary)" }}>
            Preferred Date <span style={{ color: "var(--primary-rose)" }}>*</span>
          </label>
          <input
            type="date"
            id="date"
            name="date"
            required
            value={formData.date}
            onChange={handleChange}
            style={{
              padding: "14px 18px",
              borderRadius: "12px",
              backgroundColor: "rgba(255,255,255,0.02)",
              border: "1px solid var(--border-glow)",
              color: "#fff",
              fontSize: "0.95rem",
              outline: "none",
              cursor: "pointer",
            }}
            className="form-input"
          />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          <label htmlFor="time" style={{ fontSize: "0.9rem", fontWeight: 500, color: "var(--text-secondary)" }}>
            Preferred Time <span style={{ color: "var(--primary-rose)" }}>*</span>
          </label>
          <select
            id="time"
            name="time"
            required
            value={formData.time}
            onChange={handleChange}
            style={{
              padding: "14px 18px",
              borderRadius: "12px",
              backgroundColor: "#16121c",
              border: "1px solid var(--border-glow)",
              color: "#fff",
              fontSize: "0.95rem",
              outline: "none",
              cursor: "pointer",
            }}
            className="form-input"
          >
            <option value="">Select Time Slot</option>
            <option value="11:00 AM">11:00 AM (Morning)</option>
            <option value="1:00 PM">1:00 PM (Early Afternoon)</option>
            <option value="3:00 PM">3:00 PM (Mid Afternoon)</option>
            <option value="5:00 PM">5:00 PM (Late Afternoon)</option>
            <option value="7:00 PM">7:00 PM (Evening)</option>
          </select>
        </div>
      </div>

      {/* Notes / Design Ideas */}
      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        <label htmlFor="notes" style={{ fontSize: "0.9rem", fontWeight: 500, color: "var(--text-secondary)" }}>
          Design Notes / Shape Inquiries (Optional)
        </label>
        <textarea
          id="notes"
          name="notes"
          value={formData.notes}
          onChange={handleChange}
          placeholder="Describe your design vision, theme, or shapes you prefer (e.g. Coffin style matte finish with chrome lines)..."
          rows={4}
          style={{
            padding: "14px 18px",
            borderRadius: "12px",
            backgroundColor: "rgba(255,255,255,0.02)",
            border: "1px solid var(--border-glow)",
            color: "#fff",
            fontSize: "0.95rem",
            outline: "none",
            resize: "vertical",
            fontFamily: "var(--font-sans)",
            lineHeight: 1.5,
          }}
          className="form-input"
        />
      </div>

      <button type="submit" className="btn-primary" style={{ justifyContent: "center", padding: "14px 28px", marginTop: "10px" }}>
        Request Appointment Slot
      </button>
    </form>
  );
}

export default function Contact() {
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
          <Calendar size={28} color="var(--primary-rose)" />
          <h1 style={{ fontSize: "2.8rem", fontWeight: 400 }}>Studio Booking & Contact</h1>
        </div>
        <p style={{ color: "var(--text-secondary)", fontSize: "1.1rem", maxWidth: "600px" }}>
          Book a private 1-on-1 session at our studio. Fill out the reservation details below, and lock in your session slot.
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gap: "48px",
        }}
        className="contact-layout-grid"
      >
        {/* Left Side: Contact details / Policy */}
        <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
          {/* Info Card */}
          <div className="glass-panel" style={{ padding: "32px", display: "flex", flexDirection: "column", gap: "24px" }}>
            <h3 style={{ fontSize: "1.5rem", fontWeight: 500, color: "var(--primary-rose)" }}>Studio Details</h3>
            
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              <div style={{ display: "flex", alignItems: "flex-start", gap: "14px" }}>
                <MapPin size={22} color="var(--primary-rose)" style={{ marginTop: "4px" }} />
                <div>
                  <h4 style={{ fontSize: "1rem", fontWeight: 500, color: "var(--text-primary)" }}>Address</h4>
                  <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem", marginTop: "4px", lineHeight: 1.5 }}>
                    102 Elite Arcade, Bodakdev,<br />Ahmedabad, Gujarat, India - 380054
                  </p>
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "flex-start", gap: "14px" }}>
                <Phone size={22} color="var(--primary-rose)" style={{ marginTop: "4px" }} />
                <div>
                  <h4 style={{ fontSize: "1rem", fontWeight: 500, color: "var(--text-primary)" }}>Phone / WhatsApp</h4>
                  <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem", marginTop: "4px" }}>
                    <a href="https://wa.me/919999999999" className="hover-link">+91 99999 99999</a>
                  </p>
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "flex-start", gap: "14px" }}>
                <Mail size={22} color="var(--primary-rose)" style={{ marginTop: "4px" }} />
                <div>
                  <h4 style={{ fontSize: "1rem", fontWeight: 500, color: "var(--text-primary)" }}>Email</h4>
                  <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem", marginTop: "4px" }}>
                    <a href="mailto:info@nailsbyprachi.com" className="hover-link">info@nailsbyprachi.com</a>
                  </p>
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "flex-start", gap: "14px" }}>
                <Clock size={22} color="var(--primary-rose)" style={{ marginTop: "4px" }} />
                <div>
                  <h4 style={{ fontSize: "1rem", fontWeight: 500, color: "var(--text-primary)" }}>Timings</h4>
                  <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem", marginTop: "4px", lineHeight: 1.5 }}>
                    Tuesday - Sunday: 11:00 AM - 8:00 PM<br />
                    <span style={{ color: "var(--text-muted)" }}>Closed on Mondays</span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Booking Policy Card */}
          <div
            className="glass-panel"
            style={{
              padding: "32px",
              display: "flex",
              flexDirection: "column",
              gap: "16px",
              backgroundColor: "rgba(235, 208, 156, 0.02)",
              border: "1px solid rgba(235, 208, 156, 0.15)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "var(--accent-gold)" }}>
              <AlertTriangle size={20} />
              <h3 style={{ fontSize: "1.3rem", fontWeight: 500 }}>Studio Guidelines</h3>
            </div>
            <ul style={{ color: "var(--text-secondary)", fontSize: "0.92rem", paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "10px", lineHeight: 1.5 }}>
              <li><strong>Prior Booking Only:</strong> We value your privacy and allocate dedicated 1-on-1 slots. No walk-ins.</li>
              <li><strong>15-Minute Late Policy:</strong> If you are late by more than 15 minutes, we may have to shorten or reschedule your session to respect the next client.</li>
              <li><strong>Inspiration Pictures:</strong> Sending nail design references beforehand helps in precise planning.</li>
            </ul>
          </div>
        </div>

        {/* Right Side: Form (Uses Suspense for useSearchParams) */}
        <div>
          <div className="glass-panel" style={{ padding: "32px" }}>
            <h3 style={{ fontSize: "1.5rem", fontWeight: 500, color: "var(--primary-rose)", marginBottom: "24px" }}>
              Submit Booking Details
            </h3>
            <Suspense fallback={<div style={{ color: "var(--text-secondary)" }}>Loading booking form...</div>}>
              <BookingForm />
            </Suspense>
          </div>
        </div>
      </div>
    </div>
  );
}
