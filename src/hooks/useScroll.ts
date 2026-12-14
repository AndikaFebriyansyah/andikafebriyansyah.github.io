import { useEffect, useState, type RefObject } from "react";
import { lenis } from "../lib/lenis";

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
const SMOOTH = 1; // delay tambahan garis (0 sampai 1). 1 = tanpa delay tambahan, karena Lenis sudah menghaluskan gulir
const DOT_START = "#ffffff"; // warna titik sebelum melewati ikon pertama

// Lompatan ikon: naik sambil membesar, mendarat, lalu memantul kecil
const JUMP: Keyframe[] = [
  { transform: "translateY(0) scale(1)" },
  { transform: "translateY(-14px) scale(1.25)", offset: 0.35 },
  { transform: "translateY(0) scale(0.92)", offset: 0.65 },
  { transform: "translateY(-4px) scale(1.06)", offset: 0.82 },
  { transform: "translateY(0) scale(1)" },
];
const JUMP_OPTIONS: KeyframeAnimationOptions = {
  duration: 600,
  easing: "cubic-bezier(0.22, 0.61, 0.36, 1)",
};

/**
 * Mengisi --timeline-progress (tinggi garis oranye) dan --dot-color (warna titik),
 * memasang data-ready pada timeline, dan data-passed pada item yang ikonnya
 * sudah dilewati garis. Ikon melompat setiap kali statusnya berubah, baik saat
 * gulir turun maupun naik. Posisi diukur sekali (dan saat ukuran berubah),
 * bukan di setiap frame.
 */
export function useTimelineProgress(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const timeline = ref.current;
    if (!timeline) return;

    const items = [...timeline.querySelectorAll<HTMLElement>("[data-item]")];
    const nodes = items.map((item) => item.querySelector<HTMLElement>("[data-node]")!);
    const itemColors = items.map((item) =>
      getComputedStyle(item).getPropertyValue("--item-color").trim(),
    );

    let top = 0; // posisi atas timeline dari atas halaman (px)
    let height = 1; // tinggi timeline (px)
    let nodeYs: number[] = []; // posisi tengah tiap ikon dari atas timeline (px)

    const measure = () => {
      const rect = timeline.getBoundingClientRect();
      top = rect.top + scrollY;
      height = rect.height;
      nodeYs = nodes.map((node) => {
        const box = node.getBoundingClientRect();
        return box.top + box.height / 2 - rect.top;
      });
    };

    timeline.setAttribute("data-ready", "");
    let frame = 0;
    let current = NaN; // panjang garis yang sedang ditampilkan (px)
    let animateJump = false; // pembacaan pertama tidak melompat

    const render = () => {
      frame = 0;
      const goal = Math.min(Math.max(scrollY + innerHeight * MARKER - top, 0), height);

      if (Number.isNaN(current)) current = goal;
      else current += (goal - current) * SMOOTH;
      if (Math.abs(goal - current) < 0.5) current = goal;

      timeline.style.setProperty("--timeline-progress", `${current}px`);

      let lastPassed = -1;
      items.forEach((item, i) => {
        const passed = nodeYs[i] <= current;
        if (passed !== item.hasAttribute("data-passed")) {
          if (animateJump) nodes[i].animate(JUMP, JUMP_OPTIONS);
          item.toggleAttribute("data-passed", passed);
        }
        if (passed) lastPassed = i;
      });
      timeline.style.setProperty(
        "--dot-color",
        lastPassed >= 0 ? itemColors[lastPassed] : DOT_START,
      );

      // Lanjut selama garis belum sampai di posisi gulir
      if (current !== goal) frame = requestAnimationFrame(render);
    };

    const start = () => {
      if (!frame) frame = requestAnimationFrame(render);
    };

    const onResize = () => {
      measure();
      start();
    };

    measure();
    render();
    animateJump = true;
    addEventListener("scroll", start, { passive: true });
    const observer = new ResizeObserver(onResize);
    observer.observe(timeline);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", start);
      observer.disconnect();
      timeline.removeAttribute("data-ready");
    };
  }, [ref]);
}

/** Mengunci scroll halaman selama `locked` bernilai true. */
export function useScrollLock(locked: boolean) {
  useEffect(() => {
    if (!locked) return;
    const html = document.documentElement;
    const previous = html.style.overflow;
    html.style.overflow = "hidden";
    lenis.stop();
    return () => {
      html.style.overflow = previous;
      lenis.start();
    };
  }, [locked]);
}
