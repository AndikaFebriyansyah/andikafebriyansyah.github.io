import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "../animations/motion";
import { useScrollLock } from "../hooks/useScrollLock";
import type { Project } from "../types";
import { CloseIcon } from "./icons";

interface Props {
  project: Project;
  open: boolean;
  onClose: () => void;
}

const buttonBase =
  "inline-block cursor-pointer rounded-lg border-2 border-[#12203a] px-6.5 py-2.5 font-bold transition-colors duration-200";
const buttonSolid = `${buttonBase} bg-[#12203a] text-white hover:opacity-85`;
const buttonOutline = `${buttonBase} bg-transparent text-[#12203a] hover:bg-[#12203a] hover:text-white`;

export default function ProjectModal({ project, open, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const { detail } = project;
  const titleId = `modal-title-${project.id}`;

  useScrollLock(open);

  useEffect(() => {
    const dialog = ref.current;
    if (open && dialog && !dialog.open) {
      dialog.removeAttribute("data-closing");
      dialog.showModal();
    }
  }, [open]);

  const requestClose = () => {
    const dialog = ref.current;
    if (!dialog || !dialog.open || dialog.hasAttribute("data-closing")) return;
    if (prefersReducedMotion()) {
      dialog.close();
      return;
    }
    dialog.setAttribute("data-closing", "");
    const finish = (e: AnimationEvent) => {
      if (e.target !== dialog || e.animationName !== "modal-out") return;
      dialog.removeEventListener("animationend", finish);
      dialog.close(); // data-closing dibiarkan, dilepas saat dibuka lagi
    };
    dialog.addEventListener("animationend", finish);
  };

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      className="m-auto max-h-[90vh] w-200 overflow-auto rounded-xl bg-white p-0 text-[#12203a] shadow-[0_24px_80px_rgba(0,0,0,0.55)] backdrop:bg-transparent open:animate-modal-in open:data-closing:animate-modal-out"
      onCancel={(e) => {
        e.preventDefault(); // Esc: tutup lewat animasi
        requestClose();
      }}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) requestClose(); // klik di luar kotak
      }}
    >
      <button
        type="button"
        aria-label="Close dialog"
        onClick={requestClose}
        className="absolute top-3 right-3 grid size-9 flex-none cursor-pointer place-items-center rounded-full bg-[rgba(18,32,58,0.75)] text-white transition-colors duration-200 hover:bg-[#12203a] focus-visible:bg-[#12203a]"
      >
        <CloseIcon />
      </button>

      <img
        className="block aspect-16/7 h-auto w-full object-cover"
        src={project.banner}
        width={1200}
        height={525}
        loading="lazy"
        alt=""
      />

      <div className="px-8 pt-6 pb-8">
        <h3 id={titleId} className="mb-4 text-[1.6rem] text-[#12203a]">
          {detail.title}
        </h3>

        <dl className="grid grid-cols-2 gap-x-8 gap-y-4">
          <div>
            <dt className="mb-1 font-bold">Responsibilities</dt>
            <dd className="text-[#33425b]">{detail.responsibilities}</dd>
          </div>
          <div>
            <dt className="mb-1 font-bold">Tech stack</dt>
            <dd>
              <ul className="flex flex-wrap gap-2">
                {detail.techStack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full bg-[#e3ecf8] px-3 py-0.5 text-sm text-[#12203a]"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-wrap gap-3">
          <button type="button" className={buttonSolid} onClick={requestClose}>
            Close
          </button>
          <a
            className={buttonOutline}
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
