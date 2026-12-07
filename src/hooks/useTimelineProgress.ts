import { useEffect, type RefObject } from "react";
import { prefersReducedMotion } from "../animations/motion";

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

    // Tanpa animasi: semua kartu tampil dan garis terisi penuh.
    if (prefersReducedMotion()) {
      timeline.style.setProperty("--timeline-progress", "100%");
      items.forEach((item) => item.setAttribute("data-passed", ""));
      return;
    }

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
