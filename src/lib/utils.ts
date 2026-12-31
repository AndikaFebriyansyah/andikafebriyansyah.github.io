export function asset(path: string): string {
  return `${import.meta.env.BASE_URL}${path}`;
}

export function formatMonth(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}
