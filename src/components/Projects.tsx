import { useEffect, useRef, useState, type CSSProperties } from "react";
import { projects } from "../data/projects";
import { useInView } from "../hooks/useAnimation";
import { useScrollLock } from "../hooks/useScroll";
import type { Project } from "../types";
import { CloseIcon } from "./icons";
import { Reveal, Section } from "./ui";

/* ==========================================================
   Section Projects: daftar kartu, galeri foto, dan pop up detail
   (isi proyek ada di data/projects.ts)
   ========================================================== */

/* ----- ProjectModal: pop up detail proyek ----- */

interface Props {
  project: Project;
  open: boolean;
  onClose: () => void;
}

const buttonBase =
  "inline-block cursor-pointer rounded-lg border-2 border-[#12203a] px-6.5 py-2.5 font-bold transition-colors duration-200";
const buttonSolid = `${buttonBase} bg-[#12203a] text-white hover:opacity-85`;
const buttonOutline = `${buttonBase} bg-transparent text-[#12203a] hover:bg-[#12203a] hover:text-white`;

function ProjectModal({ project, open, onClose }: Props) {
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

/* ----- ProjectCard: satu kartu proyek ----- */

// Dipakai bersama oleh kedua foto galeri. Foto turun 40px dan transparan sampai galeri terlihat.
const shot =
  "absolute block h-auto max-w-none aspect-[9/10] object-cover shadow-[0_16px_48px_rgba(0,0,0,0.4)] transition-[opacity,translate] duration-800 ease-in-out group-data-[reveal=hidden]/gallery:translate-y-10 group-data-[reveal=hidden]/gallery:opacity-0";

function ProjectCard({ project }: { project: Project }) {
  const [open, setOpen] = useState(false);
  const { ref: galleryRef, state: galleryState } = useInView<HTMLDivElement>();

  // Nilai yang berbeda per proyek, dibaca oleh class Tailwind di bawah
  const style = {
    "--status-color": project.statusColor,
    ...(project.labelY && { "--label-y": project.labelY }),
    ...(project.titleSize && { "--title-size": project.titleSize }),
  } as CSSProperties;

  return (
    <Reveal
      as="article"
      style={style}
      className="relative isolate grid min-h-[clamp(34rem,90vh,48rem)] grid-cols-2 gap-14 overflow-hidden rounded-xl border border-line bg-[#252525] p-16 after:absolute after:inset-0 after:-z-2 after:bg-[linear-gradient(90deg,rgba(6,16,40,0.8)_0%,rgba(6,16,40,0.45)_55%,rgba(6,16,40,0.2)_100%)]"
    >
      <img
        className="absolute inset-0 -z-3 size-full object-cover"
        src={project.banner}
        width={1920}
        height={1080}
        loading="lazy"
        alt=""
      />

      {/* ===== Kolom teks ===== */}
      <div className="flex flex-col justify-between gap-8 [text-shadow:0_2px_8px_rgba(0,0,0,0.5)]">
        <p className="flex animate-status-blink items-center gap-[0.5em] py-4 font-display text-2xl leading-none text-(--status-color,var(--color-accent)) uppercase before:size-[0.9em] before:rounded-full before:bg-current">
          {project.status}
        </p>

        <div>
          <p className="mb-2 flex transform-[translateY(var(--label-y,-20px))] items-center gap-[0.5em] pt-4 pb-20 font-display text-[3.5rem] leading-none text-white uppercase">
            <span>{project.year}</span>
            <span className="before:mr-[0.3em] before:inline-block before:h-[0.95em] before:w-[0.1em] before:bg-current before:align-[-0.1em]">
              {project.org}
            </span>
          </p>

          <h3 className="mb-8 transform-[translateY(-10px)] py-4 font-display text-(length:--title-size,2.5rem) leading-none font-normal text-white uppercase [font-synthesis:none] [&>span]:block">
            {project.title.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </h3>

          <p className="mb-8 max-w-160 transform-[translateY(-60px)] py-4 font-body text-[1.3rem] leading-[1.4] text-white">
            {project.summary}
          </p>

          <button
            type="button"
            aria-label={`View details: ${project.detail.title}`}
            onClick={() => setOpen(true)}
            className="transform-[translateY(-30px)] cursor-pointer rounded-[14px] border-4 border-accent bg-transparent p-4 font-body text-base tracking-[0.02em] text-white uppercase transition-colors duration-200 text-shadow-none hover:bg-accent hover:text-[#12203a] focus-visible:bg-accent focus-visible:text-[#12203a]"
          >
            View detail
          </button>
        </div>
      </div>

      {/* ===== Galeri foto bertumpuk (hanya jika datanya ada) ===== */}
      {project.gallery && (
        <div className="group/gallery relative" data-reveal={galleryState} ref={galleryRef}>
          <img
            className={`${shot} top-[13%] left-0 w-[60%]`}
            src={project.gallery.back.src}
            alt={project.gallery.back.alt}
            width={800}
            height={890}
            loading="lazy"
          />
          <img
            className={`${shot} top-[40%] left-[36%] z-1 w-[60%] delay-[0.25s]`}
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

/* ----- Projects: section ----- */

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
