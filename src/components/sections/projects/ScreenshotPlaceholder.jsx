const ACCENT_HEX = {
  laravel: "#ff2d20",
  react: "#58c4dc",
  amber: "#f4b740",
};

/**
 * Placeholder screenshot rendered as a mini browser mockup with a
 * diagonal accent wash. Replace with a real <img> at the same 16:10
 * ratio once actual product screenshots are available.
 */
export default function ScreenshotPlaceholder({ label, accent = "react" }) {
  const hex = ACCENT_HEX[accent] ?? ACCENT_HEX.react;

  return (
    <div className="relative aspect-16/10 rounded-lg border border-border bg-panel-2 overflow-hidden">
      <div
        className="absolute inset-0 opacity-20"
        style={{
          background: `linear-gradient(135deg, ${hex} 0%, transparent 60%)`,
        }}
      />
      <div className="absolute top-0 inset-x-0 h-6 bg-ink/60 flex items-center gap-1.5 px-3">
        <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
        <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
        <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
      </div>
      <div className="absolute inset-0 flex items-center justify-center pt-6">
        <span className="font-mono text-xs text-muted text-center px-4">
          {label}
        </span>
      </div>
    </div>
  );
}
