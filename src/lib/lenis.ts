import Lenis from "lenis";
import "lenis/dist/lenis.css";

export const lenis = new Lenis({
  lerp: 0.1,
  autoRaf: true,
  anchors: { offset: -84 },
});

import.meta.hot?.dispose(() => lenis.destroy());
