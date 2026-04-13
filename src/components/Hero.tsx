"use client";

import { useEffect, useRef, useState } from "react";
import { useTheme } from "@/context/ThemeContext";

interface HeroProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  totalCount: number;
}

/* Deterministic star positions — seeded so SSR and client always agree */
const STARS = Array.from({ length: 60 }, (_, i) => {
  const seed = i * 7919;
  return {
    top:      ((seed * 31) % 100),
    left:     ((seed * 17) % 100),
    size:     1 + ((seed * 13) % 3),
    duration: 2 + ((seed * 7)  % 4),
    delay:    (seed * 3)  % 5,
  };
});

/* Animated counter hook */
function useCountUp(target: number, duration = 1200) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let start: number | null = null;
    const step = (ts: number) => {
      if (!start) start = ts;
      const pct = Math.min((ts - start) / duration, 1);
      setCount(Math.floor(pct * target));
      if (pct < 1) requestAnimationFrame(step);
    };
    const id = requestAnimationFrame(step);
    return () => cancelAnimationFrame(id);
  }, [target, duration]);
  return count;
}

export default function Hero({ searchQuery, onSearchChange, totalCount }: HeroProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const { theme } = useTheme();
  const isLight = theme === "light";
  const count = useCountUp(totalCount, 1400);

  /* Press "/" to focus search */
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

  /* Cursor glow follow */
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (cursorRef.current) {
        cursorRef.current.style.left = `${e.clientX}px`;
        cursorRef.current.style.top  = `${e.clientY}px`;
      }
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <>
      {/* Global cursor glow */}
      <div ref={cursorRef} className="cursor-glow" />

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
        {/* ── Background layer ── */}
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden" }}>
          {/* Orb 1 – indigo */}
          <div
            className="hero-orb-1"
            style={{
              position: "absolute",
              top: "5%", left: "10%",
              width: 640, height: 640,
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(99,102,241,0.28) 0%, transparent 70%)",
              filter: "blur(50px)",
            }}
          />
          {/* Orb 2 – purple */}
          <div
            className="hero-orb-2"
            style={{
              position: "absolute",
              top: "25%", right: "8%",
              width: 560, height: 560,
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(168,85,247,0.22) 0%, transparent 70%)",
              filter: "blur(55px)",
            }}
          />
          {/* Orb 3 – rose */}
          <div
            className="hero-orb-3"
            style={{
              position: "absolute",
              bottom: "15%", left: "38%",
              width: 440, height: 440,
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(236,72,153,0.16) 0%, transparent 70%)",
              filter: "blur(65px)",
            }}
          />

          {/* Grid */}
          <div
            style={{
              position: "absolute", inset: 0,
              backgroundImage: `
                linear-gradient(var(--grid-line) 1px, transparent 1px),
                linear-gradient(90deg, var(--grid-line) 1px, transparent 1px)
              `,
              backgroundSize: "56px 56px",
            }}
          />

          {/* Vignette */}
          <div
            style={{
              position: "absolute", inset: 0,
              background: isLight
                ? "radial-gradient(ellipse at center, transparent 35%, rgba(244,246,255,0.7) 100%)"
                : "radial-gradient(ellipse at center, transparent 35%, rgba(8,11,20,0.8) 100%)",
            }}
          />

          {/* Star particles */}
          {STARS.map((s, i) => (
            <div
              key={i}
              className="star-particle"
              style={{
                top: `${s.top}%`,
                left: `${s.left}%`,
                width: s.size,
                height: s.size,
                "--duration": `${s.duration}s`,
                "--delay": `${s.delay}s`,
              } as React.CSSProperties}
            />
          ))}
        </div>

        {/* ── Content ── */}
        <div
          style={{
            position: "relative",
            zIndex: 1,
            textAlign: "center",
            padding: "0 24px",
            maxWidth: 820,
            width: "100%",
          }}
        >
          {/* Badge */}
          <div
            className="hero-badge animate-fade-up"
            style={{
              fontSize: 11,
              fontWeight: 700,
              color: isLight ? "#4f46e5" : "#a5b4fc",
              letterSpacing: "0.8px",
              textTransform: "uppercase" as const,
              marginBottom: 28,
            }}
          >
            <span
              style={{
                width: 6, height: 6, borderRadius: "50%",
                background: isLight ? "#6366f1" : "#a5b4fc",
                boxShadow: "0 0 8px rgba(99,102,241,0.8)",
                display: "inline-block",
                animation: "pulse-glow 2s ease-in-out infinite",
              }}
            />
            {count}+ Free HD Wallpapers
          </div>

          {/* Heading */}
          <h1
            className="animate-fade-up delay-100"
            style={{
              fontSize: "clamp(2.8rem, 7.5vw, 5.2rem)",
              fontWeight: 900,
              lineHeight: 1.04,
              letterSpacing: "-2.5px",
              marginBottom: 22,
            }}
          >
            <span className="hero-gradient-text">Beautiful walls</span>
            <br />
            <span style={{ color: isLight ? "var(--text-primary)" : "rgba(255,255,255,0.92)" }}>
              for every screen
            </span>
          </h1>

          {/* Subheading */}
          <p
            className="animate-fade-up delay-200"
            style={{
              fontSize: "clamp(1rem, 2vw, 1.18rem)",
              color: "var(--text-secondary)",
              lineHeight: 1.65,
              maxWidth: 520,
              margin: "0 auto 40px",
            }}
          >
            Discover stunning, high-resolution wallpapers. Curated collections for creators, minimalists, and dreamers.
          </p>

          {/* Search bar */}
          <div
            className="animate-fade-up delay-300"
            style={{ position: "relative", maxWidth: 560, margin: "0 auto 36px" }}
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
              style={{ width: "100%", padding: "16px 56px 16px 52px", fontSize: 15 }}
            />
            <span
              style={{
                position: "absolute",
                right: 16,
                top: "50%",
                transform: "translateY(-50%)",
                background: "var(--bg-card)",
                border: "1px solid var(--border-subtle)",
                borderRadius: 7,
                padding: "2px 9px",
                fontSize: 11,
                color: "var(--text-muted)",
                pointerEvents: "none",
                fontFamily: "monospace",
                letterSpacing: "0.5px",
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
              gap: 10,
              flexWrap: "wrap",
            }}
          >
            {[
              { value: `${count}+`, label: "Wallpapers" },
              { value: "4K–5K",    label: "Resolution" },
              { value: "7",        label: "Categories" },
              { value: "Free",     label: "Downloads" },
            ].map((s) => (
              <div key={s.label} className="stat-chip">
                <span style={{ color: "var(--accent)", fontWeight: 800 }}>{s.value}</span>
                <span>{s.label}</span>
              </div>
            ))}
          </div>

          {/* Scroll hint */}
          <div
            className="animate-fade-up delay-700"
            style={{
              marginTop: 64,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 8,
              color: "var(--text-muted)",
              fontSize: 12,
              letterSpacing: "0.5px",
            }}
          >
            <div
              style={{
                width: 1,
                height: 44,
                background: isLight
                  ? "linear-gradient(to bottom, transparent, rgba(99,102,241,0.4))"
                  : "linear-gradient(to bottom, transparent, rgba(255,255,255,0.2))",
              }}
            />
            Scroll to explore
          </div>
        </div>
      </section>
    </>
  );
}
