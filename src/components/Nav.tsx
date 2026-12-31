import { useEffect, useState } from "react";
import { navLinks, site } from "../data/links";
import { useActiveSection } from "../hooks/useScroll";
import { GithubIcon, LinkedinIcon, MailIcon } from "./icons";
import { lenis } from "../lib/lenis";

const sectionIds = navLinks.map((link) => link.href.slice(1));

const social = "transition duration-200 hover:-translate-y-0.5 hover:text-accent";

// Garis strip tiga; posisinya berubah saat menu terbuka
const bar =
  "absolute left-0 h-0.5 w-full rounded-full bg-current transition-[top,rotate,opacity] duration-300 motion-reduce:transition-none";

const socialLinks = [
  { href: site.github, label: "GitHub", Icon: GithubIcon, external: true },
  { href: site.linkedin, label: "LinkedIn", Icon: LinkedinIcon, external: true },
  { href: `mailto:${site.email}`, label: "Email", Icon: MailIcon, external: false },
];

export default function Nav() {
  const active = useActiveSection(sectionIds);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Latar navbar di HP memburam setelah halaman digulir
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Kunci scroll selama menu terbuka, tutup menu jika layar melebar
  useEffect(() => {
    if (!open) return;
    const wide = window.matchMedia("(min-width: 48rem)");
    const close = () => setOpen(false);
    lenis.stop();
    wide.addEventListener("change", close);
    return () => {
      lenis.start();
      wide.removeEventListener("change", close);
    };
  }, [open]);

  const scrollToTarget = (e: React.MouseEvent, target: string | number) => {
    e.preventDefault();
    e.stopPropagation(); // jangan diteruskan ke penangan anchor Lenis
    setOpen(false);
    lenis.start();
    lenis.scrollTo(target, { duration: 1.2, offset: target === 0 ? 0 : -84 });
  };

  return (
    <>
      <header
        id="nav"
        data-scrolled={(scrolled && !open) || undefined}
        className="nav-progress fixed inset-x-0 top-0 z-20 grid h-(--h) grid-cols-[1fr_auto_1fr] items-center px-8 max-md:flex max-md:justify-between max-md:px-6 max-md:font-body max-md:data-scrolled:bg-bg/60 max-md:data-scrolled:backdrop-blur-lg"
      >
        <a
          href="#profile"
          aria-label="Kembali ke atas"
          onClick={(e) => scrollToTarget(e, 0)}
          className={`flex items-center gap-5 text-sm leading-none font-semibold transition-colors duration-300 ${open ? "text-[#12203a]" : "text-white"}`}
        >
          <span
            aria-hidden="true"
            className="size-3.5 flex-none animate-status-blink rounded-full bg-accent shadow-[0_0_10px_var(--color-accent)]"
          />
          <span>
            <span className="max-md:block max-md:text-2xl max-md:text-accent">Open To Work</span>
            <span className="mt-2 hidden text-sm font-normal max-md:block">{site.title}</span>
          </span>
        </a>

        <nav
          aria-label="Navigasi utama"
          className="flex items-center gap-7 rounded-[13px] border border-[rgba(83,83,83,0.72)] bg-nav px-9 py-4 backdrop-blur-md max-md:hidden"
        >
          {navLinks.map(({ href, label }) => {
            const isActive = active === href.slice(1);
            return (
              <a
                key={href}
                href={href}
                className={`relative text-[12.5px] leading-none font-semibold after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:bg-accent after:transition-[width] after:duration-300 hover:after:w-full ${isActive ? "after:w-full" : "after:w-0"}`}
              >
                {label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-4.5 justify-self-end text-white max-md:hidden">
          {socialLinks.map(({ href, label, Icon, external }) => (
            <a
              key={label}
              className={social}
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              aria-label={label}
            >
              <Icon />
            </a>
          ))}
        </div>

        {/* Tombol strip tiga / silang (hanya HP) */}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Tutup menu" : "Buka menu"}
          aria-expanded={open}
          className={`cursor-pointer p-2 transition-colors duration-300 md:hidden ${open ? "text-[#12203a]" : "text-white"}`}
        >
          <span aria-hidden="true" className="relative block h-6 w-7">
            <span className={`${bar} ${open ? "top-2.75 rotate-45" : "top-0.75"}`} />
            <span className={`${bar} top-2.75 ${open ? "opacity-0" : ""}`} />
            <span className={`${bar} ${open ? "top-2.75 -rotate-45" : "top-4.75"}`} />
          </span>
        </button>
      </header>

      {/* Menu layar penuh (hanya HP), meluncur dari kanan */}
      <div
        className={`fixed inset-0 z-15 flex flex-col items-center justify-between bg-white pt-(--h) pb-12 font-body text-[#12203a] transition-[translate,visibility] duration-300 ease-out motion-reduce:transition-none md:hidden ${
          open ? "visible translate-x-0" : "invisible translate-x-full"
        }`}
      >
        <nav aria-label="Menu HP" className="mt-16 flex flex-col items-center gap-12">
          {navLinks.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              onClick={(e) => scrollToTarget(e, href)}
              className="text-base font-bold tracking-[0.2em] uppercase"
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="flex gap-10 [&_svg]:size-7">
          {socialLinks.map(({ href, label, Icon, external }) => (
            <a
              key={label}
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              aria-label={label}
            >
              <Icon />
            </a>
          ))}
        </div>
      </div>
    </>
  );
}
