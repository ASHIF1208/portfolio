import { projects } from "../../data/projects";
import SectionEyebrow from "../ui/SectionEyebrow";
import ProjectCard from "./projects/ProjectCard";

export default function Projects() {
  return (
    <section id="projects" className="py-24 sm:py-32 bg-panel/40">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionEyebrow path="projects/" />
        <h2 className="text-3xl sm:text-4xl font-semibold text-text mb-4">
          Featured projects
        </h2>
        <p className="text-muted max-w-2xl mb-16">
          A collection of production-oriented systems I've designed and developed, covering e-commerce platforms, domain-specific inventory solutions, and internal business tools built to solve real-world operational challenges.
        </p>

        <div className="space-y-24">
          {projects.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              reversed={i % 2 === 1}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
