import { useRef } from "react";
import { navLinks, site } from "../data/links";
import { useActiveSection } from "../hooks/useActiveSection";
import { useScrollProgress } from "../hooks/useScrollProgress";
import { GithubIcon, LinkedinIcon, MailIcon } from "./icons";

const sectionIds = navLinks.map((link) => link.href.slice(1));

const social = "text-white transition duration-200 hover:-translate-y-0.5 hover:text-accent";

export default function Nav() {
  const navRef = useRef<HTMLElement>(null);
  useScrollProgress(navRef);
  const active = useActiveSection(sectionIds);

  const scrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header
      id="nav"
      ref={navRef}
      className="fixed inset-x-0 top-0 z-10 grid h-(--h) grid-cols-[1fr_auto_1fr] items-center px-8 after:absolute after:inset-x-0 after:top-0 after:h-0.75 after:origin-left after:transform-[scaleX(var(--progress,0))] after:bg-accent"
    >
      <a
        href="#profile"
        aria-label="Kembali ke atas"
        onClick={scrollToTop}
        className="flex items-center gap-3 text-lg leading-none font-semibold text-white"
      >
        <span
          aria-hidden="true"
          className="size-4.5 flex-none animate-status-blink rounded-full bg-accent shadow-[0_0_10px_var(--color-accent)]"
        />
        <span>Open To Work</span>
      </a>

      <nav
        aria-label="Navigasi utama"
        className="flex items-center gap-10 rounded-[20px] border border-[rgba(83,83,83,0.72)] bg-nav px-9 py-4 backdrop-blur-md"
      >
        {navLinks.map(({ href, label }) => {
          const isActive = active === href.slice(1);
          return (
            <a
              key={href}
              href={href}
              className={`relative text-[17px] leading-none font-semibold after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:bg-accent after:transition-[width] after:duration-300 hover:after:w-full ${isActive ? "after:w-full" : "after:w-0"}`}
            >
              {label}
            </a>
          );
        })}
      </nav>

      <div className="flex items-center gap-5.5 justify-self-end">
        <a
          className={social}
          href={site.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
        >
          <GithubIcon />
        </a>
        <a
          className={social}
          href={site.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
        >
          <LinkedinIcon />
        </a>
        <a className={social} href={`mailto:${site.email}`} aria-label="Email">
          <MailIcon />
        </a>
      </div>
    </header>
  );
}
