const ACCENTS = {
  laravel: "text-laravel border-laravel/30 bg-laravel/10",
  react: "text-react border-react/30 bg-react/10",
  amber: "text-amber border-amber/30 bg-amber/10",
  neutral: "text-muted border-border bg-panel-2",
};

/** Small pill used for technology names and skill tags. */
export default function Tag({ children, accent = "neutral" }) {
  return (
    <span
      className={`inline-flex items-center rounded-md border px-2.5 py-1 font-mono text-xs ${ACCENTS[accent]}`}
    >
      {children}
    </span>
  );
}
