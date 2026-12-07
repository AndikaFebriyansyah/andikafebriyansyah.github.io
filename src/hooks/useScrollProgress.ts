import { useEffect, type RefObject } from "react";

/**
 * Mengatur garis progres gulir (--progress) dan class "is-scrolled"
 * pada elemen navbar.
 */
export function useScrollProgress(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let ticking = false;

    const update = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      el.classList.toggle("is-scrolled", scrollY > innerHeight * 0.5);
      el.style.setProperty("--progress", String(max > 0 ? scrollY / max : 0));
      ticking = false;
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };

    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
    };
  }, [ref]);
}
