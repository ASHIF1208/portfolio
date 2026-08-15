import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { profile } from "../../data/profile";
import { useActiveSection } from "../../hooks/useActiveSection";
import Button from "../ui/Button";

const NAV_ITEMS = [
  { id: "about", label: "about.jsx" },
  { id: "skills", label: "skills.json" },
  { id: "experience", label: "experience.log" },
  { id: "projects", label: "projects/" },
  { id: "highlights", label: "highlights.md" },
  { id: "contact", label: "contact.sh" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const activeId = useActiveSection(NAV_ITEMS.map((item) => item.id));

  const handleNavClick = () => setOpen(false);

  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-border bg-ink/85 backdrop-blur-md">
      <nav className="mx-auto max-w-6xl px-5 sm:px-8 h-16 flex items-center justify-between">
        <a
          href="#hero"
          className="font-mono text-sm text-text hover:text-react transition-colors"
        >
          <span className="text-laravel">&lt;</span>
          {profile.name}
          <span className="text-laravel">/&gt;</span>
        </a>

        {/* Desktop nav — rendered as editor tabs */}
        <ul className="hidden lg:flex items-center gap-1 font-mono text-xs">
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={`block rounded-md px-3 py-1.5 border transition-colors ${
                  activeId === item.id
                    ? "border-border bg-panel-2 text-react"
                    : "border-transparent text-muted hover:text-text"
                }`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden lg:block">
          <Button href="#contact" variant="primary" className="text-xs">
            Let&rsquo;s talk
          </Button>
        </div>

        <button
          aria-label={open ? "Close menu" : "Open menu"}
          className="lg:hidden text-text p-2"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <FiX size={22} /> : <FiMenu size={22} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <ul className="lg:hidden border-t border-border bg-ink px-5 py-4 space-y-1 font-mono text-sm">
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={handleNavClick}
                className={`block rounded-md px-3 py-2 ${
                  activeId === item.id ? "text-react" : "text-muted"
                }`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
