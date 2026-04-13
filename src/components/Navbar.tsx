"use client";

import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className="navbar animate-slide-down"
      style={{
        background: scrolled ? "rgba(8, 11, 20, 0.95)" : "rgba(8, 11, 20, 0.5)",
      }}
    >
      <div
        style={{
          maxWidth: 1400,
          margin: "0 auto",
          padding: "0 24px",
          height: 64,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: 8,
              background: "linear-gradient(135deg, #6366f1, #a855f7)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 16,
              boxShadow: "0 4px 16px rgba(99,102,241,0.4)",
            }}
          >
            ✦
          </div>
          <span
            style={{
              fontSize: 18,
              fontWeight: 700,
              letterSpacing: "-0.3px",
              background: "linear-gradient(135deg, #fff, #a5b4fc)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Wallpix
          </span>
        </div>

        {/* Nav Links */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 4,
          }}
          className="hide-mobile"
        >
          {["Explore", "Collections", "Popular", "New"].map((link) => (
            <button
              key={link}
              style={{
                background: "transparent",
                border: "none",
                color: "var(--text-secondary)",
                padding: "6px 14px",
                borderRadius: 8,
                cursor: "pointer",
                fontSize: 14,
                fontWeight: 500,
                transition: "all 0.2s ease",
              }}
              onMouseEnter={(e) => {
                (e.target as HTMLButtonElement).style.color = "var(--text-primary)";
                (e.target as HTMLButtonElement).style.background = "rgba(255,255,255,0.06)";
              }}
              onMouseLeave={(e) => {
                (e.target as HTMLButtonElement).style.color = "var(--text-secondary)";
                (e.target as HTMLButtonElement).style.background = "transparent";
              }}
            >
              {link}
            </button>
          ))}
        </div>

        {/* CTA */}
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div className="badge badge-accent">
            <span>✦</span> Free HD
          </div>
          <button
            style={{
              background: "linear-gradient(135deg, #6366f1, #a855f7)",
              border: "none",
              color: "#fff",
              padding: "8px 20px",
              borderRadius: 999,
              cursor: "pointer",
              fontSize: 13,
              fontWeight: 600,
              transition: "all 0.3s ease",
              boxShadow: "0 4px 16px rgba(99,102,241,0.35)",
            }}
            onMouseEnter={(e) => {
              (e.target as HTMLButtonElement).style.transform = "translateY(-1px)";
              (e.target as HTMLButtonElement).style.boxShadow = "0 6px 24px rgba(99,102,241,0.5)";
            }}
            onMouseLeave={(e) => {
              (e.target as HTMLButtonElement).style.transform = "translateY(0)";
              (e.target as HTMLButtonElement).style.boxShadow = "0 4px 16px rgba(99,102,241,0.35)";
            }}
          >
            Upload
          </button>
        </div>
      </div>
    </nav>
  );
}
