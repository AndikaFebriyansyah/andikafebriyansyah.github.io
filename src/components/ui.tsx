import type { CSSProperties, ElementType, ReactNode } from "react";
import { site } from "../data/links";
import { useInView, useTypewriter } from "../hooks/useAnimation";

/* ==========================================================
   Komponen bersama (di luar section utama):
   Reveal, Section, GroupHeading, Toast, Footer
   ========================================================== */

/* ----- Reveal: pembungkus fade masuk ----- */

interface RevealProps {
  as?: ElementType;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}

export function Reveal({ as: Tag = "div", className = "", style, children }: RevealProps) {
  const { ref, state } = useInView<HTMLElement>();

  return (
    <Tag
      ref={ref}
      data-reveal={state}
      style={style}
      className={`transition-opacity duration-600 ease-in-out data-[reveal=hidden]:opacity-0 ${className}`}
    >
      {children}
    </Tag>
  );
}

/* ----- Section: pembungkus semua section (jarak, lebar, judul yang diketik) ----- */

function SectionHeading({ text }: { text: string }) {
  const { ref, shown } = useTypewriter<HTMLHeadingElement>(text);

  return (
    <h2
      ref={ref}
      className="mb-4 text-[5rem] leading-[1.1] font-extrabold tracking-[-0.02em] text-accent uppercase"
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{shown}</span>
      <span
        aria-hidden="true"
        className="ml-[0.08em] inline-block h-[0.85em] w-[0.06em] animate-typewriter-blink bg-current align-[-0.05em]"
      />
    </h2>
  );
}

interface SectionProps {
  id: string;
  title: string;
  children: ReactNode;
}

export function Section({ id, title, children }: SectionProps) {
  return (
    <section id={id} className="relative z-1 py-25">
      <div className="mx-auto max-w-300 px-6">
        <SectionHeading text={title} />
        {children}
      </div>
    </section>
  );
}

/* ----- GroupHeading: judul grup (Technical Skills, Work Experience, dst.) ----- */

export function GroupHeading({ children }: { children: ReactNode }) {
  return (
    <Reveal as="h3" className="mt-16 mb-8 text-4xl font-bold text-white first-of-type:mt-8">
      {children}
    </Reveal>
  );
}

/* ----- Toast: pesan kecil di pojok layar ----- */

export function Toast({ message, visible }: { message: string; visible: boolean }) {
  return (
    <div
      role="status"
      className={`fixed right-6 bottom-6 z-20 rounded-xl bg-bg2 px-5 py-3.5 text-white transition-transform duration-300 ${
        visible ? "translate-y-0" : "translate-y-30"
      }`}
    >
      {message}
    </div>
  );
}

/* ----- Footer ----- */

export function Footer() {
  return (
    <Reveal as="footer" className="relative z-1 px-6 py-15 text-center">
      <p className="font-display text-3xl tracking-wide text-white">{site.title}</p>
      <p className="mt-2 text-sm text-white">
        © {new Date().getFullYear()} {site.name}. All rights reserved.
      </p>
    </Reveal>
  );
}
