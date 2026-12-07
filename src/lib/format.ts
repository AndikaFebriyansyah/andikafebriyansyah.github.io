/** "2023-10" -> "Oct 2023" (UTC supaya tidak bergeser bulan di zona waktu lain) */
export function formatMonth(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}
