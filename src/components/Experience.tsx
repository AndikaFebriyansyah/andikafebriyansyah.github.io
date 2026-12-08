import { Fragment, useRef } from "react";
import { experienceGroups } from "../data/experience";
import { useTimelineProgress } from "../hooks/useScroll";
import { formatMonth } from "../lib/utils";
import type { TimelineEntry, TimelineGroup, TimelineIcon } from "../types";
import { EducationIcon, TeamIcon, WorkIcon } from "./icons";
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
      className="group/item grid grid-cols-[minmax(0,1fr)_6rem_minmax(0,1fr)] pb-14 [--item-color:var(--color-accent)] last:pb-0"
    >
      {/* Ikon bulat di tengah garis, plus garis kecil penghubung ke kartu */}
      <span
        data-node
        aria-hidden="true"
        className={`relative z-1 col-start-2 row-start-1 mt-6 grid size-12 place-items-center self-start justify-self-center rounded-full border-2 border-white/18 bg-[#0e1a33] text-white/45 transition-[border-color,color,box-shadow] duration-400 group-data-passed/item:border-(--item-color) group-data-passed/item:text-(--item-color) group-data-passed/item:shadow-[0_0_18px_color-mix(in_srgb,var(--item-color)_45%,transparent)] before:absolute before:top-1/2 before:h-0.5 before:w-6 before:-translate-y-1/2 before:bg-(--item-color) group-data-ready/timeline:before:opacity-0 group-data-ready/timeline:before:transition-opacity group-data-ready/timeline:before:duration-600 group-data-ready/timeline:group-data-passed/item:before:opacity-100 [&_svg]:size-[52%] ${
          isLeft ? "before:right-[calc(100%+2px)]" : "before:left-[calc(100%+2px)]"
        }`}
      >
        {renderIcon()}
      </span>

      {/* Kartu: kolom 1 (kiri) atau kolom 3 (kanan), meluncur masuk saat ikonnya dilewati */}
      <article
        className={`row-start-1 rounded-[14px] border border-line bg-card p-7 backdrop-blur-[10px] group-data-ready/timeline:opacity-0 group-data-ready/timeline:transition-[opacity,translate] group-data-ready/timeline:duration-600 group-data-ready/timeline:group-data-passed/item:translate-x-0 group-data-ready/timeline:group-data-passed/item:opacity-100 ${
          isLeft
            ? "col-start-1 group-data-ready/timeline:-translate-x-12"
            : "col-start-3 group-data-ready/timeline:translate-x-12"
        }`}
      >
        <p className="mb-[0.35rem] text-[0.9rem] text-[#cfd9e8]">{entry.location}</p>
        <h4 className="mb-1 font-display text-[1.75rem] leading-[1.1] font-normal text-white uppercase [font-synthesis:none]">
          {entry.role}
        </h4>
        <p className="text-[1.05rem] text-[#d6e4f5]">{entry.org}</p>

        <ul className="my-3 flex flex-wrap gap-2">
          {entry.badges.map((badge) => (
            <li
              key={badge}
              className="rounded-full border border-(--item-color) bg-[color-mix(in_srgb,var(--item-color)_14%,transparent)] px-3 py-[0.15rem] text-[0.8rem] font-semibold text-(--item-color)"
            >
              {badge}
            </li>
          ))}
        </ul>

        <p className="text-[0.95rem] text-[#cfd9e8]">
          <time className="font-mono" dateTime={entry.start}>
            {formatMonth(entry.start)}
          </time>
          {" – "}
          <time className="font-mono" dateTime={entry.end}>
            {formatMonth(entry.end)}
          </time>
        </p>

        <p className="mt-5 rounded-[10px] border border-line bg-white/4 px-4 py-[0.9rem] leading-normal text-[#e8eef7]">
          {entry.description}
        </p>

        <div className="mt-5">
          <h5 className="mb-2 text-[1.1rem] font-semibold text-(--item-color)">Key Achievements</h5>
          <ul>
            {entry.achievements.map((text) => (
              <li
                key={text}
                className="relative mb-[0.4rem] pl-5 text-[0.95rem] leading-[1.45] text-[#e8eef7] before:absolute before:top-[0.55em] before:left-0 before:size-2 before:rounded-full before:bg-(--item-color)"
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
            className="mt-5 inline-block rounded-lg border border-(--item-color) px-[1.1rem] py-[0.45rem] text-[0.9rem] font-semibold text-(--item-color) transition-colors duration-200 hover:bg-(--item-color) hover:text-[#12203a] focus-visible:bg-(--item-color) focus-visible:text-[#12203a]"
          >
            {entry.link.label}
          </a>
        )}
      </article>
    </li>
  );
}

/* ----- Timeline dan Experience ----- */

function Timeline({ group }: { group: TimelineGroup }) {
  const ref = useRef<HTMLDivElement>(null);
  useTimelineProgress(ref);

  return (
    <div
      ref={ref}
      className="group/timeline relative before:absolute before:inset-y-0 before:left-1/2 before:w-0.5 before:-translate-x-1/2 before:bg-white/18 after:absolute after:top-0 after:left-1/2 after:h-(--timeline-progress,0px) after:w-0.5 after:-translate-x-1/2 after:bg-accent"
    >
      {/* Titik bercahaya di ujung garis oranye */}
      <span
        aria-hidden="true"
        className="absolute top-(--timeline-progress,0px) left-1/2 z-2 hidden size-4 -translate-1/2 rounded-full bg-accent shadow-[0_0_14px_var(--color-accent)] group-data-ready/timeline:block"
      />
      <ol>
        {group.entries.map((entry, index) => (
          <TimelineItem key={entry.id} entry={entry} index={index} />
        ))}
      </ol>
    </div>
  );
}

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      {experienceGroups.map((group) => (
        <Fragment key={group.title}>
          <GroupHeading>{group.title}</GroupHeading>
          <Timeline group={group} />
        </Fragment>
      ))}
    </Section>
  );
}
