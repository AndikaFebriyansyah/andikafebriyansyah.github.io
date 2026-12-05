import { useRef } from "react";
import { navLinks, site } from "../data/links";
import { useActiveSection } from "../hooks/useActiveSection";
import { useScrollProgress } from "../hooks/useScrollProgress";
import { GithubIcon, LinkedinIcon, MailIcon } from "./icons";

const sectionIds = navLinks.map((link) => link.href.slice(1));

export default function Nav() {
  const navRef = useRef<HTMLElement>(null);
  useScrollProgress(navRef);
  const active = useActiveSection(sectionIds);

  // Profile bersifat sticky sehingga tidak bisa jadi target #hash: kembali ke atas.
  const scrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header className="nav" id="nav" ref={navRef}>
      <a className="logo" href="#profile" aria-label="Kembali ke atas" onClick={scrollToTop}>
        <span className="mark" aria-hidden="true" />
        <span>Open To Work</span>
      </a>

      <nav id="menu" aria-label="Navigasi utama">
        {navLinks.map(({ href, label }) => (
          <a
            key={href}
            href={href}
            className={active === href.slice(1) ? "active" : undefined}
          >
            {label}
          </a>
        ))}
      </nav>

      <div className="nav-right">
        <a className="sx" href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
          <GithubIcon />
        </a>
        <a className="sx" href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
          <LinkedinIcon />
        </a>
        <a className="sx" href={`mailto:${site.email}`} aria-label="Email">
          <MailIcon />
        </a>
      </div>
    </header>
  );
}