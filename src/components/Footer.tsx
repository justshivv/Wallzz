export default function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid var(--border-subtle)",
        padding: "32px 24px",
        color: "var(--text-muted)",
        fontSize: 13,
        transition: "border-color 0.35s ease",
      }}
    >
      <div
        style={{
          maxWidth: 1400,
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 12,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span
            style={{
              background: "linear-gradient(135deg, #6366f1, #a855f7)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              fontWeight: 700,
            }}
          >
            ✦ Wallpix
          </span>
          <span>— Beautiful HD wallpapers, forever free.</span>
        </div>
        <div>Images via Unsplash · Built with Next.js</div>
      </div>
    </footer>
  );
}
