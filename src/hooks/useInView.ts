import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "../animations/motion";

/** "off" = tanpa animasi (konten langsung tampil), "hidden" = belum terlihat, "shown" = sudah terlihat */
export type RevealState = "off" | "hidden" | "shown";

/**
 * Mengembalikan ref dan `state`. Pasang `data-reveal={state}` pada elemen,
 * lalu atur tampilannya dengan varian Tailwind data-[reveal=hidden]:.
 * Efeknya berulang: muncul saat masuk layar, memudar saat keluar.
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

  const state: RevealState = !animate ? "off" : visible ? "shown" : "hidden";
  return { ref, state };
}
