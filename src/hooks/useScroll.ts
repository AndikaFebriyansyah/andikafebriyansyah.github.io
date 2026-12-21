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
const GLIDE = 0.08; // detik: makin besar garis dan titik makin lambat mengejar gulir (0.2 detik di referensi)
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
  duration: 1500,
  easing: "cubic-bezier(0.22, 0.61, 0.36, 1)",
};

/**
 * Menggerakkan garis oranye ([data-fill]) dan titik ([data-dot]). Posisi tujuan
 * mengikuti gulir Lenis, lalu garis dan titik meluncur halus mengejarnya
 * (peredam eksponensial, tidak bergantung kecepatan frame). Garis memakai scale
 * dan titik memakai translateY supaya ringan. Item yang ikonnya sudah dilewati
 * diberi data-passed, dan ikon melompat setiap kali statusnya berubah, baik
 * saat gulir turun maupun naik. Posisi diukur sekali (dan saat ukuran berubah).
 */
export function useTimelineProgress(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const timeline = ref.current;
    const fill = timeline?.querySelector<HTMLElement>("[data-fill]");
    const dot = timeline?.querySelector<HTMLElement>("[data-dot]");
    if (!timeline || !fill || !dot) return;

    const items = [...timeline.querySelectorAll<HTMLElement>("[data-item]")];
    const nodes = items.map((item) => item.querySelector<HTMLElement>("[data-node]")!);
    const itemColors = items.map((item) =>
      getComputedStyle(item).getPropertyValue("--item-color").trim(),
    );

    let top = 0; // posisi atas timeline dari atas halaman (px)
    let height = 1; // tinggi timeline (px)
    let nodeYs: number[] = []; // posisi tengah tiap ikon dari atas timeline (px)
    let goal = 0; // posisi tujuan (px), mengikuti gulir
    let shown = 0; // posisi yang sedang digambar (px), meluncur menuju goal
    let lastTime = 0;
    let frame = 0;
    let colorIndex = -2; // ikon terakhir yang dipakai untuk warna titik
    let animateJump = false; // gambar pertama tidak melompat

    const measure = () => {
      const rect = timeline.getBoundingClientRect();
      top = rect.top + scrollY;
      height = rect.height;
      nodeYs = nodes.map((node) => {
        const box = node.getBoundingClientRect();
        return box.top + box.height / 2 - rect.top;
      });
    };

    const readGoal = () => {
      goal = Math.min(Math.max(scrollY + innerHeight * MARKER - top, 0), height);
    };

    const paint = () => {
      fill.style.scale = `1 ${shown / height}`;
      dot.style.transform = `translateY(${shown}px)`;

      let lastPassed = -1;
      items.forEach((item, i) => {
        const passed = nodeYs[i] <= shown;
        if (passed !== item.hasAttribute("data-passed")) {
          if (animateJump) nodes[i].animate(JUMP, JUMP_OPTIONS);
          item.toggleAttribute("data-passed", passed);
        }
        if (passed) lastPassed = i;
      });

      if (lastPassed !== colorIndex) {
        colorIndex = lastPassed;
        dot.style.setProperty("--dot-color", lastPassed >= 0 ? itemColors[lastPassed] : DOT_START);
      }
    };

    // Satu loop untuk semua sumber gulir; berhenti sendiri saat sudah sampai
    const step = (now: number) => {
      frame = 0;
      const dt = Math.max(0, Math.min((now - lastTime) / 1000, 0.05));
      lastTime = now;
      readGoal();
      shown += (goal - shown) * (1 - Math.exp(-dt / GLIDE));
      if (Math.abs(goal - shown) < 0.3) shown = goal;
      paint();
      if (shown !== goal) frame = requestAnimationFrame(step);
    };

    const update = () => {
      if (frame) return;
      lastTime = performance.now();
      frame = requestAnimationFrame(step);
    };

    timeline.setAttribute("data-ready", "");
    measure();
    readGoal();
    shown = goal; // posisi awal langsung, tanpa meluncur
    paint();
    animateJump = true;

    const stopLenis = lenis.on("scroll", update);
    addEventListener("scroll", update, { passive: true }); // cadangan: scrollbar atau keyboard
    const observer = new ResizeObserver(() => {
      measure();
      update();
    });
    observer.observe(timeline);
    return () => {
      cancelAnimationFrame(frame);
      stopLenis();
      removeEventListener("scroll", update);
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
