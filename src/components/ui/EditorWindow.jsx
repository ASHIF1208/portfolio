/**
 * EditorWindow — the site's signature visual motif.
 * Renders a mac-style editor/terminal chrome (dots + tab) around any
 * children, tying the whole design language back to a code editor.
 */
export default function EditorWindow({
  fileName = "index.jsx",
  dotless = false,
  className = "",
  children,
}) {
  return (
    <div
      className={`rounded-xl border border-border bg-panel shadow-2xl shadow-black/40 overflow-hidden ${className}`}
    >
      <div className="flex items-center gap-2 bg-panel-2 px-4 py-2.5 border-b border-border">
        {!dotless && (
          <div className="flex gap-1.5 shrink-0">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" />
          </div>
        )}
        <span className="ml-1 font-mono text-xs text-muted truncate">
          {fileName}
        </span>
      </div>
      <div className="p-5 sm:p-6">{children}</div>
    </div>
  );
}
