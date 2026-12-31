import { useRef } from "react";
import { experience } from "../data/experience";
import { useTimelineProgress } from "../hooks/useScroll";
import { formatMonth } from "../lib/utils";
import type { Experience, ExperienceIcon } from "../types";
import {
  CalendarIcon,
  EducationIcon,
  ExternalLinkIcon,
  GlobeIcon,
  TeamIcon,
  TrophyIcon,
  WorkIcon,
} from "./icons";
import { GroupHeading, Section } from "./ui";

const icons: Record<ExperienceIcon, () => React.JSX.Element> = {
  team: () => <TeamIcon />,
  work: () => <WorkIcon />,
  education: () => <EducationIcon />,
};

// Warna per jenis: kerja kuning, organisasi merah, pendidikan hijau
const colors: Record<ExperienceIcon, string> = {
  work: "[--item-color:#facc15]",
  team: "[--item-color:#ef4444]",
  education: "[--item-color:#22c55e]",
};

// Warna lencana per label (lencana tidak mengikuti warna ikon di timeline)
const badgeTone: Record<string, string> = {
  Organization: "[--badge-color:#ef4444]",
  Work: "[--badge-color:#3b82f6]",
  Education: "[--badge-color:#22c55e]",
  Student: "[--badge-color:#f97316]",
  Contract: "[--badge-color:#facc15]",
  Internship: "[--badge-color:#facc15]",
};

interface Props {
  entry: Experience;
  index: number;
}

function TimelineItem({ entry, index }: Props) {
  const isLeft = index % 2 !== 0; // genap = kanan, ganjil = kiri
  const renderIcon = icons[entry.icon];

  return (
    <li
      data-item
      className={`group/item grid grid-cols-[minmax(0,1fr)_6rem_minmax(0,1fr)] pb-14 last:pb-0 max-md:grid-cols-[2.25rem_minmax(0,1fr)] max-md:gap-x-3 max-md:pb-8 ${colors[entry.icon]}`}
    >
      {/* Ikon bulat di tengah garis, plus garis kecil penghubung ke kartu */}
      <span
        data-node
        aria-hidden="true"
        className={`relative z-1 col-start-2 row-start-1 mt-6 grid size-12 place-items-center self-start justify-self-center rounded-full border-2 border-white/18 bg-[#0e1a33] text-white/45 transition-[border-color,color,box-shadow] duration-400 group-data-passed/item:border-(--item-color) group-data-passed/item:text-(--item-color) group-data-passed/item:shadow-[0_0_18px_color-mix(in_srgb,var(--item-color)_45%,transparent)] before:absolute before:top-1/2 before:h-0.5 before:w-6 before:-translate-y-1/2 before:bg-(--item-color) group-data-ready/timeline:before:opacity-0 group-data-ready/timeline:before:transition-opacity group-data-ready/timeline:before:delay-150 group-data-ready/timeline:before:duration-300 group-data-ready/timeline:group-data-passed/item:before:opacity-100 group-data-ready/timeline:group-data-passed/item:before:delay-0 max-md:col-start-1 max-md:size-9 max-md:before:right-auto max-md:before:left-[calc(100%+2px)] max-md:before:w-3 [&_svg]:size-[52%] ${
          isLeft ? "before:right-[calc(100%+2px)]" : "before:left-[calc(100%+2px)]"
        }`}
      >
        {renderIcon()}
      </span>

      {/* Pembungkus: kolom 1 (kiri) atau 3 (kanan), meluncur masuk saat ikonnya dilewati */}
      <div
        className={`row-start-1 group-data-ready/timeline:opacity-0 group-data-ready/timeline:transition-[opacity,translate] group-data-ready/timeline:duration-600 group-data-ready/timeline:ease-[cubic-bezier(0.215,0.61,0.355,1)] group-data-ready/timeline:group-data-passed/item:translate-x-0 group-data-ready/timeline:group-data-passed/item:opacity-100 group-data-ready/timeline:group-data-passed/item:delay-150 max-md:col-start-2 max-md:group-data-ready/timeline:translate-x-0 ${
          isLeft
            ? "col-start-1 group-data-ready/timeline:-translate-x-12"
            : "col-start-3 group-data-ready/timeline:translate-x-12"
        }`}
      >
        {/* Kartu: tanpa latar, garis tepi abu yang berubah warna saat kursor mengarah */}
        <article className="rounded-[14px] border border-white/20 bg-surface p-7 text-white transition-colors duration-300 hover:border-(--item-color) max-md:p-4">
          {/* Baris paling atas: nama organisasi / tempat */}
          <p className="mb-2 w-fit origin-left font-display text-[1.3rem] tracking-wider uppercase transition-transform duration-200 [font-synthesis:none] hover:scale-105 max-md:text-[0.69rem] md:pointer-coarse:portrait:text-[0.9rem]">
            {entry.org}
          </p>
          <div
            aria-hidden="true"
            className="mb-4 h-0.5 rounded-full bg-linear-to-r from-(--item-color) to-transparent"
          />

          {/* Logo di kiri, jabatan + lencana + tanggal di sebelahnya */}
          <div className="flex items-center gap-5 max-md:gap-3">
            {entry.image && (
              <img
                src={entry.image.src}
                width={80}
                height={80}
                loading="lazy"
                className="size-20 shrink-0 object-contain transition-transform duration-200 hover:scale-110 max-md:size-12"
              />
            )}
            <div>
              <h4 className="font-display text-[1.75rem] leading-[1.1] font-normal uppercase [font-synthesis:none] max-md:text-base md:pointer-coarse:portrait:text-[1.35rem]">
                {entry.role}
              </h4>

              <ul className="my-3 flex flex-wrap gap-2">
                {entry.badges.map((badge, i) => (
                  <li
                    key={badge}
                    className={`flex origin-left cursor-default items-center gap-1.5 rounded-full border border-(--badge-color,var(--item-color)) bg-[color-mix(in_srgb,var(--badge-color,var(--item-color))_16%,transparent)] px-3 py-[0.2rem] text-[0.8rem] font-semibold text-(--badge-color,var(--item-color)) transition-transform duration-200 hover:scale-110 max-md:gap-1 max-md:px-2 max-md:text-[0.68rem] ${badgeTone[badge] ?? ""}`}
                  >
                    <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
                    {i === 0 && (
                      <span aria-hidden="true" className="[&_svg]:size-3.5">
                        {renderIcon()}
                      </span>
                    )}
                    {badge}
                  </li>
                ))}
              </ul>

              <p className="flex items-center gap-2 text-[0.95rem]">
                <CalendarIcon className="size-4 text-(--item-color)" />
                <span>
                  <time className="font-mono" dateTime={entry.start}>
                    {formatMonth(entry.start)}
                  </time>
                  {" – "}
                  <time className="font-mono" dateTime={entry.end}>
                    {formatMonth(entry.end)}
                  </time>
                </span>
              </p>
            </div>
          </div>

          <div className="mt-5">
            <h5 className="mb-2 flex items-center gap-2 font-display text-[1.4rem] tracking-wide text-(--item-color) uppercase [font-synthesis:none] max-md:text-lg">
              <TrophyIcon className="size-5" />
              Key Achievements
            </h5>
            <ul>
              {entry.achievements.map((text) => (
                <li
                  key={text}
                  className="relative mb-[0.4rem] pl-5 text-justify text-[0.95rem] leading-[1.45] before:absolute before:top-[0.55em] before:left-0 before:size-2 before:rounded-full before:bg-white/45 max-md:text-[0.82rem]"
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
        className="group/timeline relative mt-15 before:absolute before:inset-y-0 before:left-1/2 before:w-0.5 before:-translate-x-1/2 before:bg-white/18 max-md:before:left-4.5"
      >
        {/* Garis oranye: digambar lewat scale supaya ringan (diatur useTimelineProgress) */}
        <span
          data-fill
          aria-hidden="true"
          className="absolute inset-y-0 left-1/2 w-0.5 origin-top -translate-x-1/2 scale-y-0 bg-accent will-change-transform max-md:left-4.5"
        />
        {/* Titik bercahaya: putih dulu, lalu berwarna sesuai ikon terakhir yang dilewati */}
        <span
          data-dot
          aria-hidden="true"
          className="absolute top-0 left-1/2 z-2 hidden size-4 -translate-1/2 rounded-full bg-(--dot-color,#fff) shadow-[0_0_14px_var(--dot-color,#fff)] transition-[background-color,box-shadow] duration-300 will-change-transform group-data-ready/timeline:block max-md:left-4.5"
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
