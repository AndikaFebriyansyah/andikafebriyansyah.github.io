import { projects } from "../data/projects";
import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";
import Section from "./Section";

export default function Projects() {
  return (
    <Section id="projects" title="Projects">
      <Reveal as="p" className="mx-auto mb-12 max-w-[60ch] text-center text-2xl text-white">
        Portfolio from Competition, Work, Coursework and Research
      </Reveal>
      <div className="grid gap-14">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </Section>
  );
}
