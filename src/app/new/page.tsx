"use client";

import { useState, useRef } from "react";
import { Sparkles } from "lucide-react";
import { wallpapers, Wallpaper } from "@/data/wallpapers";
import Navbar from "@/components/Navbar";
import PreviewModal from "@/components/PreviewModal";
import Footer from "@/components/Footer";

// Treat higher ids as "newer" — last 6 get the NEW badge
const newest = [...wallpapers].reverse();
const NEW_IDS = new Set(newest.slice(0, 6).map((w) => w.id));

const HEIGHTS = [240, 300, 255, 320, 270, 310, 235, 285, 255, 275, 305, 235];

function NewCard({ wallpaper, index, onSelect }: { wallpaper: Wallpaper; index: number; onSelect: () => void }) {
  const [loaded, setLoaded] = useState(false);
  const [liked,  setLiked]  = useState(false);
  const [count,  setCount]  = useState(wallpaper.likes);
  const cardRef = useRef<HTMLDivElement>(null);
  const height  = HEIGHTS[index % HEIGHTS.length];
  const isNew   = NEW_IDS.has(wallpaper.id);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width  - 0.5;
    const y = (e.clientY - rect.top)  / rect.height - 0.5;
    el.style.transform = `perspective(900px) rotateX(${(-y * 9).toFixed(2)}deg) rotateY(${(x * 9).toFixed(2)}deg) translateY(-5px) scale(1.022)`;
    el.style.boxShadow = `${-x * 18}px ${-y * 18 + 24}px 55px rgba(0,0,0,0.42), 0 0 0 1px rgba(255,255,255,0.08)`;
  };
  const handleMouseLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.transform = "";
    el.style.boxShadow = "";
  };
  const handleLike = (e: React.MouseEvent) => {
    e.stopPropagation();
    setLiked((l) => { setCount((c) => l ? c - 1 : c + 1); return !l; });
  };

  return (
    <div
      className="masonry-item animate-fade-up"
      style={{ animationDelay: `${Math.min(index * 50, 380)}ms` }}
    >
      <div
        ref={cardRef}
        className="wallpaper-card"
        onClick={onSelect}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ height, transition: "transform 0.1s ease, box-shadow 0.25s ease" }}
      >
        {!loaded && <div className="skeleton" style={{ position: "absolute", inset: 0, zIndex: 1 }} />}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: wallpaper.color,
            opacity: loaded ? 0 : 1,
            transition: "opacity 0.5s ease",
          }}
        />
        <img
          src={wallpaper.thumbUrl}
          alt={wallpaper.title}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          style={{ opacity: loaded ? 1 : 0, transition: "opacity 0.5s ease" }}
        />

        {/* NEW badge */}
        {isNew && (
          <div className="new-badge">
            <Sparkles size={9} strokeWidth={2.5} />
            NEW
          </div>
        )}

        {/* Overlay */}
        <div className="wallpaper-card-overlay">
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#fff", marginBottom: 3, textShadow: "0 1px 10px rgba(0,0,0,0.6)" }}>
              {wallpaper.title}
            </div>
            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.55)", display: "flex", alignItems: "center", gap: 6 }}>
              <span>{wallpaper.resolution}</span>
              <span style={{ opacity: 0.35 }}>·</span>
              <span>{(wallpaper.downloads / 1000).toFixed(1)}k</span>
            </div>
          </div>
          <button
            onClick={handleLike}
            style={{
              background: liked ? "rgba(236,72,153,0.25)" : "rgba(255,255,255,0.1)",
              border: `1px solid ${liked ? "rgba(236,72,153,0.6)" : "rgba(255,255,255,0.15)"}`,
              borderRadius: 10,
              width: 36, height: 36,
              display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
              cursor: "pointer",
              transition: "all 0.25s cubic-bezier(0.34,1.56,0.64,1)",
              flexShrink: 0,
              transform: liked ? "scale(1.18)" : "scale(1)",
              gap: 1,
            }}
          >
            <span style={{ fontSize: 13, lineHeight: 1, color: liked ? "#f472b6" : "#fff" }}>{liked ? "♥" : "♡"}</span>
            <span style={{ fontSize: 9, color: "rgba(255,255,255,0.6)", lineHeight: 1 }}>
              {count >= 1000 ? `${(count / 1000).toFixed(1)}k` : count}
            </span>
          </button>
        </div>

        <div
          className="card-res-badge"
          style={{
            position: "absolute", top: 12, left: 12,
            background: "rgba(0,0,0,0.45)",
            backdropFilter: "blur(10px)", WebkitBackdropFilter: "blur(10px)",
            border: "1px solid rgba(255,255,255,0.12)",
            borderRadius: 7, padding: "2px 9px",
            fontSize: 10, fontWeight: 800, color: "rgba(255,255,255,0.85)",
            letterSpacing: "0.8px", opacity: 0,
            transition: "opacity 0.25s ease, transform 0.25s ease",
            transform: "translateY(-4px)",
          }}
        >
          {wallpaper.resolution.startsWith("51") ? "5K" : "4K"}
        </div>
      </div>

      <style>{`
        .wallpaper-card:hover .card-res-badge { opacity: 1 !important; transform: translateY(0) !important; }
      `}</style>
    </div>
  );
}

export default function NewPage() {
  const [selected, setSelected] = useState<Wallpaper | null>(null);

  return (
    <>
      <Navbar />
      <main style={{ minHeight: "100vh", paddingTop: 64 }}>
        {/* Header */}
        <div style={{ maxWidth: 1400, margin: "0 auto", padding: "52px 24px 0" }}>
          <div className="animate-fade-up">
            <div className="page-eyebrow">Just Arrived</div>
            <h1 className="page-title">New Arrivals</h1>
            <p className="page-subtitle">
              The freshest additions to the library — updated regularly.
            </p>
          </div>

          {/* Highlighted newest strip */}
          <div className="animate-fade-up" style={{ animationDelay: "60ms", marginTop: 36 }}>
            <div className="section-label" style={{ marginBottom: 16 }}>
              Recently Added — {newest.slice(0, 6).length} new wallpapers
            </div>
            <div className="new-strip">
              {newest.slice(0, 6).map((w) => (
                <button
                  key={w.id}
                  className="new-strip-thumb"
                  onClick={() => setSelected(w)}
                  title={w.title}
                >
                  <img src={w.thumbUrl} alt={w.title} />
                  <div className="new-strip-overlay">
                    <span>{w.title}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div style={{ margin: "48px 0 0", display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ flex: 1, height: 1, background: "var(--border-subtle)" }} />
            <span style={{ fontSize: 12, color: "var(--text-muted)", fontWeight: 600, letterSpacing: 1, textTransform: "uppercase" }}>
              Full Library
            </span>
            <div style={{ flex: 1, height: 1, background: "var(--border-subtle)" }} />
          </div>
        </div>

        {/* Full masonry */}
        <div style={{ maxWidth: 1400, margin: "0 auto", padding: "32px 24px" }}>
          <div className="masonry-grid">
            {newest.map((w, i) => (
              <NewCard key={w.id} wallpaper={w} index={i} onSelect={() => setSelected(w)} />
            ))}
          </div>
        </div>
      </main>
      <Footer />

      {selected && <PreviewModal wallpaper={selected} onClose={() => setSelected(null)} />}
    </>
  );
}
