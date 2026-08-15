import { motion } from "framer-motion";
import { FiGithub, FiExternalLink } from "react-icons/fi";
import EditorWindow from "../../ui/EditorWindow";
import Tag from "../../ui/Tag";
import ScreenshotPlaceholder from "./ScreenshotPlaceholder";

export default function ProjectCard({ project, reversed = false, index = 0 }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: 0.05 * index }}
      className={`grid lg:grid-cols-2 gap-10 items-start ${
        reversed ? "lg:[&>*:first-child]:order-2" : ""
      }`}
    >
      {/* Screenshots */}
      <div className="grid grid-cols-2 gap-3">
        {project.screenshots.map((shot) => (
          <ScreenshotPlaceholder
            key={shot.label}
            label={shot.label}
            accent={shot.accent}
          />
        ))}
      </div>

      {/* Details */}
      <EditorWindow fileName={project.file}>
        <p className="font-mono text-xs text-react mb-1">
          {project.tagline}
        </p>
        <h3 className="text-2xl font-semibold text-text mb-4">
          {project.name}
        </h3>

        <p className="text-muted leading-relaxed mb-5">
          {project.description}
        </p>

        <h4 className="font-mono text-xs text-muted uppercase tracking-wide mb-2.5">
          Key features
        </h4>
        <ul className="space-y-2 mb-6">
          {project.features.map((feature, idx) => (
            <li
              key={idx}
              className="flex gap-2.5 text-sm text-text/90 leading-relaxed"
            >
              <span className="text-amber font-mono shrink-0">·</span>
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-2 mb-6">
          {project.technologies.map((tech) => (
            <Tag key={tech} accent="neutral">
              {tech}
            </Tag>
          ))}
        </div>

        <div className="flex flex-wrap gap-4">
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm text-text hover:text-react transition-colors"
          >
            <FiGithub /> Source code
          </a>
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm text-text hover:text-react transition-colors"
            >
              <FiExternalLink /> Live demo
            </a>
          )}
        </div>
      </EditorWindow>
    </motion.article>
  );
}
