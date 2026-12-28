export const RESERVED_SLUGS = new Set(["admin", "api", "signup", "login", "new", "i", "static", "assets", "favicon.ico", "robots.txt", "sitemap.xml", "_next", "public", "www", "app"]);
const RE = /^[a-z0-9][a-z0-9-]{1,38}[a-z0-9]$/;

export function slugError(slug: string): string | null {
  if (!RE.test(slug)) return "Đường dẫn chỉ gồm chữ thường không dấu, số và dấu gạch ngang (3–40 ký tự).";
  if (RESERVED_SLUGS.has(slug)) return "Đường dẫn này đã được hệ thống sử dụng.";
  return null;
}

export function slugify(s: string): string {
  return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/gi, "d").toLowerCase()
    .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40);
}
