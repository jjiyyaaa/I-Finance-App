/** Satu sumber kebenaran — sinkron dengan kebijakan akses. */
export const ADMIN_EMAILS = [
  "ghaziyaiwadani@gmail.com", // <--- Pastiin ini beneran email lo
  "amiazya@gmail.com",
  "samurai4655@gmail.com",
] as const;

const ADMIN_EMAIL_SET = new Set<string>(ADMIN_EMAILS.map((e) => e.toLowerCase()));

export type UserRole = "admin" | "consumer";

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export function resolveRoleFromEmail(email: string | null | undefined): UserRole {
  if (!email) return "consumer";
  return ADMIN_EMAIL_SET.has(normalizeEmail(email)) ? "admin" : "consumer";
}

export function isAdminEmail(email: string | null | undefined): boolean {
  return resolveRoleFromEmail(email) === "admin";
}
