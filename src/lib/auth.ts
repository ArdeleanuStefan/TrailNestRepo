import type { AuthUser } from '@/lib/api';

export function isAdmin(user: AuthUser | null | undefined): boolean {
  return user?.roles.includes('ADMIN') ?? false;
}

/** După login: admin → panou Thymeleaf, user obișnuit → site React. */
export function redirectAfterAuth(user: AuthUser | null): void {
  window.location.assign(isAdmin(user) ? '/admin' : '/');
}
