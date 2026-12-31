import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { languages, skillCategories } from "../data/skills";
import { asset } from "../lib/utils";
import type { Skill } from "../types";
import { GroupHeading, Reveal, Section } from "./ui";
import { lenis } from "../lib/lenis";

// Kategori tanpa skill disembunyikan (tombol filter dan kartunya)
const categories = skillCategories.filter((category) => category.items.length > 0);
const filters = [{ id: "all", label: "All" }, ...categories];
const slide_smooth = 0.11; // kehalusan geser slider: makin kecil makin meluncur (0 sampai 1)
const pin_zone = 0.48; // slider menahan halaman saat pusatnya dalam jarak ini dari tengah layar (pecahan tinggi layar)

// HP: perbesar logo yang punya ruang kosong di tepi gambar (lebar gambar / lebar isi)
const phoneScale: Record<string, string> = {
  TypeScript: "max-md:scale-[1.35]",
  C: "max-md:scale-[1.8]",
  "C++": "max-md:scale-[1.5]",
};

/** Satu skill: logo kecil + nama. Zoom dan border oranye saat disorot. */
function SkillChip({ skill }: { skill: Skill }) {
  const isLine = skill.style === "line";

  return (
    <li
      tabIndex={0}
      className="group relative flex cursor-pointer items-center gap-2 rounded-lg border border-line bg-surface px-3 py-2 text-sm font-semibold text-white transition duration-200 hover:z-10 hover:scale-110 hover:border-accent max-md:gap-1.5 max-md:px-2.5 max-md:py-1.5 max-md:text-[0.7rem] pointer-coarse:focus:z-10 pointer-coarse:focus:scale-110 pointer-coarse:focus:border-accent"
      style={{ "--skill-color": skill.color } as CSSProperties}
    >
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="size-4 flex-none text-[#9fb3c8] transition-colors duration-200 group-hover:text-(--skill-color) max-md:size-3.5 pointer-coarse:group-focus:text-(--skill-color)"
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
  "absolute top-1/2 z-10 grid size-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-line bg-bg/80 text-white transition-colors duration-200 enabled:hover:border-accent enabled:focus-visible:border-accent disabled:cursor-default disabled:opacity-30 max-md:size-8";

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

    let target = el.scrollLeft; // posisi tujuan slider (px)
    let frame = 0;

    // Meluncur menuju target
    const tick = () => {
      const diff = target - el.scrollLeft;
      if (Math.abs(diff) < 1) {
        el.scrollLeft = target;
        frame = 0;
        return;
      }
      const step = diff * slide_smooth;
      el.scrollLeft += Math.abs(step) < 1 ? Math.sign(diff) : step; // minimal 1px supaya tidak macet
      frame = requestAnimationFrame(tick);
    };

    // Dipasang di window (fase capture) supaya jalan sebelum Lenis.
    // Slider menahan halaman selama masih bisa bergeser ke arah putaran roda,
    // di mana pun kursor berada, asal slider sedang di sekitar tengah layar.
    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || Math.abs(e.deltaX) >= Math.abs(e.deltaY)) return;
      if (document.documentElement.style.overflow === "hidden") return; // pop up terbuka

      const max = el.scrollWidth - el.clientWidth;
      if (max <= 0) return;

      const delta = e.deltaMode === 1 ? e.deltaY * 32 : e.deltaY; // mode 1 = satuan baris (Firefox)
      const atStart = delta < 0 && el.scrollLeft <= 0;
      const atEnd = delta > 0 && el.scrollLeft >= max - 1;
      if (atStart || atEnd) return; // sudah di ujung: lepas ke halaman

      const rect = el.getBoundingClientRect();
      const offset = rect.top + rect.height / 2 - innerHeight / 2; // jarak pusat slider ke tengah layar
      if (Math.abs(offset) > innerHeight * pin_zone) return; // slider belum di zona tahan

      e.preventDefault();
      e.stopPropagation(); // jangan diteruskan ke Lenis, supaya halaman tidak ikut bergulir
      if (Math.abs(offset) > 2) lenis.scrollTo(scrollY + offset, { duration: 0.5 }); // ratakan slider ke tengah layar
      target = Math.min(Math.max(target + delta, 0), max);
      if (!frame) frame = requestAnimationFrame(tick);
    };

    // Geser dari sumber lain (tombol panah, sentuh): ikuti posisi barunya
    const onScroll = () => {
      if (!frame) target = el.scrollLeft;
    };

    addEventListener("wheel", onWheel, { passive: false, capture: true });
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("wheel", onWheel, { capture: true });
      el.removeEventListener("scroll", onScroll);
    };
  }, [updateEdge]);

  // Geser satu logo (lebar satu item: sepertiga slider, setengah di HP)
  const slide = (direction: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const step = el.firstElementChild?.clientWidth ?? el.clientWidth / 3;
    el.scrollBy({ left: direction * step, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <Reveal className="relative mt-4">
      <ul
        ref={ref}
        onScroll={updateEdge}
        tabIndex={0}
        aria-label="Programming languages"
        className="flex scrollbar-none overflow-x-auto py-8 max-md:overflow-y-hidden [&::-webkit-scrollbar]:hidden"
      >
        {languages.map((language, index) => {
          const floatClass = "animate-sticker-float";
          const floatStyle = { animationDelay: `${-index * 0.9}s` };

          return (
            <li
              key={language.name}
              className="flex w-1/3 flex-none items-center justify-center px-4 max-md:w-1/2 max-md:px-3"
            >
              {language.icon ? (
                // Logo persegi bergaya stiker: tepi putih membulat, latar hitam, lalu bentuk berwarna
                <svg
                  viewBox="-2 -2 28 28"
                  role="img"
                  aria-label={language.name}
                  className={`h-32 w-auto max-md:h-28 ${floatClass}`}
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
                    className={`h-auto max-h-36 w-auto max-w-full max-md:h-40 max-md:max-h-40 max-md:w-full max-md:object-contain ${phoneScale[language.name] ?? ""} ${floatClass}`}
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
      <GroupHeading>Toolkit</GroupHeading>

      <Reveal className="mt-8 mb-10 flex justify-center">
        <div
          role="group"
          aria-label="Filter skills by category"
          className="flex flex-wrap justify-center gap-2 rounded-xl border border-line p-2 max-md:grid max-md:w-full max-md:grid-cols-2 max-md:gap-1.5"
        >
          {filters.map((filter) => {
            const isActive = filter.id === activeId;
            return (
              <button
                key={filter.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveId(filter.id)}
                className={`cursor-pointer rounded-lg border px-4 py-1.5 text-xs font-semibold tracking-wide uppercase transition-colors duration-200 max-md:px-2 max-md:py-2 max-md:text-[0.65rem] max-md:leading-tight max-md:first:col-span-2 ${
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
            className="rounded-2xl border border-line px-8 py-8 text-center max-md:px-3 max-md:py-5"
          >
            <h4 className="text-lg font-bold tracking-widest text-white uppercase max-md:text-sm">
              {category.label}
            </h4>
            <ul className="mt-5 flex flex-wrap justify-center gap-3 max-md:mt-3 max-md:gap-2">
              {category.items.map((skill) => (
                <SkillChip key={skill.name} skill={skill} />
              ))}
            </ul>
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-white/70 max-md:mt-3 max-md:text-xs">
              {category.description}
            </p>
          </Reveal>
        ))}
      </div>
      <GroupHeading>Programming Languages</GroupHeading>
      <LanguageSlider />
    </Section>
  );
}
