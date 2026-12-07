import { useEffect, type RefObject } from "react";

const MAX_BLUR_PX = 17;
const MAX_DIM = 0.8; // 1 -> 0.2 (brightness)
const MAX_ZOOM = 0.05; // 1 -> 1.05

export function useProfileBlur(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let ticking = false;

    const update = () => {
      const p = Math.min(scrollY / (innerHeight * 0.5), 1);
      el.style.setProperty("--blur", `${p * MAX_BLUR_PX}px`);
      el.style.setProperty("--dim", String(1 - p * MAX_DIM));
      el.style.setProperty("--zoom", String(1 + p * MAX_ZOOM));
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
