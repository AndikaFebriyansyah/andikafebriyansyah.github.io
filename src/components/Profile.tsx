import { useRef } from "react";
import { site } from "../data/links";
import { focusWords, profile } from "../data/profile";
import { useProfileBlur } from "../hooks/useProfileBlur";
import { useWordLoop } from "../hooks/useWordLoop";
import { asset } from "../lib/asset";

/* ===== PANEL: ukuran (cqw = persen lebar panggung), posisi (persen panggung), dan warna =====
   Ubah angka di sini. Setiap class harus tetap tertulis utuh. */
const panel = {
  base: "absolute z-2 whitespace-nowrap",
  name: "left-1/2 top-[23%] -translate-1/2 text-[6cqw] font-extrabold leading-none tracking-[0.01em] uppercase text-accent [text-shadow:0.05em_0.06em_0_rgba(6,24,56,0.85)] animate-intro-fade",
  degreeLeft:
    "left-[5%] top-[75%] -translate-y-1/2 text-[4.2cqw] font-bold leading-none uppercase animate-intro-left",
  degreeRight:
    "left-[72%] top-[85%] -translate-y-1/2 text-[4.2cqw] font-bold leading-none uppercase animate-intro-right",
  focus:
    "left-[13%] top-[33%] -translate-y-1/2 text-[1.8cqw] font-bold leading-none uppercase text-[#e0283c] animate-intro-wipe " +
    "data-[intro-done]:animate-none " +
    "data-[word=embedded]:text-[#e0283c] data-[word=iot]:text-[#1f6fe0] data-[word=control]:text-[#22a652] " +
    // Hitam hampir tak terlihat di latar navy, jadi diberi cahaya tipis
    "data-[word=automation]:text-black data-[word=automation]:[filter:drop-shadow(0_0_0.12em_rgba(112,112,112,0.95))]",
  gpa: "left-[13%] top-[38%] -translate-y-1/2 text-[1.8cqw] font-semibold leading-none animate-intro-wipe",
  cv:
    "left-[76%] top-[36%] -translate-y-1/2 rounded-[0.55em] border-[3px] border-accent px-[1.3em] py-[0.9em] " +
    "text-[1.5cqw] font-bold leading-none tracking-[0.02em] uppercase [text-shadow:none] animate-intro-cv " +
    "transition-[background-color,color,translate] duration-200 " +
    "hover:-translate-y-[calc(50%+2px)] hover:bg-accent hover:text-[#12203a] " +
    "focus-visible:-translate-y-[calc(50%+2px)] focus-visible:bg-accent focus-visible:text-[#12203a]",
};

export default function Profile() {
  const sectionRef = useRef<HTMLElement>(null);
  const focusRef = useRef<HTMLParagraphElement>(null);
  const wordRef = useRef<HTMLSpanElement>(null);

  useProfileBlur(sectionRef);
  useWordLoop(focusRef, wordRef, focusWords);

  return (
    <section
      id="profile"
      ref={sectionRef}
      className="sticky top-0 z-0 flex min-h-screen [transform:scale(var(--zoom,1))] items-end justify-center overflow-hidden bg-[#0b1230] bg-[url('/images/hero/hero-bg.webp')] bg-cover bg-center bg-no-repeat [filter:blur(var(--blur,0px))_brightness(var(--dim,1))] [text-shadow:0_2px_6px_rgba(6,24,56,0.55)]"
    >
      {/* Panggung 16:9 yang muat penuh di tinggi layar */}
      <div className="@container relative aspect-video w-[min(100%,calc(100vh*16/9))]">
        <img
          className="absolute inset-0 z-1 size-full origin-bottom scale-75 animate-intro-fade object-contain"
          src={asset("images/hero/hero-photo.webp")}
          width={1920}
          height={1080}
          alt={profile.photoAlt}
          fetchPriority="high"
        />

        <h1 className={`${panel.base} ${panel.name}`}>{profile.name}</h1>

        <h2>
          <span className={`${panel.base} ${panel.degreeLeft}`}>{profile.degreeLeft}</span>
          <span className={`${panel.base} ${panel.degreeRight}`}>{profile.degreeRight}</span>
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

        <p className={`${panel.base} ${panel.gpa}`}>{profile.gpa}</p>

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
