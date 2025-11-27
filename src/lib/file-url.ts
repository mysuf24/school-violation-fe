const apiBase =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8080";

export function buildFileUrl(path?: string | null): string | null {
  if (!path) return null;
  if (/^https?:\/\//i.test(path)) return path;

  let clean = path.trim();
  if (clean.startsWith("/uploads/")) {
    return `${apiBase}${clean}`;
  }
  clean = clean.replace(/^\/+/, "");
  if (!clean.startsWith("uploads/")) {
    clean = `uploads/${clean}`;
  }
  return `${apiBase}/${clean}`;
}
