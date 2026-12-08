import { useState, type CSSProperties } from "react";
import { useInView } from "../hooks/useInView";
import type { Project } from "../types";
import ProjectModal from "./ProjectModal";
import Reveal from "./Reveal";

// Dipakai bersama oleh kedua foto galeri. Foto turun 40px dan transparan sampai galeri terlihat.
const shot =
  "absolute block h-auto max-w-none aspect-[9/10] object-cover shadow-[0_16px_48px_rgba(0,0,0,0.4)] transition-[opacity,translate] duration-800 ease-in-out group-data-[reveal=hidden]/gallery:translate-y-10 group-data-[reveal=hidden]/gallery:opacity-0";

export default function ProjectCard({ project }: { project: Project }) {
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
