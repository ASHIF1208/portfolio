import { motion } from "framer-motion";
import { highlights } from "../../data/highlights";
import SectionEyebrow from "../ui/SectionEyebrow";

export default function Highlights() {
  return (
    <section id="highlights" className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionEyebrow path="highlights.md" />
        <h2 className="text-3xl sm:text-4xl font-semibold text-text mb-14">
          Career highlights
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {highlights.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="rounded-xl border border-border bg-panel p-6 hover:border-react/40 transition-colors"
              >
                <Icon className="text-react mb-4" size={22} />
                <p className="text-2xl font-semibold text-text mb-1">
                  {item.stat}
                </p>
                <p className="font-mono text-xs text-muted mb-3">
                  {item.label}
                </p>
                <p className="text-sm text-muted leading-relaxed">
                  {item.detail}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
