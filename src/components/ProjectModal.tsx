import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "../animations/motion";
import type { Project } from "../types";
import { CloseIcon } from "./icons";

interface Props {
  project: Project;
  open: boolean;
  onClose: () => void;
}

export default function ProjectModal({ project, open, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const { detail } = project;
  const titleId = `modal-title-${project.id}`;

  useEffect(() => {
    const dialog = ref.current;
    if (open && dialog && !dialog.open) {
      dialog.classList.remove("is-closing");
      dialog.showModal();
    }
  }, [open]);

  const requestClose = () => {
  const dialog = ref.current;
  if (!dialog || !dialog.open || dialog.classList.contains("is-closing")) return;
  if (prefersReducedMotion()) {
    dialog.close();
    return;
  }
  dialog.classList.add("is-closing");
  const finish = (e: AnimationEvent) => {
    if (e.target !== dialog || e.animationName !== "modal-out") return;
    dialog.removeEventListener("animationend", finish);
    dialog.close(); // is-closing sengaja dibiarkan, dilepas saat modal dibuka lagi
  };
  dialog.addEventListener("animationend", finish);
};
  return (
    <dialog
      ref={ref}
      className="project-modal"
      aria-labelledby={titleId}
      onCancel={(e) => {
        e.preventDefault(); // Esc: tutup lewat animasi
        requestClose();
      }}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) requestClose(); // klik di luar kotak
      }}
    >
      <button type="button" className="modal-close" aria-label="Close dialog" onClick={requestClose}>
        <CloseIcon />
      </button>

      <img
        className="modal-banner"
        src={project.banner}
        width={1200}
        height={525}
        loading="lazy"
        alt=""
      />

      <div className="modal-body">
        <h3 id={titleId}>{detail.title}</h3>
        <dl className="modal-facts">
          <div>
            <dt>Responsibilities</dt>
            <dd>{detail.responsibilities}</dd>
          </div>
          <div>
            <dt>Tech stack</dt>
            <dd>
              <ul className="tags">
                {detail.techStack.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
            </dd>
          </div>
        </dl>
        <div className="modal-actions">
          <button type="button" className="modal-button" onClick={requestClose}>
            Close
          </button>
          <a
            className="modal-button modal-button--outline"
            href={detail.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            View on GitHub
          </a>
        </div>
      </div>
    </dialog>
  );
}