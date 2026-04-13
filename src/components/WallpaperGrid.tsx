"use client";

import { Wallpaper } from "@/data/wallpapers";
import WallpaperCard from "./WallpaperCard";

interface WallpaperGridProps {
  wallpapers: Wallpaper[];
  onSelect: (w: Wallpaper) => void;
}

export default function WallpaperGrid({ wallpapers, onSelect }: WallpaperGridProps) {
  if (wallpapers.length === 0) {
    return (
      <div
        style={{
          textAlign: "center",
          padding: "100px 24px",
          color: "var(--text-secondary)",
        }}
        className="animate-fade-up"
      >
        <div style={{ fontSize: 48, marginBottom: 16, opacity: 0.4 }}>◎</div>
        <div style={{ fontSize: 18, fontWeight: 600, marginBottom: 8, color: "var(--text-primary)" }}>
          No wallpapers found
        </div>
        <div style={{ fontSize: 14, color: "var(--text-muted)" }}>
          Try a different search or category
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        maxWidth: 1400,
        margin: "0 auto",
        padding: "32px 24px",
      }}
    >
      {/* Results count */}
      <div
        className="animate-fade-in"
        style={{
          marginBottom: 20,
          fontSize: 13,
          color: "var(--text-muted)",
          display: "flex",
          alignItems: "center",
          gap: 8,
        }}
      >
        <span
          style={{
            width: 6,
            height: 6,
            borderRadius: "50%",
            background: "var(--accent)",
            display: "inline-block",
            boxShadow: "0 0 8px var(--accent-glow)",
          }}
        />
        Showing <strong style={{ color: "var(--text-secondary)" }}>{wallpapers.length}</strong> wallpapers
      </div>

      {/* Masonry grid */}
      <div className="masonry-grid">
        {wallpapers.map((w, i) => (
          <WallpaperCard
            key={w.id}
            wallpaper={w}
            onClick={() => onSelect(w)}
            index={i}
          />
        ))}
      </div>
    </div>
  );
}
