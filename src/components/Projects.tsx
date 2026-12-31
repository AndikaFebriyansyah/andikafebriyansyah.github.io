import { useState, type CSSProperties } from "react";
import { projects } from "../data/projects";
import type { Project, ProjectImage } from "../types";
import { CloseIcon, TechStack } from "./icons";
import { GroupHeading, Modal, Reveal, Section } from "./ui";

/* ----- Gallery: dua foto bertumpuk, dipakai di kartu dan di pop up ----- */

// Foto ikut fade bersama kartunya (Reveal), tanpa animasi sendiri
const shot =
  "absolute block max-w-none rounded-2xl object-cover brightness-[0.7] shadow-[0_16px_48px_rgba(0,0,0,0.4)]";

// Posisi bawaan bila data tidak mengisinya: [foto belakang, foto depan]
const defaults = [
  { top: "8%", left: "0%", width: "60%", ratio: "9 / 10" },
  { top: "32%", left: "36%", width: "60%", ratio: "9 / 10" },
];

// className dari pemanggil WAJIB berisi posisi dan ukuran panggung
function Gallery({
  gallery,
  title,
  className = "",
}: {
  gallery: NonNullable<Project["gallery"]>;
  title: string;
  className?: string;
}) {
  const images = [gallery.back, gallery.front].filter((image): image is ProjectImage =>
    Boolean(image),
  );

  return (
    <div
      className={`isolate aspect-(--aspect) ${className}`}
      style={{ "--aspect": gallery.aspect ?? "4 / 5" } as CSSProperties}
    >
      {images.map((image, i) => (
        <img
          key={image.src}
          className={shot}
          style={{
            top: image.top ?? defaults[i].top,
            left: image.left ?? defaults[i].left,
            width: image.width ?? defaults[i].width,
            height: image.height,
            aspectRatio: image.ratio ?? defaults[i].ratio,
            zIndex: image.z ?? i,
          }}
          src={image.src}
          alt={`${title}, photo ${i + 1}`}
          width={800}
          height={890}
          loading="lazy"
        />
      ))}
    </div>
  );
}

/* ----- ProjectDetails: bagian panjang di pop up. Field kosong tidak ditampilkan ----- */

const headingClass =
  "mb-2 font-display text-[1.6rem] font-normal tracking-wide uppercase [font-synthesis:none] max-md:text-lg";

function ProjectDetails({ detail }: { detail: Project["detail"] }) {
  const { overview, features, problem, approach, outcome } = detail;

  const text = (title: string, body?: string) =>
    body && (
      <section>
        <h4 className={headingClass}>{title}</h4>
        <p className="text-justify leading-relaxed hyphens-auto text-[#33425b]">{body}</p>
      </section>
    );

  return (
    <div className="mt-6 grid gap-6">
      {text("Overview", overview)}
      {features && (
        <section>
          <h4 className={headingClass}>Key features</h4>
          <ul className="list-disc space-y-1 pl-5 leading-relaxed text-[#33425b]">
            {features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </section>
      )}
      {text("Problem", problem)}
      {text("Approach", approach)}
      {text("Outcome", outcome)}
    </div>
  );
}

/* ----- ProjectModal: isi pop up detail proyek ----- */

interface Props {
  project: Project;
  open: boolean;
  onClose: () => void;
}

const buttonBase =
  "inline-block cursor-pointer rounded-lg border-2 border-[#12203a] px-6.5 py-2.5 font-bold transition-colors duration-200 max-md:px-4 max-md:py-2 max-md:text-xs";
const buttonSolid = `${buttonBase} bg-[#12203a] text-white hover:opacity-85`;
const buttonOutline = `${buttonBase} bg-transparent text-[#12203a] hover:bg-[#12203a] hover:text-white`;

// Label kecil di pop up (Responsibilities, Tech stack)
const labelClass =
  "mb-1 font-display text-[1.15rem] font-normal tracking-wide uppercase [font-synthesis:none] max-md:text-base";

// Ukuran tulisan di banner pop up (berlaku untuk SEMUA kartu)
const bannerOrgSize = "text-[3.2rem] max-md:text-2xl";
const bannerYearSize = "text-base max-md:text-xs";

function ProjectModal({ project, open, onClose }: Props) {
  const { detail } = project;
  const titleId = `modal-title-${project.id}`;

  return (
    <Modal
      open={open}
      onClose={onClose}
      labelledBy={titleId}
      className="max-h-[90vh] w-200 overflow-auto rounded-xl bg-white p-0 text-[#12203a] shadow-[0_24px_80px_rgba(0,0,0,0.55)] backdrop:bg-transparent max-md:max-h-[75dvh] max-md:w-[86vw]"
    >
      {(close) => (
        <>
          <button
            type="button"
            aria-label="Close dialog"
            onClick={close}
            className="absolute top-3 right-3 z-10 grid size-9 flex-none cursor-pointer place-items-center rounded-full bg-[rgba(18,32,58,0.75)] text-white transition-colors duration-200 hover:bg-[#12203a] focus-visible:bg-[#12203a] max-md:size-8"
          >
            <CloseIcon />
          </button>

          {/* Banner: nama organisasi + periode di kiri bawah, galeri di kanan */}
          <div className="relative aspect-16/8 w-full overflow-hidden">
            <img
              className="absolute inset-0 size-full object-cover"
              src={project.banner}
              width={1200}
              height={525}
              loading="lazy"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-linear-to-t from-black/75 via-black/35 to-black/20"
            />

            <div className="absolute bottom-6 left-8 z-10 text-white [text-shadow:0_2px_8px_rgba(0,0,0,0.5)] max-md:bottom-3 max-md:left-4">
              <p className={`font-display leading-none uppercase ${bannerOrgSize}`}>
                {project.org}
              </p>
              <p className={`mt-2 font-display tracking-widest uppercase ${bannerYearSize}`}>
                {detail.period ?? project.year}
              </p>
            </div>

            {project.gallery && (
              <Gallery
                title={project.detail.title}
                gallery={project.gallery}
                className="absolute top-1/2 right-8 h-[88%] -translate-y-1/2 max-md:right-3 max-md:h-[70%]"
              />
            )}
          </div>

          <div className="px-8 pt-6 pb-8 max-md:px-4 max-md:pt-4 max-md:pb-5 max-md:text-sm">
            <h3
              id={titleId}
              className="mb-6 text-center font-display text-[2rem] leading-tight font-normal text-[#12203a] uppercase [font-synthesis:none] max-md:mb-4 max-md:text-xl"
            >
              {detail.title}
            </h3>

            <dl className="grid grid-cols-2 gap-x-8 gap-y-4 max-md:grid-cols-1">
              <div>
                <dt className={labelClass}>Responsibilities</dt>
                <dd className="text-[#33425b]">{detail.responsibilities}</dd>
              </div>
              <div>
                <dt className={labelClass}>Tech stack</dt>
                <dd>
                  <TechStack items={detail.techStack} />
                </dd>
              </div>
            </dl>

            <ProjectDetails detail={detail} />

            <div className="mt-6 flex flex-wrap gap-3">
              <button type="button" className={buttonSolid} onClick={close}>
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
        </>
      )}
    </Modal>
  );
}

/* ----- ProjectCard: satu kartu proyek ----- */

function ProjectCard({ project }: { project: Project }) {
  const [open, setOpen] = useState(false);

  const style = {
    "--status-color": project.statusColor,
    ...(project.orgSize && { "--org-size": project.orgSize }),
    ...(project.titleSize && { "--title-size": project.titleSize }),
  } as CSSProperties;

  return (
    <Reveal
      as="article"
      style={style}
      className="relative isolate grid min-h-[clamp(34rem,90vh,48rem)] grid-cols-2 gap-14 overflow-hidden rounded-xl border border-line bg-[#252525] p-16 after:absolute after:inset-0 after:-z-2 after:bg-[linear-gradient(90deg,rgba(6,16,40,0.8)_0%,rgba(6,16,40,0.45)_55%,rgba(6,16,40,0.2)_100%)] max-md:min-h-[34rem] max-md:grid-cols-1 max-md:p-6 max-md:after:bg-[linear-gradient(rgba(6,16,40,0.65),rgba(6,16,40,0.65))]"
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
      <div className="flex flex-col justify-between gap-8 [text-shadow:0_2px_8px_rgba(0,0,0,0.5)] max-md:justify-start max-md:gap-6 md:pointer-coarse:portrait:justify-start md:pointer-coarse:portrait:gap-8">
        <p className="flex animate-status-blink items-center gap-[0.5em] py-4 font-display text-2xl leading-none text-(--status-color,var(--color-accent)) uppercase before:size-[0.9em] before:rounded-full before:bg-current">
          {project.status}
        </p>

        <div>
          <p
            className={`mb-2 flex transform-[translateY(var(--label-y,-20px))] items-center gap-[0.5em] pt-4 pb-20 font-display text-(length:--org-size,3.5rem) leading-none text-white uppercase max-md:pb-10 ${
              ["attendance-pushansiber", "hackacton-ut"].includes(project.id)
                ? "max-md:text-[1.8rem]"
                : "max-md:text-[2.4rem]"
            }`}
          >
            <span>{project.year}</span>
            <span className="whitespace-nowrap before:mr-[0.3em] before:inline-block before:h-[0.95em] before:w-[0.1em] before:bg-current before:align-[-0.1em]">
              {project.org}
            </span>
          </p>

          <h3
            className={`mb-8 transform-[translateY(-10px)] py-4 font-display text-(length:--title-size,2.2rem) leading-none font-normal text-white uppercase [font-synthesis:none] max-md:text-[1.7rem] [&>span]:block ${
              ["safe-security", "algae-research", "sumo-unisma", "sumo-prsi"].includes(project.id)
                ? "md:pointer-coarse:portrait:[&>span]:whitespace-nowrap"
                : ""
            }`}
          >
            {project.title.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </h3>

          <p className="mb-8 max-w-160 transform-[translateY(-60px)] py-4 text-justify text-[1.3rem] leading-[1.4] hyphens-auto text-white max-md:text-sm">
            {project.summary}
          </p>

          <button
            type="button"
            aria-label={`View details: ${project.detail.title}`}
            onClick={() => setOpen(true)}
            className="transform-[translateY(-30px)] cursor-pointer rounded-[14px] border-4 border-accent bg-transparent p-4 font-body text-base tracking-[0.02em] text-white uppercase transition-colors duration-200 text-shadow-none hover:bg-accent hover:text-[#12203a] focus-visible:bg-accent focus-visible:text-[#12203a] max-md:border-[3px] max-md:p-3 max-md:text-xs"
          >
            View detail
          </button>
        </div>
      </div>

      {/* ===== Galeri foto bertumpuk (hanya jika datanya ada) ===== */}
      {project.gallery && (
        <div className="relative max-md:hidden">
          <Gallery
            title={project.detail.title}
            gallery={project.gallery}
            className="absolute inset-x-0 top-1/2 w-full -translate-y-1/2"
          />
        </div>
      )}

      {open && <ProjectModal project={project} open={open} onClose={() => setOpen(false)} />}
    </Reveal>
  );
}

/* ----- Projects: section ----- */

export default function Projects() {
  return (
    <Section id="projects" title="Projects">
      <GroupHeading>List of Featured Portfolio</GroupHeading>
      <div className="mt-8 grid gap-14">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </Section>
  );
}
