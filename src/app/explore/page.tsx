"use client";

import { useState, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { wallpapers, categories, Category, Wallpaper } from "@/data/wallpapers";
import Navbar from "@/components/Navbar";
import CategoryFilter from "@/components/CategoryFilter";
import WallpaperGrid from "@/components/WallpaperGrid";
import PreviewModal from "@/components/PreviewModal";
import Footer from "@/components/Footer";

function ExploreContent() {
  const searchParams = useSearchParams();
  const catParam = searchParams.get("category") as Category | null;
  const validCat = catParam && categories.some((c) => c.id === catParam) ? catParam : "all";

  const [search,         setSearch]         = useState("");
  const [activeCategory, setActiveCategory] = useState<Category>(validCat);
  const [selected,       setSelected]       = useState<Wallpaper | null>(null);

  const counts = useMemo(() => {
    const result: Record<string, number> = { all: wallpapers.length };
    for (const cat of categories.slice(1)) {
      result[cat.id] = wallpapers.filter((w) => w.category === cat.id).length;
    }
    return result;
  }, []);

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return wallpapers.filter((w) => {
      const matchCat = activeCategory === "all" || w.category === activeCategory;
      if (!matchCat) return false;
      if (!q) return true;
      return (
        w.title.toLowerCase().includes(q) ||
        w.author.toLowerCase().includes(q) ||
        w.tags.some((t) => t.includes(q)) ||
        w.category.includes(q)
      );
    });
  }, [search, activeCategory]);

  return (
    <>
      {/* Page header */}
      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "52px 24px 0" }}>
        <div className="animate-fade-up">
          <div className="page-eyebrow">Browse All</div>
          <h1 className="page-title">Explore Wallpapers</h1>
          <p className="page-subtitle">
            {wallpapers.length}+ high-resolution wallpapers across every style and mood.
          </p>

          {/* Search bar */}
          <div style={{ position: "relative", maxWidth: 500, marginTop: 24 }}>
            <Search
              size={15}
              strokeWidth={2}
              style={{
                position: "absolute",
                left: 14,
                top: "50%",
                transform: "translateY(-50%)",
                color: "var(--text-muted)",
                pointerEvents: "none",
              }}
            />
            <input
              className="search-input"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search wallpapers, tags, authors…"
              style={{ width: "100%", padding: "11px 16px 11px 42px", fontSize: 14 }}
            />
          </div>
        </div>
      </div>

      <CategoryFilter active={activeCategory} onChange={setActiveCategory} counts={counts} />
      <WallpaperGrid wallpapers={filtered} onSelect={setSelected} />

      {selected && <PreviewModal wallpaper={selected} onClose={() => setSelected(null)} />}
    </>
  );
}

export default function ExplorePage() {
  return (
    <>
      <Navbar />
      <main style={{ minHeight: "100vh", paddingTop: 64 }}>
        <Suspense>
          <ExploreContent />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
