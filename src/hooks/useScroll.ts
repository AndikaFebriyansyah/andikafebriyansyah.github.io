import { useEffect, useState, type RefObject } from "react";

/* ==========================================================
   Hook yang berhubungan dengan gulir halaman
   ========================================================== */

/* ----- useActiveSection: menu navbar yang aktif (dipakai Nav) ----- */

/** Mengembalikan id section yang sedang aktif berdasarkan posisi gulir. */
export function useActiveSection(ids: readonly string[], fallback = "profile") {
  const [active, setActive] = useState(fallback);

  useEffect(() => {
    let ticking = false;

    const update = () => {
      let current = fallback;
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= innerHeight * 0.5) {
          current = id;
        }
      }
      setActive(current);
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
  }, [ids, fallback]);

  return active;
}

/* ----- useTimelineProgress: garis dan kartu timeline (dipakai Experience) ----- */

const MARKER = 0.5; // posisi penanda: 0 = atas layar, 0.5 = tengah, 1 = bawah

/**
 * Mengisi --timeline-progress (tinggi garis oranye), memasang data-ready pada
 * timeline, dan data-passed pada item yang ikonnya sudah dilewati penanda.
 */
export function useTimelineProgress(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const timeline = ref.current;
    if (!timeline) return;

    const items = [...timeline.querySelectorAll<HTMLElement>("[data-item]")];

    timeline.setAttribute("data-ready", "");
    let ticking = false;

    const update = () => {
      const markerY = innerHeight * MARKER;
      const { top, height } = timeline.getBoundingClientRect();
      const progress = Math.min(Math.max(markerY - top, 0), height);
      timeline.style.setProperty("--timeline-progress", `${progress}px`);

      items.forEach((item) => {
        const node = item.querySelector("[data-node]")!.getBoundingClientRect();
        item.toggleAttribute("data-passed", node.top + node.height / 2 <= markerY);
      });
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
      timeline.removeAttribute("data-ready");
    };
  }, [ref]);
}

/* ----- useScrollLock: kunci gulir saat pop up terbuka (dipakai ProjectModal) ----- */

/** Mengunci scroll halaman selama `locked` bernilai true. */
export function useScrollLock(locked: boolean) {
  useEffect(() => {
    if (!locked) return;
    const html = document.documentElement;
    const previous = html.style.overflow;
    html.style.overflow = "hidden";
    return () => {
      html.style.overflow = previous;
    };
  }, [locked]);
}
