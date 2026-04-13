"use client";

import { useRef, useEffect, useState } from "react";
import { categories, Category } from "@/data/wallpapers";

interface CategoryFilterProps {
  active: Category;
  onChange: (cat: Category) => void;
  counts: Record<string, number>;
}

export default function CategoryFilter({ active, onChange, counts }: CategoryFilterProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft,  setCanScrollLeft]  = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const syncScrollState = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 8);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 8);
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    // Check overflow after paint
    const raf = requestAnimationFrame(syncScrollState);
    el.addEventListener("scroll", syncScrollState, { passive: true });
    const ro = new ResizeObserver(syncScrollState);
    ro.observe(el);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("scroll", syncScrollState);
      ro.disconnect();
    };
  }, []);

  const addRipple = (e: React.MouseEvent<HTMLButtonElement>) => {
    const btn = e.currentTarget;
    const rect = btn.getBoundingClientRect();
    const ripple = document.createElement("span");
    ripple.className = "pill-ripple";
    ripple.style.left = `${e.clientX - rect.left}px`;
    ripple.style.top  = `${e.clientY - rect.top}px`;
    btn.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  };

  return (
    <div className="category-bar">
      <div className="category-bar-inner">

        {/* Left fade indicator */}
        <div
          className="pill-fade pill-fade-left"
          style={{ opacity: canScrollLeft ? 1 : 0 }}
          aria-hidden="true"
        />

        {/* Pill scroll track */}
        <div ref={scrollRef} className="pill-scroll-track">
          {/* Left spacer so pills don't sit behind the fade */}
          <span className="pill-spacer" aria-hidden="true" />

          {categories.map((cat, i) => {
            const count = counts[cat.id] ?? 0;
            const isActive = active === cat.id;
            return (
              <button
                key={cat.id}
                onClick={(e) => { addRipple(e); onChange(cat.id); }}
                className={`category-pill animate-fade-in${isActive ? " active" : ""}`}
                style={{ animationDelay: `${i * 45}ms` }}
              >
                <span className="pill-emoji">{cat.emoji}</span>
                <span className="pill-label">{cat.label}</span>
                <span className={`pill-count${isActive ? " active" : ""}`}>
                  {count}
                </span>
              </button>
            );
          })}

          {/* Right spacer */}
          <span className="pill-spacer" aria-hidden="true" />
        </div>

        {/* Right fade indicator */}
        <div
          className="pill-fade pill-fade-right"
          style={{ opacity: canScrollRight ? 1 : 0 }}
          aria-hidden="true"
        />
      </div>
    </div>
  );
}
