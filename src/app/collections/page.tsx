"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, X } from "lucide-react";
import { wallpapers, categories, Wallpaper } from "@/data/wallpapers";
import Navbar from "@/components/Navbar";
import WallpaperGrid from "@/components/WallpaperGrid";
import PreviewModal from "@/components/PreviewModal";
import Footer from "@/components/Footer";

const COLLECTIONS = categories.slice(1).map((cat) => {
  const items = wallpapers.filter((w) => w.category === cat.id);
  return {
    ...cat,
    count: items.length,
    items,
    previews: items.slice(0, 4).map((w) => w.thumbUrl),
    totalDownloads: items.reduce((sum, w) => sum + w.downloads, 0),
    color: items[0]?.color ?? "#111",
  };
});

export default function CollectionsPage() {
  const [expanded,  setExpanded]  = useState<string | null>(null);
  const [selected,  setSelected]  = useState<Wallpaper | null>(null);

  const expandedCol = COLLECTIONS.find((c) => c.id === expanded);

  return (
    <>
      <Navbar />
      <main style={{ minHeight: "100vh", paddingTop: 64 }}>
        {/* Header */}
        <div style={{ maxWidth: 1400, margin: "0 auto", padding: "52px 24px 0" }}>
          <div className="animate-fade-up">
            <div className="page-eyebrow">Browse By Theme</div>
            <h1 className="page-title">Collections</h1>
            <p className="page-subtitle">
              Curated sets of wallpapers, organized by mood and theme.
            </p>
          </div>
        </div>

        {/* Collection cards */}
        <div style={{ maxWidth: 1400, margin: "0 auto", padding: "40px 24px 0" }}>
          <div className="collections-grid">
            {COLLECTIONS.map((col, i) => (
              <button
                key={col.id}
                className="collection-card animate-fade-up"
                style={{ animationDelay: `${i * 70}ms` }}
                onClick={() => setExpanded(expanded === col.id ? null : col.id)}
              >
                {/* Image mosaic */}
                <div className="collection-mosaic">
                  {col.previews.map((url, j) => (
                    <img
                      key={j}
                      src={url}
                      alt=""
                      className={`collection-mosaic-img${j === 0 ? " main" : ""}`}
                    />
                  ))}
                  <div className="collection-mosaic-overlay" />
                </div>

                {/* Info row */}
                <div className="collection-info">
                  <span style={{ fontSize: 26, lineHeight: 1 }}>{col.emoji}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, fontSize: 15, color: "var(--text-primary)", marginBottom: 2 }}>
                      {col.label}
                    </div>
                    <div style={{ fontSize: 12, color: "var(--text-muted)" }}>
                      {col.count} wallpapers · {(col.totalDownloads / 1000).toFixed(0)}k downloads
                    </div>
                  </div>
                  <ArrowRight
                    size={16}
                    strokeWidth={2}
                    style={{
                      color: "var(--text-muted)",
                      transition: "transform 0.22s ease, color 0.22s ease",
                      transform: expanded === col.id ? "rotate(90deg)" : "none",
                    }}
                  />
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Expanded collection wallpapers */}
        {expandedCol && (
          <div className="collection-expanded animate-fade-up">
            <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 24px" }}>
              <div className="collection-expanded-header">
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ fontSize: 22 }}>{expandedCol.emoji}</span>
                  <div>
                    <h2 style={{ fontSize: 18, fontWeight: 700, color: "var(--text-primary)", margin: 0 }}>
                      {expandedCol.label}
                    </h2>
                    <p style={{ fontSize: 12, color: "var(--text-muted)", margin: 0 }}>
                      {expandedCol.count} wallpapers
                    </p>
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <Link
                    href={`/explore?category=${expandedCol.id}`}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 6,
                      fontSize: 13,
                      fontWeight: 600,
                      color: "var(--accent)",
                      textDecoration: "none",
                    }}
                  >
                    View all <ArrowRight size={13} />
                  </Link>
                  <button
                    onClick={() => setExpanded(null)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      width: 30,
                      height: 30,
                      borderRadius: 8,
                      border: "1px solid var(--border-subtle)",
                      background: "transparent",
                      color: "var(--text-muted)",
                      cursor: "pointer",
                    }}
                  >
                    <X size={14} />
                  </button>
                </div>
              </div>
            </div>
            <WallpaperGrid wallpapers={expandedCol.items} onSelect={setSelected} />
          </div>
        )}
      </main>
      <Footer />

      {selected && <PreviewModal wallpaper={selected} onClose={() => setSelected(null)} />}
    </>
  );
}
