import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "../animations/motion";

// Area "dalam layar" disempitkan 20% atas dan bawah, supaya proses menghapus
// terlihat sebelum judul benar-benar hilang dari layar.
const VIEW_AREA = "-20% 0px -20% 0px";

export function useTypewriter<T extends HTMLElement>(
  text: string,
  typeMs = 90,
  deleteMs = 45,
) {
  const ref = useRef<T>(null);
  const [count, setCount] = useState(() => (prefersReducedMotion() ? text.length : 0));

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    let shown = 0;
    let timer = 0;

    const animate = (direction: 1 | -1) => {
      const target = direction > 0 ? text.length : 0;
      const delay = direction > 0 ? typeMs : deleteMs;
      const step = () => {
        if (shown === target) return;
        shown += direction;
        setCount(shown);
        timer = window.setTimeout(step, delay);
      };
      clearTimeout(timer);
      timer = window.setTimeout(step, delay);
    };

    const observer = new IntersectionObserver(
      (entries) => animate(entries[entries.length - 1].isIntersecting ? 1 : -1),
      { rootMargin: VIEW_AREA },
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      clearTimeout(timer);
    };
  }, [text, typeMs, deleteMs]);

  return { ref, shown: text.slice(0, count) };
}