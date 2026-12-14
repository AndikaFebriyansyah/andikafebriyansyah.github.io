import { useRef } from "react";
import { experience } from "../data/experience";
import { useTimelineProgress } from "../hooks/useScroll";
import { formatMonth } from "../lib/utils";
import type { TimelineEntry, TimelineIcon } from "../types";
import { EducationIcon, ExternalLinkIcon, GlobeIcon, TeamIcon, WorkIcon } from "./icons";
import { GroupHeading, Section } from "./ui";

/* ==========================================================
   Section Experience: timeline pengalaman dan pendidikan
   (isi ada di data/experience.ts)
   ========================================================== */

/* ----- TimelineItem: satu entri (ikon di tengah, kartu di kiri atau kanan) ----- */

const icons: Record<TimelineIcon, () => React.JSX.Element> = {
  team: () => <TeamIcon />,
  work: () => <WorkIcon />,
  education: () => <EducationIcon />,
};

// Warna per jenis: kerja kuning, organisasi merah, pendidikan hijau
const colors: Record<TimelineIcon, string> = {
  work: "[--item-color:#facc15]",
  team: "[--item-color:#ef4444]",
  education: "[--item-color:#22c55e]",
};

interface Props {
  entry: TimelineEntry;
  index: number;
}

function TimelineItem({ entry, index }: Props) {
  const isLeft = index % 2 !== 0; // genap = kanan, ganjil = kiri
  const renderIcon = icons[entry.icon];

  return (
    <li
      data-item
      className={`group/item grid grid-cols-[minmax(0,1fr)_6rem_minmax(0,1fr)] pb-14 last:pb-0 ${colors[entry.icon]}`}
    >
      {/* Ikon bulat di tengah garis, plus garis kecil penghubung ke kartu */}
      <span
        data-node
        aria-hidden="true"
        className={`relative z-1 col-start-2 row-start-1 mt-6 grid size-12 place-items-center self-start justify-self-center rounded-full border-2 border-white/18 bg-[#0e1a33] text-white/45 transition-[border-color,color,box-shadow] duration-400 group-data-passed/item:border-(--item-color) group-data-passed/item:text-(--item-color) group-data-passed/item:shadow-[0_0_18px_color-mix(in_srgb,var(--item-color)_45%,transparent)] before:absolute before:top-1/2 before:h-0.5 before:w-6 before:-translate-y-1/2 before:bg-(--item-color) group-data-ready/timeline:before:opacity-0 group-data-ready/timeline:before:transition-opacity group-data-ready/timeline:before:delay-150 group-data-ready/timeline:before:duration-300 group-data-ready/timeline:group-data-passed/item:before:opacity-100 group-data-ready/timeline:group-data-passed/item:before:delay-0 [&_svg]:size-[52%] ${
          isLeft ? "before:right-[calc(100%+2px)]" : "before:left-[calc(100%+2px)]"
        }`}
      >
        {renderIcon()}
      </span>

      {/* Pembungkus: kolom 1 (kiri) atau 3 (kanan), meluncur masuk saat ikonnya dilewati */}
      <div
        className={`row-start-1 group-data-ready/timeline:opacity-0 group-data-ready/timeline:transition-[opacity,translate] group-data-ready/timeline:duration-600 group-data-ready/timeline:group-data-passed/item:translate-x-0 group-data-ready/timeline:group-data-passed/item:opacity-100 group-data-ready/timeline:group-data-passed/item:delay-150 ${
          isLeft
            ? "col-start-1 group-data-ready/timeline:-translate-x-12"
            : "col-start-3 group-data-ready/timeline:translate-x-12"
        }`}
      >
        {/* Kartu: tanpa latar, garis tepi abu yang berubah warna saat kursor mengarah */}
        <article className="rounded-[14px] border border-white/20 p-7 text-white transition-colors duration-300 hover:border-(--item-color)">
          {/* Baris paling atas: nama organisasi / tempat */}
          <p className="mb-4 w-fit origin-left text-[1.05rem] font-semibold transition-transform duration-200 hover:scale-105">
            {entry.org}
          </p>

          {/* Logo di kiri, jabatan + lencana + tanggal di sebelahnya */}
          <div className="flex items-center gap-5">
            {entry.image && (
              <img
                src={entry.image.src}
                alt={entry.image.alt}
                width={80}
                height={80}
                loading="lazy"
                className="size-20 shrink-0 object-contain transition-transform duration-200 hover:scale-110"
              />
            )}
            <div>
              <h4 className="font-display text-[1.75rem] leading-[1.1] font-normal uppercase [font-synthesis:none]">
                {entry.role}
              </h4>

              <ul className="my-3 flex flex-wrap gap-2">
                {entry.badges.map((badge) => (
                  <li
                    key={badge}
                    className="origin-left cursor-default rounded-full border border-(--item-color) bg-[color-mix(in_srgb,var(--item-color)_14%,transparent)] px-3 py-[0.15rem] text-[0.8rem] font-semibold text-(--item-color) transition-transform duration-200 hover:scale-110"
                  >
                    {badge}
                  </li>
                ))}
              </ul>

              <p className="text-[0.95rem]">
                <time className="font-mono" dateTime={entry.start}>
                  {formatMonth(entry.start)}
                </time>
                {" - "}
                <time className="font-mono" dateTime={entry.end}>
                  {formatMonth(entry.end)}
                </time>
              </p>
            </div>
          </div>

          <div className="mt-5">
            <h5 className="mb-2 text-[1.1rem] font-semibold text-(--item-color)">
              Key Achievements
            </h5>
            <ul>
              {entry.achievements.map((text) => (
                <li
                  key={text}
                  className="relative mb-[0.4rem] pl-5 text-[0.95rem] leading-[1.45] before:absolute before:top-[0.55em] before:left-0 before:size-2 before:rounded-full before:bg-(--item-color)"
                >
                  {text}
                </li>
              ))}
            </ul>
          </div>

          {entry.link && (
            <a
              href={entry.link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-lg border border-[color-mix(in_srgb,var(--item-color)_40%,transparent)] bg-white/5 px-4 py-2 text-[0.9rem] font-semibold text-white transition-[border-color,box-shadow] duration-300 hover:border-[color-mix(in_srgb,var(--item-color)_85%,transparent)] hover:shadow-[0_0_10px_color-mix(in_srgb,var(--item-color)_30%,transparent)] focus-visible:border-[color-mix(in_srgb,var(--item-color)_85%,transparent)] focus-visible:shadow-[0_0_10px_color-mix(in_srgb,var(--item-color)_30%,transparent)]"
            >
              <GlobeIcon className="size-4 text-(--item-color)" />
              {entry.link.label}
              <ExternalLinkIcon className="size-3.5 text-white/70" />
            </a>
          )}
        </article>
      </div>
    </li>
  );
}

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  useTimelineProgress(ref);

  return (
    <Section id="experience" title="Experience">
      <GroupHeading>My Journey</GroupHeading>
      <div
        ref={ref}
        className="group/timeline relative mt-15 before:absolute before:inset-y-0 before:left-1/2 before:w-0.5 before:-translate-x-1/2 before:bg-white/18 after:absolute after:top-0 after:left-1/2 after:h-(--timeline-progress,0px) after:w-0.5 after:-translate-x-1/2 after:bg-accent"
      >
        {/* Titik bercahaya: putih dulu, lalu berwarna sesuai ikon terakhir yang dilewati */}
        <span
          aria-hidden="true"
          className="absolute top-(--timeline-progress,0px) left-1/2 z-2 hidden size-4 -translate-1/2 rounded-full bg-(--dot-color,#fff) shadow-[0_0_14px_var(--dot-color,#fff)] transition-[background-color,box-shadow] duration-300 group-data-ready/timeline:block"
        />
        <ol>
          {experience.map((entry, index) => (
            <TimelineItem key={entry.id} entry={entry} index={index} />
          ))}
        </ol>
      </div>
    </Section>
  );
}
