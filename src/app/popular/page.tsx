"use client";

import { useState } from "react";
import { Download, Heart } from "lucide-react";
import { wallpapers, Wallpaper } from "@/data/wallpapers";
import Navbar from "@/components/Navbar";
import WallpaperGrid from "@/components/WallpaperGrid";
import PreviewModal from "@/components/PreviewModal";
import Footer from "@/components/Footer";

const sorted    = [...wallpapers].sort((a, b) => b.downloads - a.downloads);
const podium    = sorted.slice(0, 3);
const theRest   = sorted.slice(3);

const RANK_STYLES: Record<number, { label: string; color: string; bg: string }> = {
  1: { label: "#1",  color: "#f59e0b", bg: "rgba(245,158,11,0.12)"  },
  2: { label: "#2",  color: "#94a3b8", bg: "rgba(148,163,184,0.12)" },
  3: { label: "#3",  color: "#cd7c4a", bg: "rgba(205,124,74,0.12)"  },
};

function PodiumCard({ wallpaper, rank, onSelect }: { wallpaper: Wallpaper; rank: number; onSelect: () => void }) {
  const [loaded, setLoaded] = useState(false);
  const rs = RANK_STYLES[rank];

  return (
    <button
      onClick={onSelect}
      className="podium-card animate-fade-up"
      style={{ animationDelay: `${rank * 80}ms` }}
    >
      {/* Image */}
      <div className="podium-img-wrap">
        {!loaded && <div className="skeleton" style={{ position: "absolute", inset: 0 }} />}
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
          onLoad={() => setLoaded(true)}
          style={{ width: "100%", height: "100%", objectFit: "cover", opacity: loaded ? 1 : 0, transition: "opacity 0.5s ease, transform 0.5s ease" }}
        />
        <div className="podium-img-overlay" />

        {/* Rank badge */}
        <div
          className="podium-rank"
          style={{ background: rs.bg, color: rs.color, border: `1px solid ${rs.color}40` }}
        >
          {rs.label}
        </div>
      </div>

      {/* Info */}
      <div className="podium-info">
        <div style={{ fontWeight: 700, fontSize: 14, color: "var(--text-primary)", marginBottom: 4, textAlign: "left" }}>
          {wallpaper.title}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 12, color: "var(--text-muted)" }}>
            <Download size={11} strokeWidth={2} />
            {(wallpaper.downloads / 1000).toFixed(1)}k
          </span>
          <span style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 12, color: "var(--text-muted)" }}>
            <Heart size={11} strokeWidth={2} />
            {(wallpaper.likes / 1000).toFixed(1)}k
          </span>
          <span style={{ fontSize: 11, color: "var(--text-muted)", marginLeft: "auto" }}>
            {wallpaper.resolution}
          </span>
        </div>
      </div>
    </button>
  );
}

export default function PopularPage() {
  const [selected, setSelected] = useState<Wallpaper | null>(null);

  return (
    <>
      <Navbar />
      <main style={{ minHeight: "100vh", paddingTop: 64 }}>
        {/* Header */}
        <div style={{ maxWidth: 1400, margin: "0 auto", padding: "52px 24px 0" }}>
          <div className="animate-fade-up">
            <div className="page-eyebrow">Top Charts</div>
            <h1 className="page-title">Popular</h1>
            <p className="page-subtitle">
              The most-downloaded wallpapers of all time, ranked by downloads.
            </p>
          </div>

          {/* Podium top-3 */}
          <div className="animate-fade-up" style={{ animationDelay: "60ms" }}>
            <div className="section-label" style={{ marginTop: 44, marginBottom: 18 }}>
              Top 3 Most Downloaded
            </div>
            <div className="podium-grid">
              {podium.map((w, i) => (
                <PodiumCard
                  key={w.id}
                  wallpaper={w}
                  rank={i + 1}
                  onSelect={() => setSelected(w)}
                />
              ))}
            </div>
          </div>

          {/* Divider */}
          <div style={{ margin: "48px 0 0", display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ flex: 1, height: 1, background: "var(--border-subtle)" }} />
            <span style={{ fontSize: 12, color: "var(--text-muted)", fontWeight: 600, letterSpacing: 1, textTransform: "uppercase" }}>
              All Rankings
            </span>
            <div style={{ flex: 1, height: 1, background: "var(--border-subtle)" }} />
          </div>
        </div>

        {/* Ranked list then grid */}
        <WallpaperGrid wallpapers={theRest} onSelect={setSelected} />
      </main>
      <Footer />

      {selected && <PreviewModal wallpaper={selected} onClose={() => setSelected(null)} />}
    </>
  );
}
