import { motion } from "framer-motion";
import { experience } from "../../data/experience";
import SectionEyebrow from "../ui/SectionEyebrow";
import Tag from "../ui/Tag";

export default function Experience() {
  const timeline = [...experience].reverse();

  return (
    <section id="experience" className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionEyebrow path="experience.log" />
        <h2 className="text-3xl sm:text-4xl font-semibold text-text mb-14">
          Experience
        </h2>

        <ol className="relative border-l border-border ml-3">
          {timeline.map((job, i) => (
            <motion.li
              key={job.id}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="mb-14 last:mb-0 pl-8 relative"
            >
              <span className="absolute -left-[9px] top-1.5 h-4 w-4 rounded-full bg-ink border-2 border-laravel" />

              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 mb-1">
                <h3 className="text-xl font-semibold text-text">
                  {job.role} <span className="text-muted">·</span>{" "}
                  <span className="text-react">{job.company}</span>
                </h3>
                <span className="font-mono text-xs text-muted">
                  {job.period}
                </span>
              </div>
              <p className="font-mono text-xs text-muted mb-4">
                {job.location} — {job.duration}
              </p>

              <p className="text-muted mb-4 max-w-3xl leading-relaxed">
                {job.summary}
              </p>

              <ul className="space-y-2 mb-5">
                {job.highlights.map((point, idx) => (
                  <li
                    key={idx}
                    className="flex gap-3 text-sm text-text/90 leading-relaxed"
                  >
                    <span className="text-laravel font-mono shrink-0">▸</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2">
                {job.stack.map((tech) => (
                  <Tag key={tech} accent="neutral">
                    {tech}
                  </Tag>
                ))}
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
