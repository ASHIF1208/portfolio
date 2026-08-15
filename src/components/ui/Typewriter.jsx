import { useEffect, useState } from "react";

/**
 * Cycles through `words`, typing and deleting each one, terminal-style.
 * Respects prefers-reduced-motion by simply showing the first word.
 */
export default function Typewriter({ words, typingSpeed = 70, pause = 1400 }) {
  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState(prefersReducedMotion ? words[0] : "");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const current = words[wordIndex % words.length];
    let timeout;

    if (!deleting && text === current) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text === "") {
      setDeleting(false);
      setWordIndex((i) => i + 1);
    } else {
      timeout = setTimeout(() => {
        setText((t) =>
          deleting ? t.slice(0, -1) : current.slice(0, t.length + 1)
        );
      }, deleting ? typingSpeed / 2 : typingSpeed);
    }

    return () => clearTimeout(timeout);
  }, [text, deleting, wordIndex, words, typingSpeed, pause, prefersReducedMotion]);

  return (
    <span>
      {text}
      <span className="inline-block w-[2px] h-[1em] bg-react ml-1 align-middle animate-pulse" />
    </span>
  );
}
