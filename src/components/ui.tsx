import type { CSSProperties, ElementType, ReactNode } from "react";
import { site } from "../data/links";
import { useInView, useTypewriter } from "../hooks/useAnimation";

/* ==========================================================
   Komponen bersama (di luar section utama):
   Reveal, Section, GroupHeading, Footer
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
      className="mb-4 text-[length:clamp(2.5rem,8vw,5rem)] leading-[1.1] font-extrabold tracking-[-0.02em] text-accent uppercase"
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
    <section id={id} className="relative z-1 py-16 md:py-25">
      <div className="mx-auto max-w-300 px-6">
        <SectionHeading text={title} />
        {children}
      </div>
    </section>
  );
}

/* ----- GroupHeading: judul grup (Technical Skills, Work Experience, dst.) ----- */

const groupBase = "mt-16 text-3xl font-bold first-of-type:mt-8 md:text-4xl";
const groupVariants = {
  default: "mb-8 text-white",
  // Judul tengah berwarna biru (dipakai "Stay In Touch" di Contact)
  callout: "mb-4 text-center text-link",
};

export function GroupHeading({
  children,
  variant = "default",
}: {
  children: ReactNode;
  variant?: keyof typeof groupVariants;
}) {
  return (
    <Reveal as="h3" className={`${groupBase} ${groupVariants[variant]}`}>
      {children}
    </Reveal>
  );
}

/* ----- Footer ----- */

export function Footer() {
  return (
    <Reveal as="footer" className="relative z-1 px-6 py-10 text-center md:py-15">
      <p className="font-display text-2xl tracking-wide text-white md:text-3xl">{site.title}</p>
      <p className="mt-2 text-xs text-white md:text-sm">
        © {new Date().getFullYear()} {site.name}. All rights reserved.
      </p>
    </Reveal>
  );
}
