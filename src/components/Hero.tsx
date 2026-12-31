import { useEffect, useRef } from "react";
import { site } from "../data/links";
import { focusWords, hero } from "../data/hero";
import { useWordLoop } from "../hooks/useAnimation";
/*
 * Hero element styles.
 * Each entry is grouped as: layout, typography, effects, then phone overrides (max-md).
 * Desktop units (cqw, %) are relative to the 16:9 stage.
 */
const cx = (...classes: string[]) => classes.join(" ");

const panel = {
  base: cx("absolute z-2 whitespace-nowrap", "max-md:static max-md:translate-none"),

  name: cx(
    "top-[23%] left-1/2 -translate-1/2",
    "text-[6cqw] leading-none font-extrabold tracking-[0.01em] text-accent uppercase",
    "animate-intro-fade [text-shadow:0.05em_0.06em_0_rgba(6,24,56,0.85)]",
    "max-md:order-2 max-md:text-center max-md:mt-9 max-md:text-[10vw] max-md:leading-[1.05]",
  ),

  degreeLeft: cx(
    "top-[75%] left-[5%] -translate-y-1/2",
    "text-[4.2cqw] leading-none font-bold uppercase",
    "animate-intro-left",
    "max-md:text-[8.5vw]",
  ),

  degreeRight: cx(
    "top-[85%] left-[72%] -translate-y-1/2",
    "text-[4.2cqw] leading-none font-bold uppercase",
    "animate-intro-right",
    "max-md:text-[8.5vw]",
  ),

  focus: cx(
    "top-[33%] left-[13%] -translate-y-1/2",
    "text-[1.8cqw] leading-none font-bold text-[#e0283c] uppercase",
    "animate-intro-wipe data-[intro-done]:animate-none",
    // Color per focus word
    "data-[word=control]:text-[#22a652] data-[word=embedded]:text-[#e0283c] data-[word=iot]:text-[#1f6fe0]",
    // Black text gets a soft glow to stay visible on the navy background
    "data-[word=automation]:text-black data-[word=automation]:[filter:drop-shadow(0_0_0.12em_rgba(112,112,112,0.95))]",
    "max-md:order-3 max-md:mt-8 max-md:text-[5vw]",
  ),

  gpa: cx(
    "top-[38%] left-[13%] -translate-y-1/2",
    "text-[1.8cqw] leading-none font-semibold",
    "animate-intro-wipe",
    "max-md:order-4 max-md:mt-4 max-md:text-[5vw]",
  ),

  cv: cx(
    "top-[36%] left-[76%] -translate-y-1/2",
    "rounded-[0.55em] border-[3px] border-accent px-[1.3em] py-[0.9em]",
    "text-[1.5cqw] leading-none font-bold tracking-[0.02em] uppercase",
    "animate-intro-cv transition-[background-color,color,translate] duration-200 [text-shadow:none]",
    // Hover and keyboard focus
    "hover:-translate-y-[calc(50%+2px)] hover:bg-accent hover:text-[#12203a]",
    "focus-visible:-translate-y-[calc(50%+2px)] focus-visible:bg-accent focus-visible:text-[#12203a]",
    "max-md:order-5 max-md:mt-11 max-md:text-[5vw]",
    "max-md:hover:translate-none max-md:focus-visible:translate-none",
  ),
};

export default function Hero() {
  const focusRef = useRef<HTMLParagraphElement>(null);
  const wordRef = useRef<HTMLSpanElement>(null);
  const [firstName, ...restName] = hero.name.split(" ");

  useWordLoop(focusRef, wordRef, focusWords);

  const sectionRef = useRef<HTMLElement>(null);

  // Phones: the hero is taller than the screen, so stick it only after its bottom is visible
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const update = () => {
      const top = Math.min(0, window.innerHeight - section.offsetHeight);
      section.style.setProperty("--hero-top", `${top}px`);
    };
    const observer = new ResizeObserver(update);
    observer.observe(section);
    window.addEventListener("resize", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      style={{ backgroundImage: `url("${hero.background}")` }}
      className="sticky top-0 z-0 flex min-h-screen hero-blur items-end justify-center overflow-hidden bg-bg bg-cover bg-center bg-no-repeat [text-shadow:0_2px_6px_rgba(6,24,56,0.55)] max-md:top-(--hero-top,0px) max-md:items-start max-md:pt-(--h) max-md:pb-10 max-md:[animation-range:calc(var(--hero-top,0px)*-1)_calc(50vh-var(--hero-top,0px))] md:pointer-coarse:portrait:mb-[calc(var(--h)+56.25vw-100vh)] md:pointer-coarse:portrait:items-start md:pointer-coarse:portrait:pt-(--h)"
    >
      {/* Panggung 16:9 di layar lebar, susunan atas-bawah di HP */}
      <div className="@container relative aspect-video w-[min(100%,calc(100vh*16/9))] max-md:flex max-md:aspect-auto max-md:w-full max-md:flex-col max-md:items-center max-md:pt-40">
        <img
          className="absolute inset-0 z-1 size-full origin-bottom scale-75 animate-intro-fade object-contain max-md:static max-md:order-6 max-md:h-auto max-md:w-[190vw] max-md:max-w-none max-md:shrink-0 max-md:scale-100"
          src={hero.photo}
          width={1920}
          height={1080}
          fetchPriority="high"
        />

        <h1 className={`${panel.base} ${panel.name}`}>
          {firstName} <br className="md:hidden" />
          {restName.join(" ")}
        </h1>

        <h2 className="max-md:order-1 max-md:mb-3 max-md:flex max-md:gap-2">
          <span className={`${panel.base} ${panel.degreeLeft}`}>{hero.degreeLeft}</span>
          <span className={`${panel.base} ${panel.degreeRight}`}>{hero.degreeRight}</span>
        </h2>

        <p ref={focusRef} data-word={focusWords[0].key} className={`${panel.base} ${panel.focus}`}>
          <span className="sr-only">{focusWords.map((w) => w.text).join(", ")}</span>
          {/* Isinya diketik oleh useWordLoop */}
          <span ref={wordRef} aria-hidden="true" />
          <span
            aria-hidden="true"
            className="ml-[0.18em] inline-block h-[0.95em] w-[0.09em] animate-typewriter-blink bg-current align-[-0.1em]"
          />
        </p>

        <p className={`${panel.base} ${panel.gpa}`}>{hero.gpa}</p>

        <a
          href={site.cv}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="View CV (PDF, dibuka di tab baru)"
          className={`${panel.base} ${panel.cv}`}
        >
          View CV
        </a>
      </div>
    </section>
  );
}
