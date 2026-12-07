/** True jika pengguna mengaktifkan "kurangi gerakan" di sistem operasinya. */
export function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
