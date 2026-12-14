import Lenis from "lenis";
import "lenis/dist/lenis.css";

/* ==========================================================
   Smooth scroll roda mouse (Lenis)
   lerp: makin kecil makin meluncur (0.1 = sama dengan referensi)
   ========================================================== */

export const lenis = new Lenis({
  lerp: 0.1,
  autoRaf: true,
  anchors: { offset: -84 }, // klik menu navbar berhenti di bawah navbar (--h di index.css)
});

import.meta.hot?.dispose(() => lenis.destroy());
