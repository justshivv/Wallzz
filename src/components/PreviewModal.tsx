"use client";

import { useEffect, useState } from "react";
import { Wallpaper } from "@/data/wallpapers";

interface PreviewModalProps {
  wallpaper: Wallpaper;
  onClose: () => void;
}

export default function PreviewModal({ wallpaper, onClose }: PreviewModalProps) {
  const [loaded, setLoaded] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  // Close on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const handleDownload = async () => {
    if (downloading) return;
    setDownloading(true);
    try {
      const response = await fetch(wallpaper.imageUrl);
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${wallpaper.title.replace(/\s+/g, "-").toLowerCase()}-wallpix.jpg`;
      a.click();
      URL.revokeObjectURL(url);
      setDownloaded(true);
      setTimeout(() => setDownloaded(false), 3000);
    } catch {
      // Fallback: open in new tab
      window.open(wallpaper.imageUrl, "_blank");
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
        style={{ maxHeight: "90vh" }}
      >
        {/* Image area */}
        <div
          style={{
            position: "relative",
            flex: "1 1 auto",
            minHeight: 0,
            overflow: "hidden",
            background: wallpaper.color,
          }}
        >
          {/* Skeleton */}
          {!loaded && (
            <div className="skeleton" style={{ position: "absolute", inset: 0 }} />
          )}

          <img
            src={wallpaper.imageUrl}
            alt={wallpaper.title}
            onLoad={() => setLoaded(true)}
            style={{
              width: "100%",
              maxHeight: "60vh",
              objectFit: "cover",
              display: "block",
              opacity: loaded ? 1 : 0,
              transition: "opacity 0.5s ease",
            }}
          />

          {/* Close btn */}
          <button
            onClick={onClose}
            style={{
              position: "absolute",
              top: 16,
              right: 16,
              width: 36,
              height: 36,
              borderRadius: "50%",
              background: "rgba(0,0,0,0.5)",
              backdropFilter: "blur(8px)",
              WebkitBackdropFilter: "blur(8px)",
              border: "1px solid rgba(255,255,255,0.15)",
              color: "#fff",
              cursor: "pointer",
              fontSize: 18,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "all 0.2s ease",
              lineHeight: 1,
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = "rgba(0,0,0,0.8)";
              (e.currentTarget as HTMLButtonElement).style.transform = "scale(1.1)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = "rgba(0,0,0,0.5)";
              (e.currentTarget as HTMLButtonElement).style.transform = "scale(1)";
            }}
          >
            ✕
          </button>

          {/* Resolution badge */}
          <div
            style={{
              position: "absolute",
              top: 16,
              left: 16,
              background: "rgba(0,0,0,0.5)",
              backdropFilter: "blur(8px)",
              WebkitBackdropFilter: "blur(8px)",
              border: "1px solid rgba(255,255,255,0.12)",
              borderRadius: 8,
              padding: "4px 12px",
              fontSize: 12,
              fontWeight: 700,
              color: "rgba(255,255,255,0.9)",
              letterSpacing: "0.5px",
            }}
          >
            {wallpaper.resolution}
          </div>
        </div>

        {/* Info area — liquid glass bar */}
        <div
          style={{
            padding: "20px 28px 24px",
            display: "flex",
            alignItems: "flex-start",
            gap: 16,
            flexWrap: "wrap",
            borderTop: "1px solid transparent",
            backgroundImage: `
              linear-gradient(var(--lg-fill-heavy), var(--lg-fill-heavy)),
              linear-gradient(90deg, rgba(255,255,255,0.2), rgba(168,85,247,0.15), rgba(99,102,241,0.1), rgba(255,255,255,0.18))
            `,
            backgroundOrigin: "padding-box, border-box",
            backgroundClip: "padding-box, border-box",
          }}
        >
          {/* Left: title + meta */}
          <div style={{ flex: 1, minWidth: 200 }}>
            <h2
              style={{
                fontSize: 20,
                fontWeight: 700,
                color: "var(--text-primary)",
                marginBottom: 6,
                letterSpacing: "-0.3px",
              }}
            >
              {wallpaper.title}
            </h2>
            <div
              style={{
                fontSize: 13,
                color: "var(--text-muted)",
                marginBottom: 14,
              }}
            >
              by <span style={{ color: "var(--text-secondary)" }}>{wallpaper.author}</span>
            </div>

            {/* Tags */}
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              {wallpaper.tags.map((tag) => (
                <span
                  key={tag}
                  style={{
                    padding: "3px 10px",
                    borderRadius: 999,
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    fontSize: 11,
                    color: "var(--text-muted)",
                  }}
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* Center: stats */}
          <div
            style={{
              display: "flex",
              gap: 20,
              alignItems: "center",
              flexShrink: 0,
            }}
          >
            {[
              { icon: "↓", value: `${(wallpaper.downloads / 1000).toFixed(1)}k`, label: "Downloads" },
              { icon: "♥", value: wallpaper.likes.toLocaleString(), label: "Likes" },
            ].map((stat) => (
              <div key={stat.label} style={{ textAlign: "center" }}>
                <div
                  style={{
                    fontSize: 18,
                    fontWeight: 700,
                    color: "var(--text-primary)",
                    lineHeight: 1.2,
                  }}
                >
                  <span style={{ color: "var(--accent)", marginRight: 4, fontSize: 14 }}>
                    {stat.icon}
                  </span>
                  {stat.value}
                </div>
                <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 2 }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          {/* Right: download CTA */}
          <div style={{ display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
            <button
              onClick={handleDownload}
              className="btn-download"
              style={{
                padding: "12px 28px",
                fontSize: 14,
                display: "flex",
                alignItems: "center",
                gap: 8,
                minWidth: 160,
                justifyContent: "center",
              }}
            >
              {downloading ? (
                <>
                  <span
                    style={{
                      width: 14,
                      height: 14,
                      border: "2px solid rgba(255,255,255,0.3)",
                      borderTopColor: "#fff",
                      borderRadius: "50%",
                      display: "inline-block",
                      animation: "spin-slow 0.8s linear infinite",
                    }}
                  />
                  Downloading…
                </>
              ) : downloaded ? (
                <>✓ Downloaded!</>
              ) : (
                <span className="btn-dl-text">↓ Download Free</span>
              )}
            </button>

            {/* Copy link */}
            <button
              onClick={() => {
                navigator.clipboard?.writeText(wallpaper.imageUrl);
              }}
              style={{
                width: 44,
                height: 44,
                borderRadius: 12,
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.1)",
                color: "var(--text-secondary)",
                cursor: "pointer",
                fontSize: 16,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "all 0.2s ease",
              }}
              title="Copy image URL"
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.1)";
                (e.currentTarget as HTMLButtonElement).style.color = "var(--text-primary)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.06)";
                (e.currentTarget as HTMLButtonElement).style.color = "var(--text-secondary)";
              }}
            >
              ⎘
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
