import { useEffect, type RefObject } from "react";
import { prefersReducedMotion } from "../animations/motion";

const MARKER = 0.5; // posisi penanda: 0 = atas layar, 0.5 = tengah, 1 = bawah

export function useTimelineProgress(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const timeline = ref.current;
    if (!timeline) return;

    const items = [...timeline.querySelectorAll<HTMLElement>(".timeline-item")];

    // Tanpa animasi: semua kartu tampil dan garis terisi penuh.
    if (prefersReducedMotion()) {
      timeline.style.setProperty("--timeline-progress", "100%");
      items.forEach((item) => item.classList.add("is-passed"));
      return;
    }

    timeline.classList.add("timeline-ready");
    let ticking = false;

    const update = () => {
      const markerY = innerHeight * MARKER;
      const { top, height } = timeline.getBoundingClientRect();
      const progress = Math.min(Math.max(markerY - top, 0), height);
      timeline.style.setProperty("--timeline-progress", `${progress}px`);

      items.forEach((item) => {
        const node = item.querySelector(".timeline-node")!.getBoundingClientRect();
        item.classList.toggle("is-passed", node.top + node.height / 2 <= markerY);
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
      timeline.classList.remove("timeline-ready");
    };
  }, [ref]);
}