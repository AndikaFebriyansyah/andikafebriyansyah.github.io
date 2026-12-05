import { projects } from "../data/projects";
import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Projects() {
  return (
    <section id="projects" className="sec">
      <div className="container">
        <SectionHeading text="Projects" className="projects-title" typewriter />
        <Reveal as="p" className="projects-lead">
          Portfolio from Competition, Work, Coursework and Research
        </Reveal>

        <div className="project-list">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}