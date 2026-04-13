"use client";

import { useState, useRef } from "react";
import { Wallpaper } from "@/data/wallpapers";

interface WallpaperCardProps {
  wallpaper: Wallpaper;
  onClick: () => void;
  index: number;
}

const HEIGHTS = [220, 295, 245, 330, 265, 310, 225, 285, 245, 270, 305, 225];

export default function WallpaperCard({ wallpaper, onClick, index }: WallpaperCardProps) {
  const [loaded, setLoaded] = useState(false);
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(wallpaper.likes);
  const cardRef = useRef<HTMLDivElement>(null);
  const height = HEIGHTS[index % HEIGHTS.length];

  /* ── 3D tilt on mouse move ── */
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;   // -0.5 → 0.5
    const y = (e.clientY - rect.top)  / rect.height - 0.5;
    el.style.transform = `perspective(900px) rotateX(${(-y * 10).toFixed(2)}deg) rotateY(${(x * 10).toFixed(2)}deg) translateY(-6px) scale(1.025)`;
    el.style.boxShadow = `${-x * 20}px ${-y * 20 + 28}px 60px rgba(0,0,0,0.45), 0 0 0 1px rgba(255,255,255,0.1)`;
  };

  const handleMouseLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px) scale(1)";
    el.style.boxShadow = "none";
  };

  const handleLike = (e: React.MouseEvent) => {
    e.stopPropagation();
    setLiked((l) => {
      setLikeCount((c) => (l ? c - 1 : c + 1));
      return !l;
    });
  };

  const resLabel = wallpaper.resolution.startsWith("51") ? "5K" : "4K";

  return (
    <div
      className="masonry-item animate-fade-up"
      style={{ animationDelay: `${Math.min(index * 55, 400)}ms` }}
    >
      <div
        ref={cardRef}
        className="wallpaper-card"
        onClick={onClick}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          height,
          transition: "transform 0.1s ease, box-shadow 0.25s ease",
        }}
      >
        {/* Skeleton */}
        {!loaded && (
          <div className="skeleton" style={{ position: "absolute", inset: 0, zIndex: 1 }} />
        )}

        {/* Color placeholder */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: wallpaper.color,
            opacity: loaded ? 0 : 1,
            transition: "opacity 0.5s ease",
          }}
        />

        {/* Image */}
        <img
          src={wallpaper.thumbUrl}
          alt={wallpaper.title}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          style={{ opacity: loaded ? 1 : 0, transition: "opacity 0.5s ease" }}
        />

        {/* Shine overlay on tilt */}
        <div
          className="card-shine"
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(135deg, rgba(255,255,255,0.06) 0%, transparent 60%)",
            opacity: 0,
            transition: "opacity 0.3s ease",
            pointerEvents: "none",
          }}
        />

        {/* Info overlay */}
        <div className="wallpaper-card-overlay">
          <div style={{ flex: 1 }}>
            <div
              style={{
                fontSize: 13,
                fontWeight: 700,
                color: "#fff",
                marginBottom: 3,
                textShadow: "0 1px 10px rgba(0,0,0,0.6)",
                letterSpacing: "-0.1px",
              }}
            >
              {wallpaper.title}
            </div>
            <div
              style={{
                fontSize: 11,
                color: "rgba(255,255,255,0.55)",
                display: "flex",
                alignItems: "center",
                gap: 6,
              }}
            >
              <span>{wallpaper.resolution}</span>
              <span style={{ opacity: 0.35 }}>·</span>
              <span>{(wallpaper.downloads / 1000).toFixed(1)}k</span>
            </div>
          </div>

          {/* Like button */}
          <button
            onClick={handleLike}
            style={{
              background: liked ? "rgba(236,72,153,0.25)" : "rgba(255,255,255,0.1)",
              border: `1px solid ${liked ? "rgba(236,72,153,0.6)" : "rgba(255,255,255,0.15)"}`,
              borderRadius: 10,
              width: 36,
              height: 36,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              transition: "all 0.25s cubic-bezier(0.34, 1.56, 0.64, 1)",
              flexShrink: 0,
              transform: liked ? "scale(1.18)" : "scale(1)",
              gap: 1,
            }}
          >
            <span style={{ fontSize: 13, lineHeight: 1, color: liked ? "#f472b6" : "#fff" }}>
              {liked ? "♥" : "♡"}
            </span>
            <span style={{ fontSize: 9, color: "rgba(255,255,255,0.6)", lineHeight: 1 }}>
              {likeCount >= 1000 ? `${(likeCount / 1000).toFixed(1)}k` : likeCount}
            </span>
          </button>
        </div>

        {/* Resolution badge */}
        <div
          className="card-res-badge"
          style={{
            position: "absolute",
            top: 12,
            left: 12,
            background: "rgba(0,0,0,0.45)",
            backdropFilter: "blur(10px)",
            WebkitBackdropFilter: "blur(10px)",
            border: "1px solid rgba(255,255,255,0.12)",
            borderRadius: 7,
            padding: "2px 9px",
            fontSize: 10,
            fontWeight: 800,
            color: "rgba(255,255,255,0.85)",
            letterSpacing: "0.8px",
            opacity: 0,
            transition: "opacity 0.25s ease, transform 0.25s ease",
            transform: "translateY(-4px)",
          }}
        >
          {resLabel}
        </div>

        {/* Category tag */}
        <div
          className="card-cat-badge"
          style={{
            position: "absolute",
            top: 12,
            right: 12,
            background: "linear-gradient(135deg, rgba(99,102,241,0.6), rgba(168,85,247,0.6))",
            backdropFilter: "blur(10px)",
            WebkitBackdropFilter: "blur(10px)",
            border: "1px solid rgba(255,255,255,0.15)",
            borderRadius: 7,
            padding: "2px 9px",
            fontSize: 10,
            fontWeight: 600,
            color: "#fff",
            letterSpacing: "0.5px",
            textTransform: "capitalize",
            opacity: 0,
            transition: "opacity 0.25s ease, transform 0.25s ease",
            transform: "translateY(-4px)",
          }}
        >
          {wallpaper.category}
        </div>
      </div>

      <style>{`
        .wallpaper-card:hover .card-res-badge,
        .wallpaper-card:hover .card-cat-badge {
          opacity: 1 !important;
          transform: translateY(0) !important;
        }
        .wallpaper-card:hover .card-shine {
          opacity: 1 !important;
        }
      `}</style>
    </div>
  );
}
