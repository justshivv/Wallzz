"use client";

import { useRef } from "react";
import { categories, Category } from "@/data/wallpapers";

interface CategoryFilterProps {
  active: Category;
  onChange: (cat: Category) => void;
  counts: Record<string, number>;
}

export default function CategoryFilter({ active, onChange, counts }: CategoryFilterProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <div
      style={{
        position: "sticky",
        top: 64,
        zIndex: 40,
        background: "rgba(8, 11, 20, 0.85)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        padding: "0 24px",
      }}
    >
      <div
        style={{ maxWidth: 1400, margin: "0 auto" }}
      >
        <div
          ref={scrollRef}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            overflowX: "auto",
            padding: "16px 0",
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
        >
          {categories.map((cat, i) => {
            const count = counts[cat.id] ?? 0;
            const isActive = active === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => onChange(cat.id)}
                className={`category-pill animate-fade-in${isActive ? " active" : ""}`}
                style={{
                  animationDelay: `${i * 50}ms`,
                  padding: "8px 18px",
                  fontSize: 13,
                  fontWeight: isActive ? 600 : 500,
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  border: "none",
                }}
              >
                <span style={{ fontSize: 14 }}>{cat.emoji}</span>
                {cat.label}
                <span
                  style={{
                    background: isActive ? "rgba(255,255,255,0.2)" : "rgba(255,255,255,0.06)",
                    borderRadius: 999,
                    padding: "1px 7px",
                    fontSize: 11,
                    fontWeight: 700,
                    minWidth: 22,
                    textAlign: "center",
                  }}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
