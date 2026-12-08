/** Alamat file di folder public/. Contoh: asset("images/hero/hero-bg.webp") */
export function asset(path: string): string {
  return `${import.meta.env.BASE_URL}${path}`;
}

/** "2023-10" -> "Oct 2023" (UTC supaya tidak bergeser bulan di zona waktu lain) */
export function formatMonth(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}
