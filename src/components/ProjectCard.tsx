import { useState, type CSSProperties } from "react";
import { useInView } from "../hooks/useInView";
import type { Project } from "../types";
import ProjectModal from "./ProjectModal";
import Reveal from "./Reveal";

export default function ProjectCard({ project }: { project: Project }) {
  const [open, setOpen] = useState(false);
  const { ref: galleryRef, fadeClass } = useInView<HTMLDivElement>();

  const style = {
    "--status-color": project.statusColor,
    ...(project.labelY && { "--label-y": project.labelY }),
    ...(project.titleSize && { "--title-size": project.titleSize }),
  } as CSSProperties;

  return (
    <Reveal as="article" className="project" style={style}>
      <img
        className="project-image"
        src={project.banner}
        width={1920}
        height={1080}
        loading="lazy"
        alt=""
      />

      <div className="project-text">
        <p className="project-status">{project.status}</p>
        <div className="project-body">
          <p className="project-label">
            <span className="project-year">{project.year}</span>
            <span className="project-org">{project.org}</span>
          </p>
          <h3 className="project-title">
            {project.title.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </h3>
          <p className="project-summary">{project.summary}</p>
          <button
            className="project-button"
            type="button"
            aria-label={`View details: ${project.detail.title}`}
            onClick={() => setOpen(true)}
          >
            View detail
          </button>
        </div>
      </div>

      {project.gallery && (
        <div className={`project-gallery ${fadeClass}`} ref={galleryRef}>
          <img
            className="project-shot project-shot--back"
            src={project.gallery.back.src}
            alt={project.gallery.back.alt}
            width={800}
            height={890}
            loading="lazy"
          />
          <img
            className="project-shot project-shot--front"
            src={project.gallery.front.src}
            alt={project.gallery.front.alt}
            width={800}
            height={890}
            loading="lazy"
          />
        </div>
      )}

      <ProjectModal project={project} open={open} onClose={() => setOpen(false)} />
    </Reveal>
  );
}