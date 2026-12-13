import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { languages, skillCategories } from "../data/skills";
import { asset } from "../lib/utils";
import type { Skill } from "../types";
import { GroupHeading, Reveal, Section } from "./ui";

// Kategori tanpa skill disembunyikan (tombol filter dan kartunya)
const categories = skillCategories.filter((category) => category.items.length > 0);
const filters = [{ id: "all", label: "All" }, ...categories];

/** Satu skill: logo kecil + nama. Zoom dan border oranye saat disorot. */
function SkillChip({ skill }: { skill: Skill }) {
  const isLine = skill.style === "line";

  return (
    <li
      className="relative flex cursor-pointer items-center gap-2 rounded-lg border border-line bg-surface px-3 py-2 text-sm font-semibold text-white transition duration-200 hover:z-10 hover:scale-110 hover:border-accent motion-reduce:transition-colors motion-reduce:hover:scale-100"
      style={{ "--skill-color": skill.color } as CSSProperties}
    >
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="size-4 flex-none text-[color-mix(in_srgb,var(--skill-color)_70%,white)]"
        fill={isLine ? "none" : "currentColor"}
        stroke={isLine ? "currentColor" : undefined}
        strokeWidth={isLine ? 2 : undefined}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d={skill.icon} />
      </svg>
      {skill.name}
    </li>
  );
}

const sliderButton =
  "absolute top-1/2 z-10 grid size-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-line bg-bg/80 text-white transition-colors duration-200 enabled:hover:border-accent enabled:focus-visible:border-accent disabled:cursor-default disabled:opacity-30";

/** Slider logo bahasa pemrograman: 3 logo terlihat, sisanya digeser (tombol, jari, atau roda mouse). */
function LanguageSlider() {
  const ref = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const updateEdge = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    setEdge({
      start: el.scrollLeft <= 1,
      end: el.scrollLeft >= el.scrollWidth - el.clientWidth - 1,
    });
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    updateEdge();

    // Roda mouse (gulir vertikal) menggeser slider ke samping.
    // Di ujung slider, gulir dilepas supaya halaman melanjutkan menggulir.
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) >= Math.abs(e.deltaY)) return; // geser horizontal: biarkan bawaan browser
      const delta = e.deltaMode === 1 ? e.deltaY * 32 : e.deltaY; // mode 1 = satuan baris (Firefox)
      const atStart = delta < 0 && el.scrollLeft <= 0;
      const atEnd = delta > 0 && el.scrollLeft >= el.scrollWidth - el.clientWidth - 1;
      if (atStart || atEnd) return;
      e.preventDefault();
      el.scrollLeft += delta;
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [updateEdge]);

  // Geser satu logo (sepertiga lebar slider)
  const slide = (direction: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: (direction * el.clientWidth) / 3, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <Reveal className="relative mt-4">
      <ul
        ref={ref}
        onScroll={updateEdge}
        tabIndex={0}
        aria-label="Programming languages"
        className="flex scrollbar-none overflow-x-auto py-8 [&::-webkit-scrollbar]:hidden"
      >
        {languages.map((language, index) => {
          const floatClass = "animate-sticker-float motion-reduce:animate-none";
          const floatStyle = { animationDelay: `${-index * 0.9}s` };

          return (
            <li
              key={language.name}
              className="flex w-1/3 flex-none items-center justify-center px-4"
            >
              {language.icon ? (
                // Logo persegi bergaya stiker: tepi putih membulat, latar hitam, lalu bentuk berwarna
                <svg
                  viewBox="-2 -2 28 28"
                  role="img"
                  aria-label={language.name}
                  className={`h-32 w-auto ${floatClass}`}
                  style={floatStyle}
                >
                  <rect x={-1.6} y={-1.6} width={27.2} height={27.2} rx={3.2} fill="#fff" />
                  <rect width={24} height={24} fill="#323330" />
                  <path d={language.icon} fill={language.color} />
                </svg>
              ) : (
                language.image && (
                  <img
                    src={asset(language.image)}
                    alt={language.name}
                    width={language.width}
                    height={language.height}
                    className={`h-auto max-h-36 w-auto max-w-full ${floatClass}`}
                    style={floatStyle}
                  />
                )
              )}
            </li>
          );
        })}
      </ul>

      <button
        type="button"
        aria-label="Previous languages"
        onClick={() => slide(-1)}
        disabled={edge.start}
        className={`${sliderButton} left-0`}
      >
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="size-5"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M15 18l-6-6 6-6" />
        </svg>
      </button>
      <button
        type="button"
        aria-label="Next languages"
        onClick={() => slide(1)}
        disabled={edge.end}
        className={`${sliderButton} right-0`}
      >
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="size-5"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M9 18l6-6-6-6" />
        </svg>
      </button>
    </Reveal>
  );
}

export default function Skills() {
  const [activeId, setActiveId] = useState("all");
  const visible = activeId === "all" ? categories : categories.filter((c) => c.id === activeId);

  return (
    <Section id="skills" title="Skills">
      <GroupHeading variant="callout">Toolkit</GroupHeading>

      <Reveal className="mt-8 mb-10 flex justify-center">
        <div
          role="group"
          aria-label="Filter skills by category"
          className="flex flex-wrap justify-center gap-2 rounded-xl border border-line p-2"
        >
          {filters.map((filter) => {
            const isActive = filter.id === activeId;
            return (
              <button
                key={filter.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveId(filter.id)}
                className={`cursor-pointer rounded-lg border px-4 py-1.5 text-xs font-semibold tracking-wide uppercase transition-colors duration-200 ${
                  isActive
                    ? "border-accent bg-surface"
                    : "border-line bg-surface text-white hover:border-accent focus-visible:border-accent"
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>
      </Reveal>

      <div className="flex flex-col gap-6">
        {visible.map((category) => (
          <Reveal
            as="article"
            key={category.id}
            className="rounded-2xl border border-line px-8 py-8 text-center"
          >
            <h4 className="text-lg font-bold tracking-widest text-white uppercase">
              {category.label}
            </h4>
            <ul className="mt-5 flex flex-wrap justify-center gap-3">
              {category.items.map((skill) => (
                <SkillChip key={skill.name} skill={skill} />
              ))}
            </ul>
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-white/70">
              {category.description}
            </p>
          </Reveal>
        ))}
      </div>
      <GroupHeading variant="callout">Programming Languages</GroupHeading>
      <LanguageSlider />
    </Section>
  );
}
