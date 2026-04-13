"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Compass, Grid2X2, TrendingUp, Sparkles, Menu, X } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";
import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler";

const NAV_ITEMS = [
  { label: "Explore",     Icon: Compass,    desc: "Discover wallpapers", href: "/explore"     },
  { label: "Collections", Icon: Grid2X2,    desc: "Curated sets",        href: "/collections" },
  { label: "Popular",     Icon: TrendingUp, desc: "Most downloaded",     href: "/popular"     },
  { label: "New",         Icon: Sparkles,   desc: "Latest additions",    href: "/new"         },
] as const;

export default function Navbar() {
  const [scrolled,    setScrolled]    = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { theme } = useTheme();
  const pathname = usePathname();
  const isLight = theme === "light";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close sidebar on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setSidebarOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Close sidebar on route change
  useEffect(() => { setSidebarOpen(false); }, [pathname]);

  // Lock body scroll when sidebar open
  useEffect(() => {
    document.body.style.overflow = sidebarOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [sidebarOpen]);

  return (
    <>
      <nav className={`navbar animate-slide-down${scrolled ? " scrolled" : ""}`}>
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
          <Link
            href="/"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              textDecoration: "none",
            }}
          >
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: 9,
                background: isLight ? "#0a0a0a" : "#ffffff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 15,
                flexShrink: 0,
                color: isLight ? "#ffffff" : "#000000",
                fontWeight: 800,
                transition: "background 0.35s ease, color 0.35s ease",
              }}
            >
              ✦
            </div>
            <span
              style={{
                fontSize: 18,
                fontWeight: 800,
                letterSpacing: "-0.5px",
                color: "var(--text-primary)",
                transition: "color 0.35s ease",
              }}
            >
              Wallpix
            </span>
          </Link>

          {/* Desktop nav links */}
          <div className="nav-links-desktop">
            {NAV_ITEMS.map(({ label, Icon, href }) => {
              const isActive = pathname === href;
              return (
                <Link
                  key={label}
                  href={href}
                  className={`nav-link${isActive ? " active" : ""}`}
                >
                  <Icon size={14} strokeWidth={2} />
                  {label}
                </Link>
              );
            })}
          </div>

          {/* Right side */}
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <AnimatedThemeToggler />

            {/* Upload CTA */}
            <button
              style={{
                background: "var(--text-primary)",
                border: "none",
                color: "var(--bg-primary)",
                padding: "8px 20px",
                borderRadius: 999,
                cursor: "pointer",
                fontSize: 13,
                fontWeight: 700,
                transition: "all 0.25s cubic-bezier(0.22,1,0.36,1)",
                boxShadow: "var(--shadow-md)",
                fontFamily: "inherit",
                letterSpacing: "0.1px",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.transform = "translateY(-2px)";
                (e.currentTarget as HTMLButtonElement).style.boxShadow = "var(--shadow-lg)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.transform = "translateY(0)";
                (e.currentTarget as HTMLButtonElement).style.boxShadow = "var(--shadow-md)";
              }}
            >
              Upload
            </button>

            {/* Hamburger — mobile only */}
            <button
              className="hamburger-btn"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open menu"
              aria-expanded={sidebarOpen}
            >
              <Menu size={17} strokeWidth={2} />
            </button>
          </div>
        </div>
      </nav>

      {/* Sidebar backdrop */}
      <div
        className={`sidebar-backdrop${sidebarOpen ? " open" : ""}`}
        onClick={() => setSidebarOpen(false)}
        aria-hidden="true"
      />

      {/* Sidebar panel */}
      <aside className={`sidebar-panel${sidebarOpen ? " open" : ""}`} aria-label="Navigation menu">
        <div className="sidebar-header">
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div
              style={{
                width: 26,
                height: 26,
                borderRadius: 7,
                background: isLight ? "#0a0a0a" : "#ffffff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 12,
                color: isLight ? "#ffffff" : "#000000",
                fontWeight: 800,
                transition: "background 0.35s ease, color 0.35s ease",
              }}
            >
              ✦
            </div>
            <span style={{ fontSize: 15, fontWeight: 800, letterSpacing: "-0.4px", color: "var(--text-primary)" }}>
              Wallpix
            </span>
          </div>
          <button
            className="sidebar-close"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close menu"
          >
            <X size={16} strokeWidth={2} />
          </button>
        </div>

        <nav className="sidebar-nav">
          <p className="sidebar-section-label">Navigation</p>
          {NAV_ITEMS.map(({ label, Icon, desc, href }, i) => {
            const isActive = pathname === href;
            return (
              <Link
                key={label}
                href={href}
                className={`sidebar-nav-item${isActive ? " active" : ""}`}
                style={{ animationDelay: sidebarOpen ? `${i * 55 + 80}ms` : "0ms" }}
              >
                <span className="sidebar-nav-icon">
                  <Icon size={18} strokeWidth={1.75} />
                </span>
                <span className="sidebar-nav-text">
                  <span className="sidebar-nav-label">{label}</span>
                  <span className="sidebar-nav-desc">{desc}</span>
                </span>
              </Link>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <p style={{ fontSize: 11, color: "var(--text-muted)", lineHeight: 1.5 }}>
            Free wallpapers for every screen.
          </p>
        </div>
      </aside>
    </>
  );
}
