export const ADMIN_SESSION_KEY = "openrootSystemsAdmin";
export const ADMIN_SESSION_SYNC_EVENT = "openroot-systems-admin-session-sync";
export const ADMIN_LOCAL_STORAGE_KEY = "adminLoggedIn";

export interface AdminSessionData {
  email: string;
  role: string;
  verified: boolean;
  username: string;
}

export function isValidAdminSession(value: unknown): value is AdminSessionData {
  if (!value || typeof value !== "object") return false;
  const candidate = value as Partial<AdminSessionData>;

  return (
    typeof candidate.email === "string" &&
    typeof candidate.role === "string" &&
    typeof candidate.verified === "boolean" &&
    typeof candidate.username === "string" &&
    candidate.role === "admin" &&
    candidate.verified === true
  );
}

export function readAdminSession(): AdminSessionData | null {
  if (typeof window === "undefined") return null;

  try {
    const raw = sessionStorage.getItem(ADMIN_SESSION_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    return isValidAdminSession(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export function clearAdminSession(): void {
  if (typeof window === "undefined") return;

  try {
    sessionStorage.removeItem(ADMIN_SESSION_KEY);
    localStorage.removeItem(ADMIN_LOCAL_STORAGE_KEY);
  } catch {
    // Storage may be unavailable in restricted contexts.
  }
}

export function emitAdminSessionSync(): void {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(ADMIN_SESSION_SYNC_EVENT));
  }
}
