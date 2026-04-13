"use client";

import { useState, useMemo } from "react";
import { wallpapers, categories, Category, Wallpaper } from "@/data/wallpapers";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CategoryFilter from "@/components/CategoryFilter";
import WallpaperGrid from "@/components/WallpaperGrid";
import PreviewModal from "@/components/PreviewModal";
import Footer from "@/components/Footer";

export default function Home() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<Category>("all");
  const [selected, setSelected] = useState<Wallpaper | null>(null);

  // Category counts
  const counts = useMemo(() => {
    const result: Record<string, number> = { all: wallpapers.length };
    for (const cat of categories.slice(1)) {
      result[cat.id] = wallpapers.filter((w) => w.category === cat.id).length;
    }
    return result;
  }, []);

  // Filtered wallpapers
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
      <Navbar />

      <main style={{ minHeight: "100vh" }}>
        <Hero
          searchQuery={search}
          onSearchChange={(q) => {
            setSearch(q);
            if (q.length === 1) {
              document
                .getElementById("gallery-section")
                ?.scrollIntoView({ behavior: "smooth", block: "start" });
            }
          }}
          totalCount={wallpapers.length}
        />

        <div id="gallery-section">
          <CategoryFilter
            active={activeCategory}
            onChange={setActiveCategory}
            counts={counts}
          />

          <WallpaperGrid wallpapers={filtered} onSelect={setSelected} />
        </div>
      </main>

      <Footer />

      {/* Modal */}
      {selected && (
        <PreviewModal
          wallpaper={selected}
          onClose={() => setSelected(null)}
        />
      )}
    </>
  );
}
