"use client";

import { useEffect, useRef } from "react";

interface HeroProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  totalCount: number;
}

export default function Hero({ searchQuery, onSearchChange, totalCount }: HeroProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "/" && document.activeElement !== inputRef.current) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <section
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        paddingTop: 64,
      }}
    >
      {/* Background gradient orbs */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          overflow: "hidden",
        }}
      >
        {/* Orb 1 – indigo */}
        <div
          className="hero-orb-1"
          style={{
            position: "absolute",
            top: "10%",
            left: "15%",
            width: 600,
            height: 600,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(99,102,241,0.25) 0%, transparent 70%)",
            filter: "blur(40px)",
          }}
        />
        {/* Orb 2 – purple */}
        <div
          className="hero-orb-2"
          style={{
            position: "absolute",
            top: "30%",
            right: "10%",
            width: 500,
            height: 500,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(168,85,247,0.2) 0%, transparent 70%)",
            filter: "blur(50px)",
          }}
        />
        {/* Orb 3 – pink */}
        <div
          className="hero-orb-3"
          style={{
            position: "absolute",
            bottom: "20%",
            left: "40%",
            width: 400,
            height: 400,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(236,72,153,0.15) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
        {/* Grid pattern */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
          }}
        />
        {/* Vignette */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "radial-gradient(ellipse at center, transparent 40%, rgba(8,11,20,0.8) 100%)",
          }}
        />
      </div>

      {/* Content */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          textAlign: "center",
          padding: "0 24px",
          maxWidth: 800,
          width: "100%",
        }}
      >
        {/* Badge */}
        <div
          className="animate-fade-up"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            padding: "6px 16px",
            borderRadius: 999,
            background: "rgba(99,102,241,0.12)",
            border: "1px solid rgba(99,102,241,0.3)",
            fontSize: 12,
            fontWeight: 600,
            color: "#a5b4fc",
            letterSpacing: "0.5px",
            textTransform: "uppercase",
            marginBottom: 28,
          }}
        >
          <span style={{ fontSize: 10 }}>✦</span>
          {totalCount}+ Free HD Wallpapers
        </div>

        {/* Heading */}
        <h1
          className="animate-fade-up delay-100"
          style={{
            fontSize: "clamp(2.5rem, 7vw, 5rem)",
            fontWeight: 800,
            lineHeight: 1.05,
            letterSpacing: "-2px",
            marginBottom: 20,
          }}
        >
          <span className="hero-gradient-text">Beautiful walls</span>
          <br />
          <span style={{ color: "rgba(255,255,255,0.9)" }}>for every screen</span>
        </h1>

        {/* Subheading */}
        <p
          className="animate-fade-up delay-200"
          style={{
            fontSize: "clamp(1rem, 2vw, 1.2rem)",
            color: "var(--text-secondary)",
            lineHeight: 1.6,
            marginBottom: 40,
            maxWidth: 520,
            margin: "0 auto 40px",
          }}
        >
          Discover stunning, high-resolution wallpapers. Curated collections for creators, minimalists, and dreamers.
        </p>

        {/* Search */}
        <div
          className="animate-fade-up delay-300"
          style={{
            position: "relative",
            maxWidth: 540,
            margin: "0 auto 40px",
          }}
        >
          <span
            style={{
              position: "absolute",
              left: 20,
              top: "50%",
              transform: "translateY(-50%)",
              color: "var(--text-muted)",
              fontSize: 18,
              pointerEvents: "none",
              zIndex: 1,
            }}
          >
            ⌕
          </span>
          <input
            ref={inputRef}
            className="search-input"
            type="text"
            placeholder="Search wallpapers, moods, colors…"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            style={{
              width: "100%",
              padding: "16px 52px 16px 52px",
              fontSize: 15,
            }}
          />
          <span
            style={{
              position: "absolute",
              right: 16,
              top: "50%",
              transform: "translateY(-50%)",
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: 6,
              padding: "2px 8px",
              fontSize: 11,
              color: "var(--text-muted)",
              pointerEvents: "none",
            }}
          >
            /
          </span>
        </div>

        {/* Stats row */}
        <div
          className="animate-fade-up delay-400"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 12,
            flexWrap: "wrap",
          }}
        >
          {[
            { value: "16+", label: "Wallpapers" },
            { value: "4K", label: "Resolution" },
            { value: "7", label: "Categories" },
            { value: "Free", label: "Downloads" },
          ].map((stat) => (
            <div key={stat.label} className="stat-chip">
              <span style={{ color: "#a5b4fc", fontWeight: 700 }}>{stat.value}</span>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>

        {/* Scroll hint */}
        <div
          className="animate-fade-up delay-600"
          style={{
            marginTop: 60,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 8,
            color: "var(--text-muted)",
            fontSize: 12,
          }}
        >
          <div
            style={{
              width: 1,
              height: 40,
              background: "linear-gradient(to bottom, transparent, rgba(255,255,255,0.2))",
            }}
          />
          <span>Scroll to explore</span>
        </div>
      </div>
    </section>
  );
}
