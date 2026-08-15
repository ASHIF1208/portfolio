/**
 * SectionEyebrow — small label above a section heading, styled like a
 * source-file comment (e.g. `// about.jsx`). Reinforces the editor motif
 * without resorting to arbitrary numbering on non-sequential content.
 */
export default function SectionEyebrow({ path }) {
  return (
    <p className="font-mono text-sm text-react mb-3">
      <span className="text-muted">// </span>
      {path}
    </p>
  );
}
