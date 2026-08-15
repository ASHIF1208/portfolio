import { motion } from "framer-motion";
import { skillGroups } from "../../data/skills";
import SectionEyebrow from "../ui/SectionEyebrow";
import EditorWindow from "../ui/EditorWindow";

export default function Skills() {
  return (
    <section id="skills" className="py-24 sm:py-32 bg-panel/40">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionEyebrow path="skills.json" />
        <h2 className="text-3xl sm:text-4xl font-semibold text-text mb-4">
          Skills &amp; tools
        </h2>
        <p className="text-muted max-w-2xl mb-14">
          Grouped the way I actually reach for them on a project — backend
          first, then the interface layer, then the infrastructure that
          keeps it all running.
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          {skillGroups.map((group, i) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <EditorWindow fileName={group.file}>
                <h3 className="font-mono text-xs text-muted mb-5 uppercase tracking-wide">
                  {group.label}
                </h3>
                <ul className="space-y-4">
                  {group.items.map((skill) => (
                    <li key={skill.name}>
                      <div className="flex justify-between text-sm mb-1.5">
                        <span className="text-text">{skill.name}</span>
                        <span className="font-mono text-xs text-muted">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="h-1.5 rounded-full bg-panel-2 overflow-hidden">
                        <motion.div
                          className="h-full rounded-full bg-gradient-to-r from-react to-laravel"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8, ease: "easeOut" }}
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              </EditorWindow>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
