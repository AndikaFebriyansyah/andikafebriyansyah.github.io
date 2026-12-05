import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "../animations/motion";

/**
 * Mengembalikan ref dan `fadeClass` ("fade-ready" / "fade-ready is-visible").
 * Pasang `fadeClass` di className elemen yang ingin memudar masuk.
 */
export function useInView<T extends HTMLElement>(threshold = 0.2) {
  const ref = useRef<T>(null);
  const [animate] = useState(
    () => typeof IntersectionObserver !== "undefined" && !prefersReducedMotion(),
  );
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !animate) return;

    const observer = new IntersectionObserver(
      (entries) => setVisible(entries[entries.length - 1].isIntersecting),
      { threshold },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [animate, threshold]);

  const fadeClass = animate ? (visible ? "fade-ready is-visible" : "fade-ready") : "";
  return { ref, fadeClass };
}