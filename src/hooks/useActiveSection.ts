import { useEffect, useState } from "react";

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
