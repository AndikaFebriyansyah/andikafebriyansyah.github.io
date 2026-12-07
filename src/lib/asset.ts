/** Alamat file di folder public/. Contoh: asset("images/hero/hero-bg.webp") */
export function asset(path: string): string {
  return `${import.meta.env.BASE_URL}${path}`;
}
