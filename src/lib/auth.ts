import { api } from "./api";

// Types
export interface AuthUser {
  id: string;
  email: string;
  name: string;
  role: string;
}

// Keys
const TOKEN_KEY = "authToken";
const USER_KEY = "user";
const ROLE_KEY = "role";
const COOKIE_TOKEN_KEY = "authToken";

/**
 * Initialize auth on app load
 */
export function initAuth(): void {
  if (typeof window !== "undefined") {
    const token = localStorage.getItem(TOKEN_KEY);
    if (token) api.setToken(token);
  }
}

/**
 * Get current user
 */
export function getUser(): AuthUser | null {
  if (typeof window === "undefined") return null;
  const user = localStorage.getItem(USER_KEY);
  return user ? JSON.parse(user) : null;
}

/**
 * Get auth token
 */
export function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(TOKEN_KEY);
}

/**
 * Check if authenticated
 */
export function isAuth(): boolean {
  return !!getToken() && !!getUser();
}

/**
 * Save auth state (called after login)
 */
export function saveAuth(token: string, user: AuthUser): void {
  if (typeof window !== "undefined") {
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USER_KEY, JSON.stringify(user));
    localStorage.setItem(ROLE_KEY, user.role);

    // Save token to cookie
    document.cookie = `${COOKIE_TOKEN_KEY}=${token}; path=/; max-age=86400; SameSite=Strict`;
    // also save role to cookie for middleware
    document.cookie = `role=${user.role}; path=/; max-age=86400; SameSite=Strict`;
  }
  api.setToken(token);
}

/**
 * Logout
 */
export function logout(): void {
  if (typeof window !== "undefined") {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);

    // Clear cookie
    document.cookie = `${COOKIE_TOKEN_KEY}=; path=/; max-age=0`;
    document.cookie = `role=; path=/; max-age=0`;
  }
  api.clearToken();
}

/**
 * Check user has role
 */
export function hasRole(role: string): boolean {
  const user = getUser();
  if (!user || !user.role) return false;

  return user.role === role;
}
