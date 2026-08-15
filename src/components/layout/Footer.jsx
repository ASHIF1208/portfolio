import { FiGithub, FiLinkedin, FiTwitter } from "react-icons/fi";
import { profile } from "../../data/profile";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-panel">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
        <p className="font-mono text-xs text-muted">
          <span className="text-react">$</span> echo &ldquo;Built by {profile.name}
          &nbsp;&copy;&nbsp;{year}&rdquo;
        </p>

        <div className="flex items-center gap-4 text-muted">
          <a
            href={profile.socials.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="hover:text-react transition-colors"
          >
            <FiGithub size={18} />
          </a>
          <a
            href={profile.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="hover:text-react transition-colors"
          >
            <FiLinkedin size={18} />
          </a>
          <a
            href={profile.socials.twitter}
            target="_blank"
            rel="noreferrer"
            aria-label="Twitter"
            className="hover:text-react transition-colors"
          >
            <FiTwitter size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
