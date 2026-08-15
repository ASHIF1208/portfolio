import { motion } from "framer-motion";
import { profile } from "../../data/profile";
import SectionEyebrow from "../ui/SectionEyebrow";

const FACTS = [
  { label: "Based in", value: profile.location },
  { label: "Experience", value: `${profile.yearsExperience} years` },
  { label: "Focus", value: "PHP Laravel & React.js" },
  { label: "Status", value: profile.availability },
];

export default function About() {
  return (
    <section id="about" className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 grid lg:grid-cols-[1.2fr_1fr] gap-14">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <SectionEyebrow path="about.jsx" />
          <h2 className="text-3xl sm:text-4xl font-semibold text-text mb-6">
            About me
          </h2>
          <p className="text-muted text-lg leading-relaxed">
            {profile.summary}
          </p>
          <p className="mt-5 text-muted leading-relaxed">
            I enjoy working across the full development lifecycle—from designing database structures and developing backend APIs to building responsive frontend interfaces. I focus on writing clean code, solving real-world problems, and creating applications that provide a reliable and seamless user experience.
          </p>
          <p className="mt-5 text-muted leading-relaxed">
            I'm passionate about continuously improving my skills, exploring modern technologies, and building software that is efficient, scalable, and easy to maintain.
          </p>
        </motion.div>

        <motion.dl
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-2 gap-4 content-start"
        >
          {FACTS.map((fact) => (
            <div
              key={fact.label}
              className="rounded-lg border border-border bg-panel p-5"
            >
              <dt className="font-mono text-xs text-react mb-2">
                {fact.label}
              </dt>
              <dd className="text-sm text-text leading-snug">
                {fact.value}
              </dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
