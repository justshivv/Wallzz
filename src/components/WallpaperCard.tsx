"use client";

import { useState } from "react";
import { Wallpaper } from "@/data/wallpapers";

interface WallpaperCardProps {
  wallpaper: Wallpaper;
  onClick: () => void;
  index: number;
}

const HEIGHTS = [220, 280, 240, 320, 260, 300, 220, 280, 240, 260, 300, 220];

export default function WallpaperCard({ wallpaper, onClick, index }: WallpaperCardProps) {
  const [loaded, setLoaded] = useState(false);
  const [liked, setLiked] = useState(false);
  const height = HEIGHTS[index % HEIGHTS.length];

  return (
    <div
      className="masonry-item animate-fade-up"
      style={{ animationDelay: `${Math.min(index * 60, 400)}ms` }}
    >
      <div
        className="wallpaper-card"
        onClick={onClick}
        style={{ height }}
      >
        {/* Skeleton while loading */}
        {!loaded && (
          <div
            className="skeleton"
            style={{ position: "absolute", inset: 0, zIndex: 1 }}
          />
        )}

        {/* Color placeholder */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: wallpaper.color,
            opacity: loaded ? 0 : 1,
            transition: "opacity 0.4s ease",
          }}
        />

        {/* Image */}
        <img
          src={wallpaper.thumbUrl}
          alt={wallpaper.title}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          style={{
            opacity: loaded ? 1 : 0,
            transition: "opacity 0.5s ease",
          }}
        />

        {/* Overlay */}
        <div className="wallpaper-card-overlay">
          <div style={{ flex: 1 }}>
            <div
              style={{
                fontSize: 13,
                fontWeight: 600,
                color: "#fff",
                marginBottom: 4,
                textShadow: "0 1px 8px rgba(0,0,0,0.5)",
              }}
            >
              {wallpaper.title}
            </div>
            <div
              style={{
                fontSize: 11,
                color: "rgba(255,255,255,0.6)",
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <span>{wallpaper.resolution}</span>
              <span style={{ opacity: 0.4 }}>•</span>
              <span>{(wallpaper.downloads / 1000).toFixed(1)}k downloads</span>
            </div>
          </div>

          {/* Like button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setLiked((l) => !l);
            }}
            style={{
              background: liked ? "rgba(236,72,153,0.3)" : "rgba(255,255,255,0.1)",
              border: `1px solid ${liked ? "rgba(236,72,153,0.5)" : "rgba(255,255,255,0.15)"}`,
              borderRadius: 8,
              width: 34,
              height: 34,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              fontSize: 15,
              transition: "all 0.2s ease",
              flexShrink: 0,
              transform: liked ? "scale(1.15)" : "scale(1)",
            }}
          >
            {liked ? "♥" : "♡"}
          </button>
        </div>

        {/* Resolution badge top-right */}
        <div
          style={{
            position: "absolute",
            top: 12,
            right: 12,
            background: "rgba(0,0,0,0.5)",
            backdropFilter: "blur(8px)",
            WebkitBackdropFilter: "blur(8px)",
            border: "1px solid rgba(255,255,255,0.12)",
            borderRadius: 6,
            padding: "2px 8px",
            fontSize: 10,
            fontWeight: 700,
            color: "rgba(255,255,255,0.8)",
            letterSpacing: "0.5px",
            opacity: 0,
            transition: "opacity 0.3s ease",
          }}
          className="card-resolution-badge"
        >
          {wallpaper.resolution.startsWith("51") ? "5K" : "4K"}
        </div>
      </div>

      <style>{`
        .wallpaper-card:hover .card-resolution-badge {
          opacity: 1 !important;
        }
      `}</style>
    </div>
  );
}
